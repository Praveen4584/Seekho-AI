export default function StepsView({ analysis }) {
  return (
    <section className="panel steps-panel" aria-labelledby="steps-heading">
      <div className="section-heading">
        <span className="step-index">02</span>
        <div>
          <h2 id="steps-heading">Let’s look together</h2>
          <p>Here’s what I could read from your page.</p>
        </div>
      </div>

      <div className="question-card">
        <span className="eyebrow">THE QUESTION</span>
        <p>{analysis.question}</p>
      </div>

      <ol className="steps-list">
        {analysis.steps.map((step) => {
          const isWrong = step.n === analysis.firstWrongStep;
          return (
            <li className={`step-row${isWrong ? " step-row-wrong" : ""}`} key={`${step.n}-${step.text}`}>
              <span className="step-number">{step.n}</span>
              <span className="step-text">{step.text}</span>
              {isWrong && <span className="wrong-label">Let’s revisit</span>}
            </li>
          );
        })}
      </ol>
      {analysis.firstWrongStep === null && (
        <div className="all-correct"><span aria-hidden="true">✦</span> Your steps look good to me.</div>
      )}
    </section>
  );
}

