function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        Dev<span>Portfolio.</span>
      </a>

      <p>
        Designed & Built with React.js
      </p>

      <p>
        © {new Date().getFullYear()} Binapani Panda.
        All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;