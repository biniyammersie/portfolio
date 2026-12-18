export default function Footer() {
  const handleBackToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-3 col-sm-6">
            <a className="footer-brand" href="#home">
              Biniyam
            </a>
            <p className="footer-desc">
              I create polished digital experiences with clear design and strong
              storytelling. My focus is on building websites that look professional and
              engage real people.
            </p>
            <div className="footer-social-links">
              <a
                href="https://github.com/biniyammersie"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="github"
              >
                <i className="fa-brands fa-github" />
              </a>
              <a
                href="https://www.instagram.com/benja_roba/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="instagram"
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="https://www.linkedin.com/in/biniyam-mersie-204773400/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin"
              >
                <i className="fa-brands fa-linkedin" />
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6">
            <h4 className="footer-heading">Useful Links</h4>
            <ul className="footer-list">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About us</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-sm-6">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-list">
              <li>Full-Stack Development</li>
              <li>AI Integration &amp; Chatbots</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          <div className="col-lg-3 col-sm-6">
            <h4 className="footer-heading">Contact Us</h4>
            <p className="footer-contact-line footer-address-animated">
              <i className="fa-solid fa-location-dot location-animated-icon" /> Ethiopia
            </p>
            <p className="footer-contact-line">
              Available for Full-Time &amp; Freelance
            </p>
            <p className="footer-contact-line">Remote &amp; On-site</p>
            <p className="footer-contact-strong">
              <strong>Phone:</strong> 0973109161
            </p>
            <p className="footer-contact-strong">
              <strong>Email:</strong> biniyammersie@gmail.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Biniyam Mersie. All rights reserved.</p>
          <a
            href="#home"
            className="back-to-top"
            aria-label="Back to top"
            onClick={handleBackToTop}
          >
            <i className="fa-solid fa-arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
