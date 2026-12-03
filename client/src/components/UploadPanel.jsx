import { useEffect, useRef, useState } from "react";

const languages = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी · Hindi" },
  { value: "kn", label: "ಕನ್ನಡ · Kannada" },
];

export default function UploadPanel({
  onAnalyze,
  loading,
  language,
  onLanguageChange,
  hasAnalysis,
}) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileError, setFileError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function chooseFile(nextFile) {
    setFileError("");
    if (!nextFile) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(nextFile.type)) {
      setFile(null);
      setFileError("Choose a JPG, PNG, or WebP photo.");
      return;
    }
    if (nextFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setFileError("This photo is over 10 MB. Choose a smaller image.");
      return;
    }
    setFile(nextFile);
  }

  function handleDrop(event) {
    event.preventDefault();
    chooseFile(event.dataTransfer.files[0]);
  }

  return (
    <section className="panel upload-panel" aria-labelledby="upload-heading">
      <div className="section-heading">
        <span className="step-index">01</span>
        <div>
          <h2 id="upload-heading">Your notebook</h2>
          <p>One clear photo of your question and working.</p>
        </div>
      </div>

      <button
        className={`upload-dropzone${previewUrl ? " has-preview" : ""}`}
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        aria-label={previewUrl ? "Choose a different notebook photo" : "Choose or drop a notebook photo"}
      >
        {previewUrl ? (
          <>
            <img className="image-preview" src={previewUrl} alt="Preview of your notebook photo" />
            <span className="preview-change">Tap to change photo</span>
          </>
        ) : (
          <span className="dropzone-copy">
            <span className="upload-icon" aria-hidden="true">↑</span>
            <strong>Drop your photo here</strong>
            <span>or tap to browse · JPG, PNG, WebP</span>
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        onChange={(event) => {
          chooseFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      <label className="language-label" htmlFor="language-select">Tutor language</label>
      <select
        id="language-select"
        value={language}
        onChange={(event) => onLanguageChange(event.target.value)}
      >
        {languages.map((option) => (
          <option value={option.value} key={option.value}>{option.label}</option>
        ))}
      </select>

      {fileError && <p className="inline-error" role="alert">{fileError}</p>}

      <button
        className="button button-primary analyze-button"
        type="button"
        onClick={() => onAnalyze(file)}
        disabled={!file || loading}
      >
        {loading ? <><span className="spinner" /> Reading your work…</> : hasAnalysis ? "Check another photo" : "Read my working"}
      </button>
      <p className="privacy-note"><span aria-hidden="true">✦</span> Not stored here · sent to OpenAI to read.</p>
    </section>
  );
}

