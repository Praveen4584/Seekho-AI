import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import { fileURLToPath } from "node:url";
import multer from "multer";
import {
  analyzeImage,
  classifyReply,
  generatePracticeQuestion,
  generateTutorReply,
} from "./llm.js";
import { TUTOR_STATUS_MESSAGES } from "./prompts.js";
import { addSessionMessage, createSession, getSession } from "./sessions.js";
import { advanceTutor } from "./tutorEngine.js";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const app = express();
const port = Number(process.env.PORT) || 3001;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      callback(new Error("Please upload a JPG, PNG, or WebP image."));
      return;
    }
    callback(null, true);
  },
});

app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_request, response) => response.json({ status: "ok" }));

app.post("/api/analyze", upload.single("image"), async (request, response, next) => {
  try {
    if (!request.file) {
      response.status(400).json({ error: "Choose a notebook photo to get started." });
      return;
    }
    const language = ["en", "hi", "kn"].includes(request.body.language) ? request.body.language : "en";
    const analysis = await analyzeImage({
      mimeType: request.file.mimetype,
      base64: request.file.buffer.toString("base64"),
      language,
    });

    const sessionData = {
      question: analysis.question,
      steps: analysis.steps,
      firstWrongStep: analysis.first_wrong_step,
      errorType: analysis.error_type,
      whyWrong: analysis.why_wrong,
      correctSolution: analysis.correct_solution,
      language,
    };

    if (
      analysis.confidence < 0.5 ||
      analysis.unreadable_parts.length > 0 ||
      analysis.steps.length === 0 ||
      !analysis.question.trim()
    ) {
      const unclearPart = analysis.unreadable_parts.length > 0
        ? analysis.unreadable_parts.join(", ")
        : !analysis.question.trim()
          ? "the question"
          : analysis.steps.length === 0
            ? "your working"
            : "some of the handwriting or working";
      response.json({
        needsRetake: true,
        message: TUTOR_STATUS_MESSAGES[language].retake(unclearPart),
        unreadableParts: analysis.unreadable_parts,
      });
      return;
    }

    const sessionId = createSession(sessionData);
    if (analysis.first_wrong_step === null) {
      const practiceQuestion = await generatePracticeQuestion(analysis.question, language, true);
      response.json({
        sessionId,
        question: analysis.question,
        steps: analysis.steps,
        firstWrongStep: null,
        errorType: null,
        confidence: analysis.confidence,
        firstTutorMessage: TUTOR_STATUS_MESSAGES[language].congratulation,
        practiceQuestion,
      });
      return;
    }

    const firstTutorMessage = await generateTutorReply(sessionData, 1, language, []);
    response.json({
      sessionId,
      question: analysis.question,
      steps: analysis.steps,
      firstWrongStep: analysis.first_wrong_step,
      errorType: analysis.error_type,
      confidence: analysis.confidence,
      firstTutorMessage,
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/reply", async (request, response, next) => {
  try {
    const { sessionId, message } = request.body ?? {};
    if (typeof sessionId !== "string" || typeof message !== "string" || !message.trim() || message.length > 2000) {
      response.status(400).json({ error: "Send your session ID and a message (up to 2,000 characters)." });
      return;
    }
    const session = getSession(sessionId);
    if (!session) {
      response.status(404).json({ error: "This tutoring session has expired. Upload your photo to start again." });
      return;
    }
    if (session.status !== "continuing") {
      response.status(409).json({ error: "This tutoring session is already complete. Try a practice question." });
      return;
    }

    const verdict = await classifyReply(session, message.trim());
    const shouldEscalate =
      session.hintLevel === 4 &&
      (verdict === "wrong" || verdict === "confused") &&
      session.maxLevelStruggleTurns + 1 >= 2;
    const nextHintLevel =
      verdict === "wrong" || verdict === "confused"
        ? Math.min(4, session.hintLevel + 1)
        : session.hintLevel;

    let tutorMessage;
    if (verdict === "correct") {
      const messages = TUTOR_STATUS_MESSAGES[session.language];
      tutorMessage = session.hintLevel <= 2 ? messages.resolvedFast : messages.resolved;
    } else if (shouldEscalate) {
      tutorMessage = TUTOR_STATUS_MESSAGES[session.language].escalated;
    } else {
      tutorMessage = await generateTutorReply(
        session,
        nextHintLevel,
        session.language,
        session.history,
        message.trim(),
        verdict,
      );
    }

    const transition = advanceTutor(session, verdict);
    addSessionMessage(session, "student", message.trim());
    addSessionMessage(session, "tutor", tutorMessage);
    response.json({
      tutorMessage,
      hintLevel: transition.hintLevel,
      status: transition.status,
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/practice", async (request, response, next) => {
  try {
    const { sessionId } = request.body ?? {};
    if (typeof sessionId !== "string") {
      response.status(400).json({ error: "A session ID is required." });
      return;
    }
    const session = getSession(sessionId);
    if (!session) {
      response.status(404).json({ error: "This tutoring session has expired. Upload your photo to start again." });
      return;
    }
    if (session.status !== "resolved") {
      response.status(409).json({ error: "Finish checking this step before starting a practice question." });
      return;
    }
    const question = await generatePracticeQuestion(session.question, session.language, session.hintLevel <= 2);
    response.json({ question });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError) {
    response.status(400).json({
      error: error.code === "LIMIT_FILE_SIZE"
        ? "That photo is too large. Please choose one under 10 MB."
        : "Please upload one notebook photo at a time.",
    });
    return;
  }
  if (error.message?.startsWith("Please upload")) {
    response.status(400).json({ error: error.message });
    return;
  }

  console.error("NotebookTutor request failed:", error);
  const errorMessage = error.message ?? "";
  const providerStatus = error.status ?? Number(errorMessage.match(/\[(\d{3})\s/)?.[1]);
  const missingApiKey = errorMessage.includes("GEMINI_API_KEY");
  const invalidApiKey = providerStatus === 401 || /API key not valid/i.test(errorMessage);
  const invalidModel = providerStatus === 404;
  const rateLimited = providerStatus === 429;
  const providerBusy = providerStatus >= 500;
  const status = missingApiKey || invalidApiKey || invalidModel || rateLimited || providerBusy ? 503 : 502;
  response.status(status).json({
    error: missingApiKey
      ? "The tutor is not configured yet. Add GEMINI_API_KEY to the root .env file."
      : invalidApiKey
        ? "Gemini rejected the API key. Replace GEMINI_API_KEY in the root .env with a valid key."
        : invalidModel
          ? "Neither configured Gemini model is available. Check GEMINI_MODEL and GEMINI_FALLBACK_MODEL in the root .env file."
          : rateLimited
            ? "Gemini API rate limit reached. Please check your Google AI Studio usage and try again later."
            : providerBusy
              ? "Gemini is temporarily busy. Please wait a moment and try again."
              : "The tutor couldn’t finish that just now. Please try again in a moment.",
  });
});

app.listen(port, () => {
  console.log(`NotebookTutor API listening on http://localhost:${port}`);
});

