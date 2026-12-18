const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Frontend Technologies",
    iconClass: "fa-solid fa-laptop-code",
    accentClass: "frontend-cat",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js (Vite)"],
    delay: "0",
  },
  {
    id: "backend",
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
    delay: "100",
  },
  {
    id: "database",
    title: "Database Management",
    subtitle: "Database Technologies",
    iconClass: "fa-solid fa-database",
    accentClass: "database-cat",
    items: ["MySQL", "SQL"],
    delay: "200",
  },
  {
    id: "ai",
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
    delay: "300",
  },
  {
    id: "tools",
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
    delay: "400",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <p className="section-tag">Skills</p>
          <h2 className="section-title">Tools and Technologies</h2>
        </div>

        <div className="row g-4 justify-content-center">
          {SKILL_CATEGORIES.map((category) => (
            <div
              className="col-md-6 col-lg-4"
              data-aos="zoom-in"
              data-aos-delay={category.delay}
              key={category.id}
            >
              <article className={`skill-category-card ${category.accentClass}`}>
                <div className="skill-category-header">
                  <div className="skill-badge-circle skill-cat-icon">
                    <i className={category.iconClass} />
                  </div>
                  <div>
                    <h3 className="skill-badge-name">{category.title}</h3>
                    <span className="skill-badge-label">{category.subtitle}</span>
                  </div>
                </div>

                <ul className="skill-pill-list">
                  {category.items.map((item) => (
                    <li className="skill-tech-pill" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
