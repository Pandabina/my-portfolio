import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', 'home'], ['Projects', 'projects'], ['Skills', 'skills'], ['About', 'about'], ['Experience', 'experience']
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Binapani<span>Panda.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${open ? 'active' : ''}`}>
        {links.map(([label, href]) => (
          <a
            key={label}
            href={`#${href}`}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href="/Binapanipanda_SDE_Resume.pdf" download className="nav-btn">
          Resume ↓
        </a>
      </div>
    </nav>
  );
}

export default Navbar;