import { useState } from "react";

const EMAIL = "biniyammersie@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Could not copy email: ", err);
    }
  };

  const handleChange = (event) => {
    const { id, value } = event.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ state: "sending", text: "Sending message..." });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Inquiry",
          message: formData.message,
          _subject: formData.subject
            ? `Portfolio: ${formData.subject}`
            : `New Portfolio Message from ${formData.name}`,
          _captcha: "false",
          _template: "table",
        }),
      });

      const result = await response.json();
      if (!response.ok || result.success === "false") {
        throw new Error(result.message || "Failed to send message");
      }

      setStatus({
        state: "success",
        text: "Message sent to biniyammersie@gmail.com!",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus({ state: "idle", text: "" }), 5000);
    } catch {
      const mailtoSubject = encodeURIComponent(
        formData.subject || `Portfolio Inquiry from ${formData.name}`
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        state: "error",
        text: "Opening your email app to send the message...",
      });
      setTimeout(() => setStatus({ state: "idle", text: "" }), 5000);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <p className="section-tag contact-tag">Contact</p>
          <h2 className="section-title">Let’s build something memorable.</h2>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5" data-aos="fade-right">
            <div className="contact-detail-grid">
              <article
                className="contact-detail-card"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="contact-card-icon location-icon">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <div className="contact-card-info">
                  <h4>Address</h4>
                  <p>Ethiopia</p>
                </div>
              </article>

              <article
                className="contact-detail-card"
                data-aos="fade-up"
                data-aos-delay="150"
              >
                <a href="tel:+251973109161" className="contact-card-link-wrapper">
                  <div className="contact-card-icon phone-icon">
                    <i className="fa-solid fa-phone" />
                  </div>
                  <div className="contact-card-info">
                    <h4>Call Us</h4>
                    <p>0973109161</p>
                  </div>
                </a>
              </article>

              <article
                className="contact-detail-card email-card"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="contact-card-icon email-icon">
                  <i className="fa-solid fa-envelope" />
                </div>
                <div className="contact-card-info">
                  <h4>Email Us</h4>
                  <div className="email-wrapper">
                    <p id="contactEmail" className="m-0">
                      {EMAIL}
                    </p>
                    <button
                      type="button"
                      className="copy-email-btn"
                      id="copyEmailBtn"
                      aria-label="Copy email address"
                      title="Copy to clipboard"
                      onClick={handleCopyEmail}
                    >
                      <i
                        className={
                          copied
                            ? "fa-solid fa-check text-success"
                            : "fa-regular fa-copy"
                        }
                      />
                      <span className="tooltip-text">
                        {copied ? "Copied!" : "Copy"}
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              <article
                className="contact-detail-card"
                data-aos="fade-up"
                data-aos-delay="255"
              >
                <a
                  href="https://t.me/BRIONBI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card-link-wrapper"
                >
                  <div className="contact-card-icon telegram-icon">
                    <i className="fa-brands fa-telegram" />
                  </div>
                  <div className="contact-card-info">
                    <h4>Telegram</h4>
                    <p>@BRIONBI</p>
                  </div>
                </a>
              </article>
            </div>
          </div>

          <div className="col-lg-7" data-aos="fade-left">
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Project Inquiry"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      rows="6"
                      placeholder="Tell me about your idea..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12 d-flex flex-wrap align-items-center gap-3">
                    <button
                      type="submit"
                      className="btn btn-primary btn-contact-submit"
                      disabled={status.state === "sending"}
                    >
                      {status.state === "sending" ? "Sending..." : "Send Message"}
                    </button>
                    {status.text && (
                      <span
                        className={`small ${
                          status.state === "error" ? "text-warning" : "text-info"
                        }`}
                        role="status"
                      >
                        {status.text}
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
