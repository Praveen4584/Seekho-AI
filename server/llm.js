import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  HARDER_PRACTICE_PROMPT,
  IMAGE_ANALYSIS_PROMPT,
  PRACTICE_PROMPT,
  REPLY_CLASSIFIER_PROMPT,
  TUTOR_PROMPT,
} from "./prompts.js";

const DEFAULT_MODEL = "gemini-3.8-flash";
const DEFAULT_FALLBACK_MODEL = "gemini-3.5-flash-lite";
const MODEL_TIMEOUT_MS = 45_000;

function getModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing. Add it to the root .env file.");
  }

  const client = new GoogleGenerativeAI(apiKey);
  const modelNames = [
    process.env.GEMINI_MODEL || DEFAULT_MODEL,
    process.env.GEMINI_FALLBACK_MODEL || DEFAULT_FALLBACK_MODEL,
  ];
  return [...new Set(modelNames)].map((name) => ({
    name,
    model: client.getGenerativeModel({ model: name }),
  }));
}

async function requestWithTimeout(request) {
  let timeoutId;
  try {
    return await Promise.race([
      request(),
      new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error("The AI request timed out. Please try again.")), MODEL_TIMEOUT_MS);
      }),
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function requestWithModelFallback(models, content) {
  if (models.length === 0) {
    throw new Error("No Gemini models are configured.");
  }

  for (let index = 0; index < models.length; index += 1) {
    try {
      return await requestWithTimeout(() => models[index].model.generateContent(content));
    } catch (error) {
      if (index === models.length - 1) {
        if (index === 0) throw error;
        const combinedError = new Error(
          `Gemini model "${models[0].name}" failed and fallback model "${models[index].name}" also failed: ${error.message}`,
          { cause: error },
        );
        if (error.status !== undefined) combinedError.status = error.status;
        throw combinedError;
      }

      console.warn(
        `Gemini model "${models[index].name}" failed; retrying with fallback model "${models[index + 1].name}".`,
      );
    }
  }
}

export async function generateText(prompt) {
  const result = await requestWithModelFallback(getModels(), prompt);
  return result.response.text().trim();
}

function parseJsonObject(text) {
  try {
    return JSON.parse(text);
  } catch {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(text.slice(firstBrace, lastBrace + 1));
    }
    throw new Error("The AI returned invalid JSON.");
  }
}

function validateAnalysis(value) {
  const validErrors = new Set([
    "sign_error",
    "arithmetic_slip",
    "formula_misuse",
    "concept_gap",
    "copying_error",
    "incomplete",
    "other",
  ]);
  if (
    !value ||
    typeof value.question !== "string" ||
    !Array.isArray(value.steps) ||
    !value.steps.every((step) =>
      Number.isInteger(step?.n) &&
      step.n > 0 &&
      typeof step.text === "string" &&
      step.text.trim().length > 0
    ) ||
    !(value.first_wrong_step === null || Number.isInteger(value.first_wrong_step)) ||
    !(value.error_type === null || validErrors.has(value.error_type)) ||
    typeof value.why_wrong !== "string" ||
    typeof value.correct_solution !== "string" ||
    typeof value.confidence !== "number" ||
    value.confidence < 0 ||
    value.confidence > 1 ||
    !Array.isArray(value.unreadable_parts) ||
    !value.unreadable_parts.every((part) => typeof part === "string")
  ) {
    throw new Error("The AI returned an analysis in an unexpected format.");
  }

  if (
    value.first_wrong_step !== null &&
    !value.steps.some((step) => step.n === value.first_wrong_step)
  ) {
    throw new Error("The AI identified a step that is not in the transcription.");
  }
  if (value.first_wrong_step === null && value.error_type !== null) {
    throw new Error("The AI returned an inconsistent error classification.");
  }

  return value;
}

export async function analyzeImage({ mimeType, base64, language }) {
  const prompt = `${IMAGE_ANALYSIS_PROMPT}\nStudent's preferred language: ${language}. Transcribe the work faithfully.`;
  let lastError;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const result = await requestWithModelFallback(getModels(), [
      prompt,
      { inlineData: { mimeType, data: base64 } },
    ]);
    try {
      return validateAnalysis(parseJsonObject(result.response.text()));
    } catch (error) {
      lastError = error;
    }
  }

  throw new Error(`Could not read the image response: ${lastError.message}`);
}

function parseVerdict(text) {
  const value = parseJsonObject(text);
  const verdicts = new Set(["correct", "wrong", "confused", "off_topic"]);
  if (!value || !verdicts.has(value.verdict)) {
    throw new Error("The AI returned an invalid reply classification.");
  }
  return value.verdict;
}

export async function classifyReply(session, message) {
  const prompt = `${REPLY_CLASSIFIER_PROMPT}
Question: ${session.question}
First incorrect step: ${session.firstWrongStep}
Private correct reasoning for classification only: ${session.correctSolution}
Why the step was wrong: ${session.whyWrong}
Student's latest message: ${message}
Return the required JSON verdict only.`;

  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const text = await generateText(prompt);
    try {
      return parseVerdict(text);
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`Could not classify the reply: ${lastError.message}`);
}

export async function generateTutorReply(session, level, language, history, latestMessage = "", verdict = "") {
  const prompt = `${TUTOR_PROMPT}
Question: ${session.question}
Student's transcribed steps: ${JSON.stringify(session.steps)}
First incorrect step number: ${session.firstWrongStep}
Error type: ${session.errorType}
Private explanation of the error (never quote or disclose): ${session.whyWrong}
Private correct reasoning (never quote, solve from, or disclose): ${session.correctSolution}
Hint level: ${level}
Language: ${language}
Conversation history: ${JSON.stringify(history)}
Reply classification: ${verdict || "first tutor turn"}
Student's latest message: ${latestMessage || "(first tutor turn)"}
Write only the tutor's message.`;

  const reply = await generateText(prompt);
  if (!reply || reply.split(/\s+/).length > 60) {
    throw new Error("The AI returned a tutor reply outside the requested length.");
  }
  return reply;
}

export async function generatePracticeQuestion(question, language, harder = false) {
  const template = harder ? HARDER_PRACTICE_PROMPT : PRACTICE_PROMPT;
  const generated = await generateText(
    `${template}\nLanguage: ${language}\nOriginal question (use only to identify the concept): ${question}`,
  );
  if (!generated || generated.length > 500) {
    throw new Error("The AI did not return a valid practice question.");
  }
  return generated;
}

