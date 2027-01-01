import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { ThemeToggle } from "../../../components/ThemeToggler.jsx";
import { sampleReport } from "../data/sampleReport.js";
import "../../../styles/interview.scss";

const SECTIONS = [
  { id: "technical", label: "Technical Questions" },
  { id: "behavioral", label: "Behavioral Questions" },
  { id: "roadmap", label: "Road Map" },
];

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 };

const formatDate = (iso) => {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getScoreMeta = (score) => {
  if (score >= 80) return { tone: "good", caption: "Strong match for this role" };
  if (score >= 60) return { tone: "mid", caption: "Good match for this role" };
  return { tone: "low", caption: "Needs targeted preparation" };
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

const ChevronIcon = () => (
  <svg
    className="qa-card__chevron"
    viewBox="0 0 20 20"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M5.5 7.5L10 12l4.5-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SectionIcon = ({ id }) => {
  if (id === "technical") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <path
          d="M7 6L3 10l4 4m6-8l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === "behavioral") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <path
          d="M4 5.5A1.5 1.5 0 015.5 4h9A1.5 1.5 0 0116 5.5v6A1.5 1.5 0 0114.5 13H8l-3.5 3v-3A1.5 1.5 0 014 11.5v-6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M16.5 3.5L9.5 10.5m7-7l-4.5 13-2.5-5.5L4 8.5l12.5-5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const MatchScoreRing = ({ score }) => {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);
  const { tone, caption } = getScoreMeta(clamped);

  return (
    <div
      className={`match-score match-score--${tone}`}
      aria-label={`Match score ${clamped} percent, ${caption}`}
    >
      <div className="match-score__ring">
        <svg viewBox="0 0 92 92" aria-hidden="true" focusable="false">
          <circle className="match-score__track" cx="46" cy="46" r={radius} />
          <circle
            className="match-score__fill"
            cx="46"
            cy="46"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="match-score__center">
          <span className="match-score__number">{clamped}</span>
          <span className="match-score__percent">%</span>
        </div>
      </div>
      <p className="match-score__caption">{caption}</p>
    </div>
  );
};

const QuestionPanel = ({
  title,
  items,
  sectionKey,
  openAnswers,
  onToggleAnswer,
  onToggleAll,
}) => {
  const allExpanded =
    items.length > 0 && items.every((_, idx) => Boolean(openAnswers[`${sectionKey}-${idx}`]));

  return (
    <>
      <div className="report-content__head">
        <div className="report-content__title-row">
          <h2 className="report-content__title">{title}</h2>
          <span className="report-content__pill">
            {items.length} {items.length === 1 ? "question" : "questions"}
          </span>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="report-content__action"
            onClick={() => onToggleAll(sectionKey, items.length, !allExpanded)}
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="report-content__empty">No questions generated for this section yet.</div>
      ) : (
        <div className="report-content__list">
          {items.map((item, idx) => {
            const key = `${sectionKey}-${idx}`;
            const isOpen = Boolean(openAnswers[key]);
            const bodyId = `qa-body-${key}`;

            return (
              <article key={key} className={`qa-card${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="qa-card__trigger"
                  aria-expanded={isOpen}
                  aria-controls={bodyId}
                  onClick={() => onToggleAnswer(key)}
                >
                  <span className="qa-card__index">Q{idx + 1}</span>
                  <span className="qa-card__question">{item.question}</span>
                  <ChevronIcon />
                </button>

                {isOpen && (
                  <div id={bodyId} className="qa-card__body">
                    {item.intention && (
                      <div className="qa-card__block">
                        <span className="qa-card__badge qa-card__badge--intention">
                          Intention
                        </span>
                        <p className="qa-card__text">{item.intention}</p>
                      </div>
                    )}

                    {item.answer && (
                      <div className="qa-card__block">
                        <span className="qa-card__badge qa-card__badge--answer">
                          Model Answer
                        </span>
                        <p className="qa-card__text">{item.answer}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </>
  );
};

const RoadmapPanel = ({ plan, completedTasks, onToggleTask }) => {
  const totalTasks = plan.reduce((sum, day) => sum + (day.tasks?.length || 0), 0);
  const doneCount = plan.reduce((sum, day, dIdx) => {
    const tasks = day.tasks || [];
    return (
      sum +
      tasks.filter((_, tIdx) => completedTasks[`${day._id || dIdx}-${tIdx}`]).length
    );
  }, 0);
  const pct = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;

  return (
    <>
      <div className="report-content__head">
        <div className="report-content__title-row">
          <h2 className="report-content__title">Road Map</h2>
          <span className="report-content__pill">
            {plan.length} {plan.length === 1 ? "day" : "days"}
          </span>
        </div>
        {totalTasks > 0 && (
          <div className="roadmap-progress" aria-label={`${doneCount} of ${totalTasks} tasks completed`}>
            <div className="roadmap-progress__bar" aria-hidden="true">
              <div className="roadmap-progress__fill" style={{ width: `${pct}%` }} />
            </div>
            <span>
              {doneCount} / {totalTasks} done
            </span>
          </div>
        )}
      </div>

      {plan.length === 0 ? (
        <div className="report-content__empty">No preparation plan generated yet.</div>
      ) : (
        <div className="report-content__list">
          {plan.map((entry, dIdx) => {
            const tasks = entry.tasks || [];
            const dayKey = entry._id || `day-${entry.day ?? dIdx}`;
            const dayDone = tasks.filter(
              (_, tIdx) => completedTasks[`${entry._id || dIdx}-${tIdx}`],
            ).length;

            return (
              <article key={dayKey} className="roadmap-day">
                <div className="roadmap-day__head">
                  <div className="roadmap-day__title-wrap">
                    <span className="roadmap-day__badge">Day {entry.day ?? dIdx + 1}</span>
                    <h3 className="roadmap-day__focus">{entry.focus}</h3>
                  </div>
                  <span className="roadmap-day__count">
                    {dayDone} / {tasks.length} tasks
                  </span>
                </div>

                <ul className="roadmap-day__tasks">
                  {tasks.map((task, tIdx) => {
                    const taskKey = `${entry._id || dIdx}-${tIdx}`;
                    const isDone = Boolean(completedTasks[taskKey]);
                    return (
                      <li key={taskKey}>
                        <button
                          type="button"
                          className={`roadmap-day__task-btn${isDone ? " is-done" : ""}`}
                          aria-pressed={isDone}
                          onClick={() => onToggleTask(taskKey)}
                        >
                          <span className="roadmap-day__tick" aria-hidden="true">
                            <CheckIcon />
                          </span>
                          <span className="roadmap-day__task-text">{task}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
};

const Interview = () => {
  const location = useLocation();
  const report =
    location.state?.interviewReport ||
    location.state?.report?.interviewReport ||
    sampleReport;

  const [activeTab, setActiveTab] = useState("technical");
  const [openAnswers, setOpenAnswers] = useState({
    "technical-0": true,
    "behavioral-0": true,
  });
  const [completedTasks, setCompletedTasks] = useState({});

  const technicalQuestions = report.technicalQuestions || [];
  const behavioralQuestions = report.behavioralQuestions || [];
  const preparationPlan = useMemo(
    () => [...(report.preparationPlan || [])].sort((a, b) => (a.day ?? 0) - (b.day ?? 0)),
    [report.preparationPlan],
  );
  const skillGaps = useMemo(
    () =>
      [...(report.skillGaps || [])].sort(
        (a, b) => (SEVERITY_ORDER[a.severity] ?? 3) - (SEVERITY_ORDER[b.severity] ?? 3),
      ),
    [report.skillGaps],
  );

  const toggleAnswer = (key) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllAnswers = (sectionKey, length, expand) => {
    setOpenAnswers((prev) => {
      const next = { ...prev };
      for (let i = 0; i < length; i += 1) {
        next[`${sectionKey}-${i}`] = expand;
      }
      return next;
    });
  };

  const toggleTask = (taskKey) => {
    setCompletedTasks((prev) => ({ ...prev, [taskKey]: !prev[taskKey] }));
  };

  const createdLabel = formatDate(report.createdAt);
  const hasScore = typeof report.matchScore === "number";

  return (
    <div className="interview">
      <header className="interview__bar">
        <div className="interview__bar-inner">
          <Link to="/home" className="brand" aria-label="ResumeForge home">
            <span className="brand__mark" aria-hidden="true">R</span>
            <span className="brand__name">ResumeForge</span>
          </Link>

          <div className="interview__bar-actions">
            <Link to="/home" className="interview__back-link">
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path
                  d="M10 3.5L5.5 8l4.5 4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              New report
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="interview__main">
        <div className="report-head">
          <div className="report-head__info">
            <div className="report-head__meta-row">
              <span className="report-head__eyebrow">
                <span className="report-head__dot" aria-hidden="true" />
                Interview report
              </span>
              {createdLabel && (
                <span className="report-head__date">Generated {createdLabel}</span>
              )}
            </div>
            <h1 className="report-head__title">{report.title}</h1>
          </div>

          {(hasScore || skillGaps.length > 0) && (
            <a href="#report-insights" className="report-head__mobile-jump">
              {hasScore && <span>{report.matchScore}% match</span>}
              {hasScore && skillGaps.length > 0 && <span aria-hidden="true">·</span>}
              {skillGaps.length > 0 && (
                <span>
                  {skillGaps.length} {skillGaps.length === 1 ? "gap" : "gaps"}
                </span>
              )}
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>

        <div className="report-shell">
          <nav className="report-nav" aria-label="Report sections">
            <span className="report-nav__heading">Sections</span>
            <div className="report-nav__list" role="tablist">
              {SECTIONS.map((section) => {
                const isActive = activeTab === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="tab"
                    id={`tab-${section.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${section.id}`}
                    className={`report-nav__item${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveTab(section.id)}
                  >
                    <SectionIcon id={section.id} />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <section
            className="report-content"
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
          >
            {activeTab === "technical" && (
              <QuestionPanel
                title="Technical Questions"
                items={technicalQuestions}
                sectionKey="technical"
                openAnswers={openAnswers}
                onToggleAnswer={toggleAnswer}
                onToggleAll={toggleAllAnswers}
              />
            )}

            {activeTab === "behavioral" && (
              <QuestionPanel
                title="Behavioral Questions"
                items={behavioralQuestions}
                sectionKey="behavioral"
                openAnswers={openAnswers}
                onToggleAnswer={toggleAnswer}
                onToggleAll={toggleAllAnswers}
              />
            )}

            {activeTab === "roadmap" && (
              <RoadmapPanel
                plan={preparationPlan}
                completedTasks={completedTasks}
                onToggleTask={toggleTask}
              />
            )}
          </section>

          <aside id="report-insights" className="report-aside" aria-label="Match score and skill gaps">
            {hasScore && (
              <div className="report-aside__section">
                <span className="report-aside__heading">Match Score</span>
                <MatchScoreRing score={report.matchScore} />
              </div>
            )}

            <div className="report-aside__section">
              <span className="report-aside__heading">Skill Gaps</span>
              {skillGaps.length === 0 ? (
                <div className="report-content__empty">No major skill gaps detected.</div>
              ) : (
                <ul className="skill-gaps">
                  {skillGaps.map((gap, idx) => {
                    const severity = (gap.severity || "low").toLowerCase();
                    return (
                      <li
                        key={gap._id || `${gap.skill}-${idx}`}
                        className={`skill-gaps__item skill-gaps__item--${severity}`}
                      >
                        {gap.skill}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Interview;
