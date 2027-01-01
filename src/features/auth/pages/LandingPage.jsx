import React from "react";
import { Link } from "react-router";
import "../../../styles/home.scss";

const navLinks = ["How it works", "Templates", "Pricing", "Reviews"];

const features = [
  {
    step: "1",
    title: "Paste your history",
    body: "Drop in a messy draft, a LinkedIn export, or even a paragraph. We structure it into clean sections.",
  },
  {
    step: "2",
    title: "AI rewrites for impact",
    body: "Every bullet is reframed with outcomes and metrics, matched to the job description you paste in.",
  },
  {
    step: "3",
    title: "Export anywhere",
    body: "Download a polished PDF, share a live link, or push straight to your ATS-friendly profile.",
  },
];

const LandingPage = () => {
  return (
    <div className="home">
      {/* ============ NAV ============ */}
      <header className="nav">
        <div className="nav__inner">
          <div className="nav__brand">
            <span className="nav__logo">R</span>
            <span className="nav__name">ResumeForge</span>
          </div>
          <nav className="nav__links">
            {navLinks.map((label) => (
              <a key={label} href="#">
                {label}
              </a>
            ))}
          </nav>
          <div className="nav__actions">
            <Link to="/login" className="nav__signin">
              Sign in
            </Link>
            <Link to="/register" className="btn btn--ink">
              Start free
            </Link>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              AI Resume Builder
            </span>
            <h1 className="hero__title">
              A resume that gets you the interview, not the recycle bin.
            </h1>
            <p className="hero__subtitle">
              Paste your work history and let ResumeForge rewrite it into clear,
              recruiter-ready language — tailored to the role in under two
              minutes.
            </p>
            <div className="hero__cta">
              <Link to="/register" className="btn btn--coral">
                Build my resume
              </Link>
              <a href="#" className="link-plain">
                See a sample &rarr;
              </a>
            </div>
            <div className="hero__stats">
              <div className="stat">
                <span className="stat__value">120k+</span>
                resumes built
              </div>
              <span className="stat__divider" />
              <div className="stat">
                <span className="stat__value">4.9/5</span>
                average rating
              </div>
              <span className="stat__divider" />
              <div className="stat">
                <span className="stat__value">2 min</span>
                to first draft
              </div>
            </div>
          </div>

          <div className="hero__preview">
            <div className="resume-card">
              <div className="resume-card__tilt" />
              <div className="resume-card__body">
                <div className="resume-card__top">
                  <span className="resume-card__label">Preview</span>
                  <span className="badge">AI optimized</span>
                </div>
                <h3 className="resume-card__name">Maya Okafor</h3>
                <p className="resume-card__role">
                  Senior Product Designer · Lisbon
                </p>
                <div className="experience">
                  <div className="experience__head">
                    <h4>Northwind Studio</h4>
                    <span>2022 — Present</span>
                  </div>
                  <p className="experience__role">Lead Product Designer</p>
                  <ul>
                    <li>
                      Redesigned onboarding, lifting activation by 34% across
                      1.2M users.
                    </li>
                    <li>
                      Led a 5-person design system effort that cut shipping time
                      in half.
                    </li>
                  </ul>
                </div>
                <div className="experience">
                  <div className="experience__head">
                    <h4>Copperline</h4>
                    <span>2019 — 2022</span>
                  </div>
                  <p className="experience__role">Product Designer</p>
                  <ul>
                    <li>
                      Shipped a mobile app rated 4.8 stars with 500k downloads.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="features">
        <div className="features__grid">
          {features.map((f) => (
            <div key={f.step} className="feature-card">
              <div className="feature-card__step">{f.step}</div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__body">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="cta">
        <div className="cta__panel">
          <h2 className="cta__title">Your next role is one resume away.</h2>
          <p className="cta__subtitle">
            No credit card. No templates to fuss over. Just a resume that reads
            like you wrote it — only sharper.
          </p>
          <Link to="/register" className="btn btn--coral">
            Start building free
          </Link>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="footer__inner">
          <span className="footer__brand">ResumeForge</span>
          <div className="footer__links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
          <span className="footer__copy">&copy; 2026 ResumeForge</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
