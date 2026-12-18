import { useEffect, useRef } from "react";
import { projects } from "../data/projects";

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
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                      />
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
