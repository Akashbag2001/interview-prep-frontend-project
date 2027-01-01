import { useRef, useState } from "react";
import { Link } from "react-router";
import { ThemeToggle } from "../../../components/ThemeToggler.jsx";
import "../style/home.scss";

const JD_LIMIT = 8000;
const NOTES_LIMIT = 2000;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const JD_MIN = 40;

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path
      d="M3.5 8.5l3 3 6-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Home = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resume, setResume] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef(null);

  const hasJobDescription = jobDescription.trim().length >= JD_MIN;
  const isReady = hasJobDescription && Boolean(resume);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setResume(null);
      setFileError("That file isn’t a PDF. Export your resume as a PDF and try again.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setResume(null);
      setFileError(`That file is ${formatSize(file.size)}. Please keep it under 5 MB.`);
      return;
    }

    setFileError("");
    setResume(file);
  };

  const clearFile = () => {
    setResume(null);
    setFileError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: send { jobDescription, selfDescription, resume } to the interview report service.
  };

  return (
    <div className="interview-setup">
      <header className="interview-setup__bar">
        <div className="interview-setup__bar-inner">
          <Link to="/" className="brand" aria-label="ResumeForge home">
            <span className="brand__mark" aria-hidden="true">R</span>
            <span className="brand__name">ResumeForge</span>
          </Link>
          <div className="interview-setup__bar-actions">
            <span className="interview-setup__bar-label">Interview report</span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="interview-setup__main">
        <div className="page-head">
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Step 1 of 2
          </span>
          <h1 className="page-head__title">Prepare for the role you’re chasing.</h1>
          <p className="page-head__subtitle">
            Give us the job spec and your resume. We’ll map your experience against
            what the role actually asks for and generate a tailored interview report.
          </p>
        </div>

        <form className="setup-grid" onSubmit={handleSubmit} noValidate>
          <section className="panel">
            <div className="panel__head">
              <span className="panel__step" aria-hidden="true">1</span>
              <div>
                <h2 className="panel__title">Target role</h2>
                <p className="panel__hint">
                  Paste the full job specification or role requirements.
                </p>
              </div>
            </div>

            <div className="field field--grow">
              <div className="field__label">
                <label htmlFor="jobdescription">
                  Job description
                  <span className="chip chip--required">Required</span>
                </label>
                <span className="field__meta">
                  {jobDescription.length.toLocaleString()} / {JD_LIMIT.toLocaleString()}
                </span>
              </div>
              <textarea
                id="jobdescription"
                name="jobdescription"
                maxLength={JD_LIMIT}
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder="Paste responsibilities, key qualifications, and tech stack requirements…"
              />
              <p className="field__help">
                The more complete the spec, the sharper the questions we generate.
              </p>
            </div>
          </section>

          <section className="panel">
            <div className="panel__head">
              <span className="panel__step" aria-hidden="true">2</span>
              <div>
                <h2 className="panel__title">Candidate profile</h2>
                <p className="panel__hint">
                  Provide your resume and any extra context.
                </p>
              </div>
            </div>

            <div className="field">
              <div className="field__label">
                <label htmlFor="resume">
                  Resume
                  <span className="chip chip--required">Required</span>
                </label>
                <span className="field__meta">PDF · max 5 MB</span>
              </div>

              <div
                className={[
                  "dropzone",
                  isDragging ? "is-dragging" : "",
                  resume ? "is-filled" : "",
                  fileError ? "has-error" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
                onDrop={() => setIsDragging(false)}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  name="resume"
                  id="resume"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  aria-describedby="resume-status"
                />
                {resume ? (
                  <div className="dropzone__body">
                    <span className="dropzone__icon dropzone__icon--done" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span className="dropzone__text">
                      <strong className="dropzone__filename">{resume.name}</strong>
                      <span className="dropzone__sub">
                        {formatSize(resume.size)} · click to replace
                      </span>
                    </span>
                    <button type="button" className="dropzone__clear" onClick={clearFile}>
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="dropzone__body">
                    <span className="dropzone__icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20" focusable="false">
                        <path
                          d="M10 13.5V3.5m0 0L6.5 7M10 3.5L13.5 7M3.5 13v2.5a1 1 0 001 1h11a1 1 0 001-1V13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="dropzone__text">
                      <strong>Choose a PDF</strong>
                      <span className="dropzone__sub">or drag &amp; drop it here</span>
                    </span>
                  </div>
                )}
              </div>

              <p
                id="resume-status"
                className={`field__help${fileError ? " field__help--error" : ""}`}
                role={fileError ? "alert" : undefined}
              >
                {fileError || "Your file stays private and is used only for this report."}
              </p>
            </div>

            <div className="field field--grow">
              <div className="field__label">
                <label htmlFor="selfDescription">
                  Self-description
                  <span className="chip chip--optional">Optional</span>
                </label>
                <span className="field__meta">
                  {selfDescription.length.toLocaleString()} / {NOTES_LIMIT.toLocaleString()}
                </span>
              </div>
              <textarea
                id="selfDescription"
                name="selfDescription"
                maxLength={NOTES_LIMIT}
                value={selfDescription}
                onChange={(event) => setSelfDescription(event.target.value)}
                placeholder="Highlight key achievements, domain focus, or details not covered in your resume…"
              />
            </div>

            <div className="panel__footer">
              <ul className="checklist">
                <li className={`checklist__item${hasJobDescription ? " is-done" : ""}`}>
                  <span className="checklist__tick" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  Job description added
                </li>
                <li className={`checklist__item${resume ? " is-done" : ""}`}>
                  <span className="checklist__tick" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  Resume uploaded
                </li>
              </ul>

              <button className="submit" type="submit" disabled={!isReady}>
                Generate interview report
              </button>
              <p className="submit__note">
                {isReady
                  ? "Takes about a minute. You can refine your answers afterwards."
                  : "Add the job description and your resume to continue."}
              </p>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
};

export default Home;
