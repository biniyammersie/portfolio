import { useEffect, useRef } from "react";
import { projects } from "../data/projects";

function ProjectPreview({ type }) {
  if (type === "moviedb") {
    return (
      <div className="project-live-preview moviedb-preview">
        <div className="preview-topbar">
          <span className="preview-brand-red">NETFLIX</span>
          <div className="preview-nav-dots">
            <span>Home</span>
            <span>Movies</span>
            <span>Trending</span>
          </div>
        </div>
        <div className="preview-hero-banner">
          <span className="preview-pill">Featured Release</span>
          <h4>Trending Cinema</h4>
          <p>Stream trailers &amp; discover top-rated films</p>
        </div>
        <div className="preview-poster-row">
          <div className="poster-tile poster-1" />
          <div className="poster-tile poster-2" />
          <div className="poster-tile poster-3" />
          <div className="poster-tile poster-4" />
        </div>
      </div>
    );
  }

  if (type === "chatgpt") {
    return (
      <div className="project-live-preview chatgpt-preview">
        <div className="chat-sidebar-mini">
          <div className="chat-new-btn">+ New chat</div>
          <div className="chat-history-line" />
          <div className="chat-history-line short" />
        </div>
        <div className="chat-main-mini">
          <div className="chat-bubble user">How can I structure a React app?</div>
          <div className="chat-bubble assistant">
            Organize components by feature, keep state local where possible, and extract
            reusable hooks.
          </div>
          <div className="chat-input-bar">Message ChatGPT...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-live-preview forum-preview">
      <div className="forum-topbar">
        <span className="forum-brand">EVANGADI AI-FORUM</span>
        <span className="forum-cta-pill">Ask Question</span>
      </div>
      <div className="forum-thread-list">
        <div className="forum-thread-item">
          <span className="thread-avatar">B</span>
          <div>
            <h5>How to connect Express API with MySQL pool?</h5>
            <span>12 answers · AI Summary available</span>
          </div>
        </div>
        <div className="forum-thread-item">
          <span className="thread-avatar">E</span>
          <div>
            <h5>React Router protected routes best practices</h5>
            <span>8 answers · Active discussion</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const swiperContainerRef = useRef(null);

  useEffect(() => {
    if (typeof window.Swiper === "undefined" || !swiperContainerRef.current) {
      return undefined;
    }

    const swiperInstance = new window.Swiper(swiperContainerRef.current, {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      coverflowEffect: {
        rotate: 15,
        stretch: 0,
        depth: 100,
        modifier: 1.5,
        slideShadows: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    return () => {
      swiperInstance.destroy(true, true);
    };
  }, []);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <p className="section-tag">Featured Projects</p>
          <h2 className="section-title">Selected work with polished detail.</h2>
        </div>

        <div className="swiper projects-swiper" data-aos="fade-up" ref={swiperContainerRef}>
          <div className="swiper-wrapper">
            {projects.map((project) => (
              <div className="swiper-slide" key={project.id}>
                <article className="project-card featured-project">
                  <div className={`project-image browser-mockup ${project.themeClass}`}>
                    <div className="browser-header">
                      <div className="browser-dots">
                        <span className="browser-dot red" />
                        <span className="browser-dot yellow" />
                        <span className="browser-dot green" />
                      </div>
                      <div className="browser-address">{project.address}</div>
                    </div>
                    <div className="browser-body">
                      <ProjectPreview type={project.previewType} />
                    </div>
                  </div>

                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span className={tag.className} key={tag.label}>
                          {tag.label}
                        </span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <a
                        href={project.url}
                        className="btn btn-outline-light"
                        aria-label={project.ariaLabel}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div className="swiper-pagination" />
          <div className="swiper-button-prev" />
          <div className="swiper-button-next" />
        </div>
      </div>
    </section>
  );
}
