import { useTypewriter } from "../hooks/useTypewriter";

const SIDEBAR_WORDS = ["Full-Stack Developer", "Software Engineering Student"];

const NAV_ITEMS = [
  { id: "home", label: "Home", iconClass: "fa-solid fa-house icon-home" },
  { id: "about", label: "About", iconClass: "fa-solid fa-user icon-about" },
  { id: "skills", label: "Skills", iconClass: "fa-solid fa-code icon-skills" },
  { id: "projects", label: "Portfolio", iconClass: "fa-solid fa-briefcase icon-portfolio" },
  { id: "contact", label: "Contact", iconClass: "fa-solid fa-envelope icon-contact" },
];

export default function Sidebar({
  activeSection,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onOpenMobile,
  onCloseMobile,
  isLightMode,
  onToggleTheme,
}) {
  const sidebarTyping = useTypewriter(SIDEBAR_WORDS, {
    typeSpeed: 80,
    deleteSpeed: 50,
    pauseMs: 1500,
  });

  return (
    <>
      <div className="mobile-header d-lg-none">
        <span className="navbar-brand">Biniyam</span>
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="control-btn-mobile"
            id="themeToggleBtnMobile"
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
          >
            <i className={isLightMode ? "fa-solid fa-sun" : "fa-solid fa-moon"} />
          </button>
          <button
            type="button"
            className="sidebar-toggle"
            id="sidebarToggle"
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
            onClick={onOpenMobile}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <header
        className={`site-sidebar${isMobileOpen ? " active" : ""}`}
        id="siteSidebar"
      >
        <div className="sidebar-controls d-none d-lg-flex justify-content-between align-items-center px-3 pt-3">
          <button
            type="button"
            className="control-btn"
            id="themeToggleBtn"
            aria-label="Toggle color theme"
            title={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
            onClick={onToggleTheme}
          >
            <i className={isLightMode ? "fa-solid fa-sun" : "fa-solid fa-moon"} />
          </button>
          <button
            type="button"
            className="control-btn"
            id="sidebarCollapseBtn"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleCollapse}
          >
            <i className="fa-solid fa-chevron-left" />
          </button>
        </div>

        <div className="sidebar-brand d-lg-none justify-content-end">
          <button
            type="button"
            className="sidebar-close-btn"
            id="sidebarClose"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="sidebar-avatar-wrapper">
            <img
              src="/images/bini.jpg"
              alt="Biniyam Mersie portrait"
              className="sidebar-avatar"
            />
          </div>
          <h4 className="sidebar-name">Biniyam Mersie</h4>
          <p className="sidebar-desc">
            <span className="sidebar-typing">{sidebarTyping}</span>
          </p>
        </div>

        <nav className="sidebar-nav pb-2">
          <ul className="nav flex-column">
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  className={`nav-link${activeSection === item.id ? " active" : ""}`}
                  href={`#${item.id}`}
                  data-tooltip={item.label}
                  onClick={onCloseMobile}
                >
                  <i className={item.iconClass} />
                  <span className="link-text">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer pt-3">
          <div className="sidebar-socials-horizontal">
            <a
              href="https://github.com/biniyammersie"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon github"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github" />
            </a>
            <a
              href="https://www.linkedin.com/in/biniyam-mersie-204773400/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon linkedin"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a
              href="https://t.me/BRIONBI"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon telegram"
              aria-label="Telegram"
            >
              <i className="fa-brands fa-telegram" />
            </a>
            <a
              href="mailto:biniyammersie@gmail.com"
              className="social-icon email"
              aria-label="Email"
            >
              <i className="fa-solid fa-envelope" />
            </a>
          </div>
        </div>
      </header>

      <div
        className={`sidebar-overlay${isMobileOpen ? " active" : ""}`}
        id="sidebarOverlay"
        onClick={onCloseMobile}
      />
    </>
  );
}
