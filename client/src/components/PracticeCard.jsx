export default function PracticeCard({ question, onPractice, loading, enabled }) {
  return (
    <section className={`practice-card${question ? " practice-card-ready" : ""}`} aria-labelledby="practice-heading">
      <div className="practice-copy">
        <span className="practice-icon" aria-hidden="true">✳</span>
        <div>
          <h2 id="practice-heading">{question ? "One more, just for you" : "Ready for a little practice?"}</h2>
          {question ? (
            <p className="practice-question">{question}</p>
          ) : (
            <p>Try a fresh question to see how much you’ve got.</p>
          )}
        </div>
      </div>
      {enabled && (
        <button className="button button-secondary" type="button" onClick={onPractice} disabled={loading}>
          {loading ? <><span className="spinner spinner-dark" /> Making one…</> : "Try a practice question"}
        </button>
      )}
    </section>
  );
}

