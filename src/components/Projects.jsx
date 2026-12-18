import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";

const LOOPED_PROJECTS = [
  ...projects.map((p) => ({ ...p, loopKey: `${p.id}-a` })),
  ...projects.map((p) => ({ ...p, loopKey: `${p.id}-b` })),
];

export default function Projects() {
  const swiperContainerRef = useRef(null);
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      loopAdditionalSlides: 2,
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
      navigation: {
        nextEl: ".projects-next-btn",
        prevEl: ".projects-prev-btn",
      },
      on: {
        slideChange(swiper) {
          setActiveIndex(swiper.realIndex % projects.length);
        },
      },
    });

    swiperRef.current = swiperInstance;

    return () => {
      swiperRef.current = null;
      swiperInstance.destroy(true, true);
    };
  }, []);

  const handleDotClick = (index) => {
    swiperRef.current?.slideToLoop(index);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <p className="section-tag">Featured Projects</p>
          <h2 className="section-title">Selected work with polished detail.</h2>
        </div>

        <div className="swiper projects-swiper" data-aos="fade-up" ref={swiperContainerRef}>
          <div className="swiper-wrapper">
            {LOOPED_PROJECTS.map((project) => (
              <div className="swiper-slide" key={project.loopKey}>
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
                    <div className="project-actions d-flex flex-wrap gap-2">
                      <a
                        href={project.url}
                        className="btn btn-outline-light"
                        aria-label={project.ariaLabel}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square me-1" /> Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="btn btn-outline-light"
                        aria-label={`View GitHub repository for ${project.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fa-brands fa-github me-1" /> GitHub Repo
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal">
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.id}
                aria-label={`Go to ${project.title}`}
                className={`swiper-pagination-bullet${
                  activeIndex === index ? " swiper-pagination-bullet-active" : ""
                }`}
                onClick={() => handleDotClick(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="swiper-button-prev projects-prev-btn"
            aria-label="Previous project"
          />
          <button
            type="button"
            className="swiper-button-next projects-next-btn"
            aria-label="Next project"
          />
        </div>
      </div>
    </section>
  );
}
