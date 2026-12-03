import { useEffect, useRef, useState } from "react";

export default function TutorChat({ messages, onSend, loading, status, hintLevel }) {
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  async function submit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || loading) return;
    setDraft("");
    await onSend(message);
  }

  const heading = status === "resolved"
    ? "A little conversation"
    : status === "escalated"
      ? "A note for you"
      : "Let’s figure it out";

  return (
    <section className="panel chat-panel" aria-labelledby="chat-heading">
      <div className="chat-header">
        <div className="section-heading">
          <span className="step-index">03</span>
          <div>
            <h2 id="chat-heading">{heading}</h2>
            <p>No rush. Think out loud with me.</p>
          </div>
        </div>
        <span className="hint-badge" aria-label={`Hint level ${hintLevel} of 4`}>
          <span className="hint-sparkle" aria-hidden="true">✳</span> Hint {hintLevel}/4
        </span>
      </div>

      <div className="chat-messages" aria-live="polite">
        {messages.map((message, index) => (
          <div className={`message message-${message.role}`} key={`${message.role}-${index}`}>
            {message.role === "tutor" && <span className="tutor-avatar" aria-hidden="true">n.</span>}
            <p>{message.text}</p>
          </div>
        ))}
        {loading && (
          <div className="message message-tutor" aria-label="Tutor is thinking">
            <span className="tutor-avatar" aria-hidden="true">n.</span>
            <p className="thinking-dots"><i /><i /><i /></p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {status === "continuing" ? (
        <form className="reply-form" onSubmit={submit}>
          <label className="visually-hidden" htmlFor="student-reply">Your reply</label>
          <input
            id="student-reply"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type what you’re thinking…"
            maxLength={2000}
            disabled={loading}
          />
          <button type="submit" className="send-button" disabled={!draft.trim() || loading} aria-label="Send reply">
            <span aria-hidden="true">↗</span>
          </button>
        </form>
      ) : (
        <div className={`chat-status chat-status-${status}`}>
          {status === "escalated" ? "It’s always okay to ask your teacher for a hand." : "You’ve got this. Keep practising at your own pace."}
        </div>
      )}
      <p className="chat-footnote">Little hints, never the whole answer.</p>
    </section>
  );
}

