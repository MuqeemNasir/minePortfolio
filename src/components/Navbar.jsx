import { useState } from "react";
import { myData } from "../data";
import { useTheme } from "../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const { theme, toggleTheme } = useTheme()

  const closeNav = () => setIsNavOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light shadow-sm fixed-top" style={{backgroundColor: `var(--navbar-bg)`, backdropFilter: `blur(10px)`}}>
      <div className="container">
        <a href="#home" className="navbar-brand fw-bold fs-4">
          {myData.name}
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <span className="navbar-toggler-icon" style={{filter: theme === "dark" ? "invert(1)" : "none"}}></span>
        </button>
        <div className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-3 text-uppercase small fw-bold">
                <li className="nav-item">
                    <a href="#home" className="nav-link" onClick={closeNav}>Home</a>
                </li>
                <li className="nav-item">
                    <a href="#projects" className="nav-link" onClick={closeNav}>Projects</a>
                </li>
                <li className="nav-item">
                    <a href="#skills" className="nav-link" onClick={closeNav}>Skills</a>
                </li>
                <li className="nav-item">
                    <a href="#contact" className="nav-link" onClick={closeNav}>Contact</a>
                </li>
                <li className="nav-item">
                  <button onClick={toggleTheme} className="btn btn-link nav-link p-0 fs-5">
                    {theme === 'light' ? <FaMoon /> : <FaSun color="yellow" /> }
                  </button>
                </li>
            </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
