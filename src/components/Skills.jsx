import { useEffect, useRef, useState } from "react";

const SKILL_CATEGORIES = [
  {
    id: "frontend",
    shortLabel: "Frontend",
    title: "Frontend Development",
    subtitle: "Frontend Technologies",
    iconClass: "fa-solid fa-laptop-code",
    accentClass: "frontend-cat",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js (Vite)"],
  },
  {
    id: "backend",
    shortLabel: "Backend",
    title: "Backend Development",
    subtitle: "Backend Technologies",
    iconClass: "fa-solid fa-server",
    accentClass: "backend-cat",
    items: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "API Integration",
    ],
  },
  {
    id: "database",
    shortLabel: "Database",
    title: "Database Management",
    subtitle: "Database Technologies",
    iconClass: "fa-solid fa-database",
    accentClass: "database-cat",
    items: ["MySQL", "SQL"],
  },
  {
    id: "ai",
    shortLabel: "AI Integration",
    title: "Artificial Intelligence & AI Integration",
    subtitle: "AI Technologies",
    iconClass: "fa-solid fa-brain",
    accentClass: "ai-cat",
    items: [
      "AI-Powered Application Development",
      "Google Gemini API",
      "Generative AI Integration",
      "AI Chatbot Development",
      "AI Text Analysis",
      "AI-Powered Answer Evaluation",
      "Prompt Engineering",
      "AI Features Integration",
    ],
  },
  {
    id: "tools",
    shortLabel: "Tools",
    title: "Development Tools & Platforms",
    subtitle: "Workflow & Build Tools",
    iconClass: "fa-solid fa-toolbox",
    accentClass: "tools-cat",
    items: [
      "Git",
      "GitHub",
      "Git Bash",
      "Visual Studio Code",
      "Postman",
      "npm",
      "Vite",
    ],
  },
];

export default function Skills() {
  const trackRef = useRef(null);
  const dragStateRef = useRef({ isDragging: false, startX: 0, scrollLeft: 0 });
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [selectedCategory]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 390);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleMouseDown = (event) => {
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDragging: true,
      startX: event.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
    el.classList.add("is-dragging");
  };

  const handleMouseMove = (event) => {
    const el = trackRef.current;
    if (!el || !dragStateRef.current.isDragging) return;
    event.preventDefault();
    const x = event.pageX - el.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.4;
    el.scrollLeft = dragStateRef.current.scrollLeft - walk;
  };

  const stopDragging = () => {
    const el = trackRef.current;
    dragStateRef.current.isDragging = false;
    el?.classList.remove("is-dragging");
  };

  const handleSelectCategory = (id) => {
    setSelectedCategory(id);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="text-center mb-4" data-aos="fade-up">
          <p className="section-tag">Skills</p>
          <h2 className="section-title">Tools and Technologies</h2>
          <p className="skills-subtitle">
            Swipe, drag, or filter to explore my full-stack and AI engineering stack.
          </p>
        </div>

        <div className="skills-toolbar" data-aos="fade-up">
          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              className={`skills-filter-btn${selectedCategory === "all" ? " active" : ""}`}
              onClick={() => handleSelectCategory("all")}
            >
              All ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                type="button"
                role="tab"
                key={category.id}
                aria-selected={selectedCategory === category.id}
                className={`skills-filter-btn${
                  selectedCategory === category.id ? " active" : ""
                }`}
                onClick={() => handleSelectCategory(category.id)}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          {selectedCategory === "all" && (
            <div className="skills-scroll-controls">
              <button
                type="button"
                className="skills-arrow-btn"
                aria-label="Scroll skills left"
                disabled={!canScrollLeft}
                onClick={() => scrollByCard(-1)}
              >
                <i className="fa-solid fa-chevron-left" />
              </button>
              <button
                type="button"
                className="skills-arrow-btn"
                aria-label="Scroll skills right"
                disabled={!canScrollRight}
                onClick={() => scrollByCard(1)}
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={trackRef}
          className={`skills-carousel-track${
            selectedCategory !== "all" ? " single-focused" : ""
          }`}
          onScroll={updateScrollButtons}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {visibleCategories.map((category) => (
            <article
              className={`skill-category-card ${category.accentClass}`}
              key={category.id}
            >
              <div className="skill-category-top-bar" />
              <div className="skill-category-header">
                <div className="skill-badge-circle skill-cat-icon">
                  <i className={category.iconClass} />
                </div>
                <div className="skill-category-heading-group">
                  <h3 className="skill-badge-name">{category.title}</h3>
                  <span className="skill-badge-label">{category.subtitle}</span>
                </div>
                <span className="skill-count-badge">{category.items.length}</span>
              </div>

              <ul className="skill-pill-list">
                {category.items.map((item) => (
                  <li className="skill-tech-pill" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
