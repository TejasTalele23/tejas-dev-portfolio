import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Send } from "lucide-react";
import "./Contact.css";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.55.23 2.7.11 2.98.73.78 1.16 1.78 1.16 3 0 4.28-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.5H5.1V9h2.96v9.5ZM6.58 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.06 10.8h-2.96v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.42V9h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.54 1.98 3.54 4.56v5.18Z" />
    </svg>
  );
}

function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "EMAIL",
      value: "tejastalele23@gmail.com",
      link: "mailto:tejastalele23@gmail.com",
    },
    {
      icon: LinkedinIcon,
      label: "LINKEDIN",
      value: "linkedin.com/in/tejastalele",
      link: "https://www.linkedin.com/in/tejastalele",
    },
    {
      icon: GithubIcon,
      label: "GITHUB",
      value: "github.com/TejasTalele23",
      link: "https://github.com/TejasTalele23",
    },
    {
      icon: MapPin,
      label: "LOCATION",
      value: "India",
      link: null,
    },
  ];

  return (
    <section id="contact" className="contact-section container">
      <motion.div
        className="contact-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let's Build Something <span>Together.</span>
        </h2>

        <p>
          I'm open to software engineering opportunities, collaborations and
          interesting development projects. Feel free to reach out.
        </p>
      </motion.div>

      <div className="contact-layout">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>Let's connect.</h3>

          <p>Have an opportunity or an idea? I'd be happy to hear from you.</p>

          <div className="contact-list">
            {contacts.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <div className="contact-icon">
                    <Icon size={20} />
                  </div>

                  <div>
                    <span>{item.label}</span>
                    <p>{item.value}</p>
                  </div>

                  {item.link && (
                    <ArrowUpRight className="contact-arrow" size={18} />
                  )}
                </>
              );

              return item.link ? (
                <a
                  href={item.link}
                  key={item.label}
                  className="contact-item"
                  target={
                    item.link.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : (
                <div className="contact-item" key={item.label}>
                  {content}
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="contact-form-card"
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-form-header">
            <span className="form-terminal-dot"></span>
            <span>NEW_MESSAGE.sh</span>
          </div>

          <form
            className="contact-form"
            action="mailto:tejastalele23@gmail.com"
            method="post"
            encType="text/plain"
          >
            <label htmlFor="contact-name">YOUR NAME</label>
            <input
              id="contact-name"
              type="text"
              name="Name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">YOUR EMAIL</label>
            <input
              id="contact-email"
              type="email"
              name="Email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-message">MESSAGE</label>
            <textarea
              id="contact-message"
              name="Message"
              placeholder="Tell me about your opportunity..."
              rows="5"
              required
            />

            <button type="submit" className="contact-submit">
              <Send size={16} />
              Send Message
              <ArrowUpRight size={17} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
