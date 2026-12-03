import { useState } from "react";
import { analyzeNotebook, fetchPractice, sendReply } from "./api.js";
import PracticeCard from "./components/PracticeCard.jsx";
import StepsView from "./components/StepsView.jsx";
import TutorChat from "./components/TutorChat.jsx";
import UploadPanel from "./components/UploadPanel.jsx";

export default function App() {
  const [language, setLanguage] = useState("en");
  const [analysis, setAnalysis] = useState(null);
  const [sessionId, setSessionId] = useState("");
  const [messages, setMessages] = useState([]);
  const [hintLevel, setHintLevel] = useState(1);
  const [status, setStatus] = useState("continuing");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [retakeMessage, setRetakeMessage] = useState("");
  const [practiceQuestion, setPracticeQuestion] = useState("");

  async function handleAnalyze(file) {
    if (!file) return;
    setBusy("analyze");
    setError("");
    setRetakeMessage("");
    setAnalysis(null);
    setPracticeQuestion("");
    try {
      const result = await analyzeNotebook(file, language);
      if (result.needsRetake) {
        setRetakeMessage(result.message);
        return;
      }
      setAnalysis(result);
      setSessionId(result.sessionId);
      setMessages([{ role: "tutor", text: result.firstTutorMessage }]);
      setHintLevel(1);
      setStatus(result.firstWrongStep === null ? "resolved" : "continuing");
      setPracticeQuestion(result.practiceQuestion || "");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy("");
    }
  }

  async function handleReply(message) {
    setMessages((current) => [...current, { role: "student", text: message }]);
    setBusy("reply");
    setError("");
    try {
      const result = await sendReply(sessionId, message);
      setMessages((current) => [...current, { role: "tutor", text: result.tutorMessage }]);
      setHintLevel(result.hintLevel);
      setStatus(result.status);
    } catch (requestError) {
      setError(requestError.message);
      setMessages((current) => current.slice(0, -1));
    } finally {
      setBusy("");
    }
  }

  async function handlePractice() {
    setBusy("practice");
    setError("");
    try {
      const result = await fetchPractice(sessionId);
      setPracticeQuestion(result.question);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy("");
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="NotebookTutor home">
          <span className="brand-mark" aria-hidden="true">n.</span>
          <span>notebook<span className="brand-light">tutor</span></span>
        </a>
        <span className="topbar-note"><span className="online-dot" /> YOUR PATIENT MATHS BUDDY</span>
      </header>

      <section className="welcome">
        <div className="welcome-copy">
          <span className="eyebrow welcome-eyebrow">A LITTLE HELP, NOT THE ANSWER</span>
          <h1>Every great solution<br />starts with <em>one next step.</em></h1>
          <p>Share your working. We’ll find the first tricky bit and think it through together.</p>
        </div>
        <div className="welcome-doodle" aria-hidden="true">
          <span className="doodle-circle">x²</span>
          <span className="doodle-plus">+</span>
          <span className="doodle-spark">✳</span>
          <span className="doodle-underline" />
        </div>
      </section>

      {(error || retakeMessage) && (
        <div className={`notice${retakeMessage ? " notice-retake" : ""}`} role="alert">
          <span>{retakeMessage || error}</span>
          {retakeMessage && <strong>Try again with the page flat, bright, and in focus.</strong>}
        </div>
      )}

      <div className="workspace-grid">
        <div className="left-column">
          <UploadPanel
            onAnalyze={handleAnalyze}
            loading={busy === "analyze"}
            language={language}
            onLanguageChange={setLanguage}
            hasAnalysis={Boolean(analysis)}
          />
          <aside className="gentle-note">
            <span className="note-star" aria-hidden="true">✳</span>
            <p><strong>Mistakes are part of maths.</strong><br />We’ll focus on the first one, not judge the rest.</p>
          </aside>
        </div>

        <div className="right-column">
          {analysis ? (
            <>
              <StepsView analysis={analysis} language={language} />
              <TutorChat
                messages={messages}
                onSend={handleReply}
                loading={busy === "reply"}
                status={status}
                hintLevel={hintLevel}
              />
              {status !== "continuing" && (
                <PracticeCard
                  question={practiceQuestion}
                  onPractice={handlePractice}
                  loading={busy === "practice"}
                  enabled={status === "resolved"}
                />
              )}
            </>
          ) : (
            <section className="empty-state panel">
              <div className="empty-illustration" aria-hidden="true">
                <span className="paper-line line-one" />
                <span className="paper-line line-two" />
                <span className="paper-line line-three" />
                <span className="paper-spark">✳</span>
              </div>
              <span className="eyebrow">YOUR WORKSPACE</span>
              <h2>Your maths, your pace.</h2>
              <p>Upload a photo to get a gentle nudge toward the next step. Your full solution stays yours to discover.</p>
              <div className="empty-steps">
                <span><i>1</i> Share your work</span>
                <span><i>2</i> Find the first tricky step</span>
                <span><i>3</i> Work it out together</span>
              </div>
            </section>
          )}
        </div>
      </div>

      <footer className="page-footer">
        <span>Made for curious minds in Class 10.</span>
        <span>One hint at a time <span aria-hidden="true">✳</span></span>
      </footer>
    </main>
  );
}

