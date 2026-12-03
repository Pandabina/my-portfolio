import { motion } from 'framer-motion';
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import '../styles/Home.css';

function Hero() {
  return (
    <section id="home" className="hero section-container">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="availability">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </span>

        <p className="hero-intro">Hello, I'm</p>

        <h1>
          Hey, I'm Binapani<span>.</span>
        </h1>

        <h2>
         Software Developer & DevOps Engineer
        </h2>

        <p className="hero-description">
          I build application interfaces, support technical operations, and
          work with modern DevOps tools including Azure, Docker, Kubernetes,
          Terraform, and CI/CD pipelines.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects <ArrowUpRight size={18} />
          </a>

          <a href="#experience" className="secondary-btn">
            More about me
          </a>
        </div>

        <div className="hero-socials">
          <a href="mailto:binapanipanda516@gmail.com" aria-label="Email" className="hero-email">
            <Mail />
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/binapani-panda-5a94b8261"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hero-social-link"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a href="tel:+916372708422" aria-label="Phone">
            <Phone />
            6372708422
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="image-glow"></div>
        <img src="/WhatsApp%20Image%202026-12-03%20at%207.46.19%20PM.jpeg" alt="Binapani Panda professional profile" />

        {/* <div className="floating-card">
          <span>✦</span>
          Building something meaningful
        </div> */}
      </motion.div>

    </section>
  );
}

export default Hero;