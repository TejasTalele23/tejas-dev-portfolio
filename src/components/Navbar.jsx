
import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Journey", id: "journey" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll position and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section && section.getBoundingClientRect().top <= 150) {
          current = link.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu after navigation
  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">

        {/* Brand */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={() => handleNavigation("home")}
        >
          <span className="logo-bracket">[</span>
          TEJAS<span className="logo-dot">.</span>DEV
          <span className="logo-bracket">]</span>
        </a>

        {/* Desktop navigation */}
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                activeSection === link.id ? "nav-link active" : "nav-link"
              }
              onClick={() => handleNavigation(link.id)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="navbar-right">
          <div className="availability">
            <span className="status-dot"></span>
            <span>OPEN TO WORK</span>
          </div>

          <a href="#contact" className="nav-terminal">
            <Terminal size={16} />
            <span>Let's Talk</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
