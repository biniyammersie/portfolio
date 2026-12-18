import { useEffect } from "react";

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resumeModalTitle"
      onClick={onClose}
    >
      <div
        className="resume-modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="resume-modal-toolbar no-print">
          <h4 id="resumeModalTitle" className="m-0">
            Curriculum Vitae — Biniyam Mersie
          </h4>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <i className="fa-solid fa-print me-1" /> Print / Save PDF
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <header className="resume-header">
            <div>
              <h2>Biniyam Mersie</h2>
              <p className="resume-role">AI-Powered Full-Stack Developer</p>
            </div>
            <div className="resume-contact-meta">
              <span>Ethiopia</span>
              <span>biniyammersie@gmail.com</span>
              <span>+251 973 109 161</span>
              <span>github.com/biniyammersie</span>
            </div>
          </header>

          <section className="resume-block">
            <h3>Summary</h3>
            <p>
              AI-Powered Full-Stack Developer and Software Engineering student at Wollo
              University (Cumulative GPA: 3.73, Semester GPA: 3.96). Experienced in
              building full-stack web applications with React.js, Next.js, Vue.js,
              Node.js, Express.js, MySQL, PostgreSQL, REST APIs, and Google Gemini AI
              integration.
            </p>
          </section>

          <section className="resume-block">
            <h3>Education</h3>
            <div className="resume-item">
              <div className="resume-item-head">
                <strong>Wollo University — College of Informatics</strong>
                <span>Second-Year Student</span>
              </div>
              <p>
                B.Sc. in Software Engineering · Cumulative GPA: 3.73 · Semester GPA: 3.96
                (Data Structures &amp; Algorithms A+, OOP A, Operating Systems A, Advanced
                Database Systems A)
              </p>
            </div>
            <div className="resume-item">
              <div className="resume-item-head">
                <strong>Evangadi Tech</strong>
                <span>Completed</span>
              </div>
              <p>AI-Powered Full-Stack Application Development Program</p>
            </div>
            <div className="resume-item">
              <div className="resume-item-head">
                <strong>Alpha University College</strong>
                <span>Second-Year Student</span>
              </div>
              <p>
                B.A. in Business Management · Cumulative GPA: 4.00 / 4.00 (Systems
                Analysis &amp; Design A, Fundamentals of Information System A,
                Managerial Economics A+)
              </p>
            </div>
          </section>

          <section className="resume-block">
            <h3>Technical Skills</h3>
            <p>
              <strong>Frontend:</strong> HTML5, CSS3, JavaScript (ES6+), React.js (Vite),
              Next.js, Vue.js, Tailwind CSS, Bootstrap
            </p>
            <p>
              <strong>Backend:</strong> Node.js, Express.js, TypeScript, Java, PHP,
              RESTful APIs, API Integration
            </p>
            <p>
              <strong>Database:</strong> MySQL, PostgreSQL, SQL, MAMP
            </p>
            <p>
              <strong>AI Integration:</strong> Google Gemini API, Generative AI, AI
              Chatbots, Prompt Engineering
            </p>
          </section>

          <section className="resume-block">
            <h3>Selected Projects</h3>
            <ul className="resume-projects-list">
              <li>
                <strong>MovieDB (Netflix Clone)</strong> —{" "}
                <span className="text-muted">moviedb-livid.vercel.app</span>
              </li>
              <li>
                <strong>ChatGPT Clone</strong> —{" "}
                <span className="text-muted">
                  chatgpt12-kfq6ir4wa-evangadi7.vercel.app
                </span>
              </li>
              <li>
                <strong>Evangadi AI-Forum</strong> —{" "}
                <span className="text-muted">forum.abdusebur.com</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
