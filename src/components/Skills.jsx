import { useEffect, useRef, useState } from "react";
import SkillIcon from "./SkillIcon";

const SKILL_GROUPS = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database Management" },
  { id: "ai", label: "AI Integration" },
];

const SKILLS = [
  // 1. Frontend
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-html5",
    color: "#E34F26",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-css3-alt",
    color: "#1572B6",
  },
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-js",
    color: "#F7DF1E",
  },
  {
    id: "react",
    name: "React.js (Vite)",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-react",
    color: "#61DAFB",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-solid fa-n",
    color: "#FFFFFF",
  },
  {
    id: "vuejs",
    name: "Vue.js",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-vuejs",
    color: "#42B883",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-solid fa-wind",
    color: "#38BDF8",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "frontend",
    categoryLabel: "Frontend",
    iconClass: "fa-brands fa-bootstrap",
    color: "#7952B3",
  },
  // 2. Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-brands fa-node-js",
    color: "#5FA04E",
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-solid fa-server",
    color: "#E2E8F0",
  },
  {
    id: "rest-api",
    name: "RESTful API",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-solid fa-network-wired",
    color: "#38BDF8",
  },
  {
    id: "api-integration",
    name: "API Integration",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-solid fa-plug",
    color: "#34D399",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-solid fa-code",
    color: "#3178C6",
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-brands fa-java",
    color: "#F89820",
  },
  {
    id: "php",
    name: "PHP",
    category: "backend",
    categoryLabel: "Backend",
    iconClass: "fa-brands fa-php",
    color: "#777BB4",
  },
  // 3. Database Management
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    categoryLabel: "Database Management",
    iconClass: "fa-solid fa-database",
    color: "#00758F",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    categoryLabel: "Database Management",
    iconClass: "fa-solid fa-database",
    color: "#336791",
  },
  {
    id: "sql",
    name: "SQL",
    category: "database",
    categoryLabel: "Database Management",
    iconClass: "fa-solid fa-table",
    color: "#FB923C",
  },
  {
    id: "mamp",
    name: "MAMP",
    category: "database",
    categoryLabel: "Database Management",
    iconClass: "fa-solid fa-layer-group",
    color: "#FBBF24",
  },
  // 4. AI Integration
  {
    id: "gemini",
    name: "Gemini API",
    category: "ai",
    categoryLabel: "AI Integration",
    iconClass: "fa-solid fa-wand-magic-sparkles",
    color: "#4285F4",
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    category: "ai",
    categoryLabel: "AI Integration",
    iconClass: "fa-solid fa-brain",
    color: "#A855F7",
  },
  {
    id: "ai-chatbots",
    name: "AI Chatbots",
    category: "ai",
    categoryLabel: "AI Integration",
    iconClass: "fa-solid fa-robot",
    color: "#2DD4BF",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    category: "ai",
    categoryLabel: "AI Integration",
    iconClass: "fa-solid fa-terminal",
    color: "#818CF8",
  },
];

export default function Skills() {
  const trackRef = useRef(null);
  const dragStateRef = useRef({ isDragging: false, startX: 0, scrollLeft: 0 });
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const visibleSkills =
    selectedCategory === "all"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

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

  const scrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.75, 420);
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
    dragStateRef.current.isDragging = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  const handleSelectCategory = (id) => {
    setSelectedCategory(id);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="text-center mb-4" data-aos="fade-up">
          <p className="section-tag">Skills</p>
          <h2 className="section-title">Tools and Technologies</h2>
          <p className="skills-subtitle">
            Filter by discipline or scroll across my core full-stack &amp; AI technologies.
          </p>
        </div>

        <div className="skills-toolbar" data-aos="fade-up">
          <div className="skills-filter-bar" role="tablist" aria-label="Filter skills">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              className={`skills-filter-btn${selectedCategory === "all" ? " active" : ""}`}
              onClick={() => handleSelectCategory("all")}
            >
              All ({SKILLS.length})
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                type="button"
                role="tab"
                key={group.id}
                aria-selected={selectedCategory === group.id}
                className={`skills-filter-btn${
                  selectedCategory === group.id ? " active" : ""
                }`}
                onClick={() => handleSelectCategory(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="skills-scroll-controls">
            <button
              type="button"
              className="skills-arrow-btn"
              aria-label="Scroll skills left"
              disabled={!canScrollLeft}
              onClick={() => scrollByCards(-1)}
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <button
              type="button"
              className="skills-arrow-btn"
              aria-label="Scroll skills right"
              disabled={!canScrollRight}
              onClick={() => scrollByCards(1)}
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="skills-carousel-track"
          onScroll={updateScrollButtons}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {visibleSkills.map((skill) => (
            <article
              key={skill.name}
              className="skill-badge-card iconic-skill-card"
            >
              <div className="iconic-skill-circle">
                <SkillIcon
                  id={skill.id}
                  iconClass={skill.iconClass}
                  color={skill.color}
                />
              </div>
              <h3 className="skill-badge-name">{skill.name}</h3>
              <span className="skill-badge-label">{skill.categoryLabel}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
