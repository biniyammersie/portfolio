const SKILLS = [
  {
    name: "HTML5",
    label: "Markup Language",
    cardClass: "html5",
    iconClass: "fa-brands fa-html5",
    delay: undefined,
  },
  {
    name: "CSS3",
    label: "Stylesheets",
    cardClass: "css3",
    iconClass: "fa-brands fa-css3-alt",
    delay: "100",
  },
  {
    name: "Bootstrap 5",
    label: "CSS Framework",
    cardClass: "bootstrap",
    iconClass: "fa-brands fa-bootstrap",
    delay: "300",
  },
  {
    name: "Java",
    label: "Programming",
    cardClass: "java",
    iconClass: "fa-brands fa-java",
    delay: "400",
  },
  {
    name: "C++",
    label: "Programming",
    cardClass: "cpp",
    iconClass: "fa-solid fa-code",
    delay: "500",
  },
  {
    name: "VS Code",
    label: "Code Editor",
    cardClass: "vscode",
    iconClass: "fa-brands fa-microsoft",
    delay: "600",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <p className="section-tag">Skills</p>
          <h2 className="section-title">Tool and Technology</h2>
        </div>
        <div className="row g-4 justify-content-center">
          {SKILLS.map((skill) => (
            <div
              className="col-6 col-md-4 col-lg-4"
              data-aos="zoom-in"
              data-aos-delay={skill.delay}
              key={skill.name}
            >
              <div className={`skill-badge-card ${skill.cardClass}`}>
                <div className="skill-badge-circle">
                  <i className={skill.iconClass} />
                </div>
                <h3 className="skill-badge-name">{skill.name}</h3>
                <span className="skill-badge-label">{skill.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
