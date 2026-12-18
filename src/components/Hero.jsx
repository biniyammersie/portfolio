import { useTypewriter } from "../hooks/useTypewriter";

const HERO_WORDS = [
  "AI-Powered Full-Stack Developer",
  "Software Engineering Student",
  "AI & Web Engineer",
];

export default function Hero({ onOpenResume }) {
  const typingText = useTypewriter(HERO_WORDS, {
    typeSpeed: 90,
    deleteSpeed: 60,
    pauseMs: 900,
  });

  const handleRipple = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.8;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>Biniyam Mersie</h1>
            <div className="typing-wrap">
              <span className="typing-text" aria-live="polite">
                {typingText}
              </span>
            </div>
            <p className="hero-description">
              Building AI-powered full-stack web applications that turn complex problems into fast, intuitive experiences.
            </p>
            <div className="hero-cta-row d-flex flex-wrap align-items-center gap-3">
              <a
                href="#projects"
                className="btn btn-primary btn-hero"
                onClick={handleRipple}
              >
                <span>View My Projects</span>
                <i className="fa-solid fa-arrow-right ms-2" />
              </a>
              <button
                type="button"
                className="btn btn-outline-light btn-hero-secondary"
                onClick={(event) => {
                  handleRipple(event);
                  onOpenResume?.();
                }}
              >
                <i className="fa-regular fa-file-lines me-2" />
                <span>View Resume</span>
              </button>
            </div>
            <div className="social-stack" aria-label="Social profiles">
              <a
                href="https://github.com/biniyammersie"
                target="_blank"
                rel="noopener noreferrer"
                className="social-badge github"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/biniyam-mersie-204773400/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-badge linkedin"
              >
                <i className="fa-brands fa-linkedin" /> LinkedIn
              </a>
              <a
                href="https://www.instagram.com/benja_roba/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-badge instagram"
              >
                <i className="fa-brands fa-instagram" /> Instagram
              </a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="hero-visual">
              <div className="profile-ring" />
              <div className="profile-ring small" />
              <div className="profile-card">
                <div className="floating-badge badge-design">
                  <i className="fa-solid fa-palette" />
                  <span>Design</span>
                </div>
                <div className="floating-badge badge-code">
                  <i className="fa-solid fa-code" />
                  <span>Code</span>
                </div>
                <div className="floating-badge badge-ideas">
                  <i className="fa-solid fa-lightbulb" />
                  <span>Ideas</span>
                </div>
                <img
                  src="/images/bini.jpg"
                  alt="Biniyam Mersie portrait"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
