const REVIEW_COPY = {
  en: {
    heading: "Step-by-step feedback",
    wrongTitle: (step) => `First place to revisit · Step ${step}`,
    rightTitle: "What was right?",
    rightBefore: (step) =>
      `Steps 1–${step - 1} are valid. The first break starts here. Later lines may follow from this step, but they still depend on it—check them again after revisiting it.`,
    rightAtStart:
      "You showed each line clearly, so the first issue is easy to locate. There are no earlier algebra steps to mark as correct. Later arithmetic may be correct relative to Step 1, but it inherits that change and needs rechecking.",
    reasons: {
      sign_error:
        "This line changes a sign or operation in a way that does not keep both sides equivalent. When isolating a term, use its inverse operation on both sides.",
      arithmetic_slip:
        "The arithmetic in this line does not match the previous line. Recheck just this calculation before carrying it forward.",
      formula_misuse:
        "Check whether the formula fits the question and whether each value is in the right place. What does each symbol represent here?",
      concept_gap:
        "The rule used here may not apply to the previous line. Check which rule you are using and whether its conditions are met.",
      copying_error:
        "Compare this line with the question and the previous line. A number, sign, or symbol may have changed while copying.",
      incomplete:
        "There may be a missing operation or explanation between this line and the one before it. Write out the step in between.",
      other:
        "Check whether this line follows from the one before it, and whether the same operation keeps both sides balanced.",
    },
  },
  hi: {
    heading: "चरण-दर-चरण प्रतिक्रिया",
    wrongTitle: (step) => `पहली बार जाँचने वाला चरण · ${step}`,
    rightTitle: "क्या सही था?",
    rightBefore: (step) =>
      `चरण 1 से ${step - 1} तक का काम सही है। पहली चूक यहीं शुरू होती है। आगे की पंक्तियाँ इस चरण से निकली हो सकती हैं, लेकिन वे इसी पर निर्भर हैं—इसे दोबारा देखने के बाद उन्हें भी जाँचें।`,
    rightAtStart:
      "तुमने हर पंक्ति साफ़ लिखी है, इसलिए पहली चूक ढूँढना आसान है। इससे पहले कोई बीजगणितीय चरण नहीं है जिसे सही कहा जा सके। आगे की गणना चरण 1 के अनुसार सही हो सकती है, लेकिन वह उसी बदलाव पर निर्भर है और उसे दोबारा जाँचना होगा।",
    reasons: {
      sign_error:
        "इस पंक्ति में चिह्न या क्रिया ऐसे बदली है कि दोनों पक्ष बराबर नहीं रहते। किसी पद को अलग करने के लिए उसकी उलटी क्रिया दोनों पक्षों पर करें।",
      arithmetic_slip:
        "इस पंक्ति की गणना पिछली पंक्ति से मेल नहीं खाती। आगे बढ़ाने से पहले सिर्फ़ इस गणना को दोबारा जाँचें।",
      formula_misuse:
        "जाँचें कि सूत्र सवाल के लिए सही है और हर मान सही जगह रखा गया है। यहाँ हर चिन्ह का क्या अर्थ है?",
      concept_gap:
        "यहाँ इस्तेमाल किया गया नियम पिछली पंक्ति पर लागू न हो। सोचें कि कौन-सा नियम लगा रहे हैं और उसकी शर्तें पूरी हैं या नहीं।",
      copying_error:
        "इस पंक्ति को सवाल और पिछली पंक्ति से मिलाएँ। नकल करते समय कोई संख्या, चिह्न या संकेत बदल गया हो सकता है।",
      incomplete:
        "इस पंक्ति और पिछली पंक्ति के बीच कोई क्रिया या व्याख्या छूटी हो सकती है। बीच का चरण लिखकर देखें।",
      other:
        "जाँचें कि यह पंक्ति पिछली पंक्ति से सही तरह निकलती है और दोनों पक्ष बराबर रहते हैं।",
    },
  },
  kn: {
    heading: "ಹಂತ ಹಂತದ ಪ್ರತಿಕ್ರಿಯೆ",
    wrongTitle: (step) => `ಮತ್ತೆ ಪರಿಶೀಲಿಸಬೇಕಾದ ಮೊದಲ ಹಂತ · ${step}`,
    rightTitle: "ಯಾವುದು ಸರಿಯಾಗಿತ್ತು?",
    rightBefore: (step) =>
      `ಹಂತ 1ರಿಂದ ${step - 1}ರವರೆಗಿನ ಕೆಲಸ ಸರಿಯಾಗಿದೆ. ಮೊದಲ ತಪ್ಪು ಇಲ್ಲಿಂದ ಆರಂಭವಾಗುತ್ತದೆ. ಮುಂದಿನ ಸಾಲುಗಳು ಈ ಹಂತದಿಂದ ಸರಿಯಾಗಿ ಬಂದಿರಬಹುದು, ಆದರೆ ಅವು ಇದರ ಮೇಲೆಯೇ ಅವಲಂಬಿತವಾಗಿವೆ—ಇದನ್ನು ಮರುಪರಿಶೀಲಿಸಿದ ನಂತರ ಅವನ್ನೂ ಪರಿಶೀಲಿಸು.`,
    rightAtStart:
      "ನೀನು ಪ್ರತಿಯೊಂದು ಸಾಲನ್ನೂ ಸ್ಪಷ್ಟವಾಗಿ ಬರೆದಿದ್ದೀಯ; ಆದ್ದರಿಂದ ಮೊದಲ ತಪ್ಪನ್ನು ಗುರುತಿಸುವುದು ಸುಲಭ. ಇದಕ್ಕೂ ಮೊದಲು ಸರಿಯೆಂದು ಹೇಳಬಹುದಾದ ಬೀಜಗಣಿತದ ಹಂತವಿಲ್ಲ. ಮುಂದಿನ ಲೆಕ್ಕಗಳು ಹಂತ 1ರ ಪ್ರಕಾರ ಸರಿಯಾಗಿರಬಹುದು, ಆದರೆ ಅವು ಆ ಬದಲಾವಣೆಯ ಮೇಲೆಯೇ ಅವಲಂಬಿತವಾಗಿವೆ; ಅವನ್ನು ಮತ್ತೆ ಪರಿಶೀಲಿಸಬೇಕು.",
    reasons: {
      sign_error:
        "ಈ ಸಾಲಿನಲ್ಲಿ ಚಿಹ್ನೆ ಅಥವಾ ಕ್ರಿಯೆ ಬದಲಾಗಿರುವುದರಿಂದ ಎರಡೂ ಬದಿಗಳ ಸಮಾನತೆ ಉಳಿದಿಲ್ಲ. ಒಂದು ಪದವನ್ನು ಪ್ರತ್ಯೇಕಿಸಲು ಅದರ ವಿರುದ್ಧ ಕ್ರಿಯೆಯನ್ನು ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಮಾಡು.",
      arithmetic_slip:
        "ಈ ಸಾಲಿನ ಲೆಕ್ಕ ಹಿಂದಿನ ಸಾಲಿಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ. ಮುಂದುವರಿಸುವ ಮೊದಲು ಈ ಲೆಕ್ಕವನ್ನಷ್ಟೇ ಮತ್ತೆ ಪರಿಶೀಲಿಸು.",
      formula_misuse:
        "ಸೂತ್ರವು ಈ ಪ್ರಶ್ನೆಗೆ ಸರಿಹೊಂದುತ್ತದೆಯೇ ಮತ್ತು ಪ್ರತಿ ಮೌಲ್ಯ ಸರಿಯಾದ ಸ್ಥಾನದಲ್ಲಿದೆಯೇ ಪರಿಶೀಲಿಸು. ಇಲ್ಲಿ ಪ್ರತಿ ಸಂಕೇತದ ಅರ್ಥವೇನು?",
      concept_gap:
        "ಇಲ್ಲಿ ಬಳಸಿದ ನಿಯಮ ಹಿಂದಿನ ಸಾಲಿಗೆ ಅನ್ವಯಿಸದೇ ಇರಬಹುದು. ಯಾವ ನಿಯಮ ಬಳಸುತ್ತಿದ್ದೀಯ ಮತ್ತು ಅದರ ಷರತ್ತುಗಳು ಪೂರ್ತಿಯಾಗಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸು.",
      copying_error:
        "ಈ ಸಾಲನ್ನು ಪ್ರಶ್ನೆ ಮತ್ತು ಹಿಂದಿನ ಸಾಲಿನೊಂದಿಗೆ ಹೋಲಿಸು. ನಕಲಿಸುವಾಗ ಸಂಖ್ಯೆ, ಚಿಹ್ನೆ ಅಥವಾ ಸಂಕೇತ ಬದಲಾಗಿರಬಹುದು.",
      incomplete:
        "ಈ ಸಾಲು ಮತ್ತು ಹಿಂದಿನ ಸಾಲಿನ ನಡುವೆ ಒಂದು ಕ್ರಿಯೆ ಅಥವಾ ವಿವರಣೆ ಬಿಟ್ಟುಹೋಗಿರಬಹುದು. ಮಧ್ಯದ ಹಂತವನ್ನು ಬರೆದು ನೋಡು.",
      other:
        "ಈ ಸಾಲು ಹಿಂದಿನ ಸಾಲಿನಿಂದ ಸರಿಯಾಗಿ ಬರುತ್ತದೆಯೇ ಮತ್ತು ಎರಡೂ ಬದಿಗಳ ಸಮಾನತೆ ಉಳಿದಿದೆಯೇ ಪರಿಶೀಲಿಸು.",
    },
  },
};

export default function StepsView({ analysis, language }) {
  const copy = REVIEW_COPY[language] || REVIEW_COPY.en;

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
      {analysis.firstWrongStep !== null && (
        <section className="step-breakdown" aria-label={copy.heading}>
          <h3>{copy.heading}</h3>
          <div className="step-breakdown-grid">
            <article className="breakdown-item breakdown-wrong">
              <h4>{copy.wrongTitle(analysis.firstWrongStep)}</h4>
              <p>{copy.reasons[analysis.errorType] || copy.reasons.other}</p>
            </article>
            <article className="breakdown-item breakdown-right">
              <h4>{copy.rightTitle}</h4>
              <p>
                {analysis.firstWrongStep > 1
                  ? copy.rightBefore(analysis.firstWrongStep)
                  : copy.rightAtStart}
              </p>
            </article>
          </div>
        </section>
      )}
      {analysis.firstWrongStep === null && (
        <div className="all-correct"><span aria-hidden="true">✦</span> Your steps look good to me.</div>
      )}
    </section>
  );
}

