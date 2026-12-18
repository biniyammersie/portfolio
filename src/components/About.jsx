import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    cardClass: "dev-card",
    iconClass: "fa-solid fa-code",
    title: "Developer",
    text: "Clean code. Scalable solutions.",
  },
  {
    cardClass: "solver-card",
    iconClass: "fa-solid fa-lightbulb",
    title: "Problem Solver",
    text: "Turning ideas into real-world solutions.",
  },
  {
    cardClass: "learner-card",
    iconClass: "fa-solid fa-rocket",
    title: "Fast Learner",
    text: "Always learning. Always improving.",
  },
  {
    cardClass: "team-card",
    iconClass: "fa-solid fa-users",
    title: "Team Player",
    text: "Collaborative. Reliable. Driven.",
  },
];

const STATS = [
  { target: 6, label: "Projects", delay: "100" },
  { target: 10, label: "Technologies", delay: "200" },
  { target: 4, label: "Learning Journey", delay: "300" },
];

function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const duration = 1400;
        const startTime = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setCount(Math.floor(progress * target));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setCount(target);
          }
        };

        requestAnimationFrame(tick);
        observer.unobserve(el);
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="counter">
      {count}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-12" data-aos="fade-left">
            <p className="section-tag">About Me</p>
            <h2 className="section-title">Crafting thoughtful digital experiences.</h2>

            <div className="about-content-flex">
              <div className="about-main-text">
                <p className="about-text">
                  I chose software engineering because it is the perfect intersection of
                  creative problem-solving and tangible creation. There is an incredibly
                  rewarding feeling in taking an abstract idea, breaking it down into
                  logical puzzles, and writing clean code that transforms it into
                  functional, user-centric web experiences.
                </p>
                <p className="about-text">
                  I am passionate about Front-End Development, Artificial Intelligence,
                  Web Development, Problem Solving, and Learning Modern Technologies.
                </p>
              </div>

              <div className="about-side-cards">
                <div className="about-pill">
                  <h3>Career Goal</h3>
                  <p>
                    Become a professional Full-Stack Developer, Software Engineer, and AI
                    Engineer.
                  </p>
                </div>
                <div className="about-pill">
                  <h3>Strengths</h3>
                  <p>
                    Fast learner, self-motivated, detail-oriented, and enjoy building
                    real-world projects.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-features row gy-3 gx-3 mt-4" data-aos="fade-up">
              {FEATURES.map((feature) => (
                <div className="col-sm-6 col-xl-3" key={feature.title}>
                  <div className={`about-feature-card ${feature.cardClass}`}>
                    <div className="feature-icon">
                      <i className={feature.iconClass} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="width row g-4 mt-3 justify-content-center">
              <div className="col-md-5" data-aos="fade-right" data-aos-delay="100">
                <div className="edu-card text-center">
                  <div className="edu-icon-wrap mb-2">
                    <img
                      src="/images/wollo-logo.png"
                      alt="Wollo University logo"
                      className="edu-logo-img"
                      loading="lazy"
                    />
                  </div>
                  <h3>Wollo University</h3>
                  <p>Software Engineering</p>
                  <span>Second-Year Student</span>
                </div>
              </div>
              <div className="col-md-5" data-aos="fade-left" data-aos-delay="200">
                <div className="edu-card text-center">
                  <div className="edu-icon-wrap mb-2">
                    <img
                      src="/images/alpha-logo.jpg"
                      alt="Alpha University College logo"
                      className="edu-logo-img"
                      loading="lazy"
                    />
                  </div>
                  <h3>Alpha College</h3>
                  <p>Business Management</p>
                  <span>Second-Year Student</span>
                </div>
              </div>
            </div>

            <div className="stats-row mt-5">
              {STATS.map((stat) => (
                <div
                  className="stat-card"
                  data-aos="zoom-in"
                  data-aos-delay={stat.delay}
                  key={stat.label}
                >
                  <div className="stat-num-container">
                    <AnimatedCounter target={stat.target} />
                    <span className="stat-plus">+</span>
                  </div>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
