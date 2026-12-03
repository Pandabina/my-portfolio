import { Mail, Phone, Send } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

function Contact() {
  return (
    <section id="contact" className="section-container">
      <div className="contact-box">
        <span className="section-label">LET'S CONNECT</span>

        <h2>
          Have a project in <span className="gradient-text">mind?</span>
        </h2>

        <p>
          I'm always open to discussing new opportunities,
          interesting projects and collaborations.
        </p>

        <a
          href="mailto:binapanipanda516@gmail.com"
          className="primary-btn"
        >
          Get In Touch <Send size={18} />
        </a>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/binapani-panda-5a94b8261"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a href="tel:+916372708422" aria-label="Phone">
            <Phone />
            6372708422
          </a>

          <a href="mailto:binapanipanda516@gmail.com" aria-label="Email">
            <Mail />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;