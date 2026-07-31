import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav id="nav">
      <Link to="/" className="nav-logo">Aditi Maktedar</Link>
      
      <div className="nav-right">
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink to="/skills" className={({ isActive }) => (isActive ? 'active' : '')}>
              Skills
            </NavLink>
          </li>
          <li>
            <NavLink to="/experience" className={({ isActive }) => (isActive ? 'active' : '')}>
              Experience
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contact
            </NavLink>
          </li>
        </ul>

        <button 
          className="theme-toggle-btn" 
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Switch to Light Mode" : "Switch to Night Mode"}
          aria-label="Toggle Night Mode"
        >
          {darkMode ? (
            <>
              <Sun size={15} /> 
            </>
          ) : (
            <>
              <Moon size={15} /> 
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
