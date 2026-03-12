import React, { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { BsSun, BsMoon } from 'react-icons/bs';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Navbar component for the portfolio website.
 *
 * The navbar has a logo on the left, a set of links on the desktop, and a toggle button on the mobile.
 * When the toggle button is clicked, the mobile menu overlay is opened or closed.
 *
 * The navbar is fixed at the top of the page and has a transparent background when the user is at the top of the page.
 * When the user scrolls down, the navbar background becomes white with a shadow.
 *
 * Smooth scrolling with ease-in-out animation is enabled on all section links.
 *
 * @returns {JSX.Element} The navbar component.
 */
/*******  0c7fc9e4-f2cb-4f11-894d-a135b3724e28  *******/const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollToSection = useSmoothScroll(600, -80);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = [
        'home',
        'about',
        'projects',
        'certificates',
        'tech-journey',
        'coding-profiles',
        'contact',
      ];

      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (!element) return false;

        const rect = element.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom > 150;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Projects', target: 'projects' },
    { label: 'Certificates', target: 'certificates' },
    { label: 'Tech Journey', target: 'tech-journey' },
    { label: 'Coding Profiles', target: 'coding-profiles' },
    { label: 'Contact', target: 'contact' },
  ];

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={closeMenu}>
          Kishore
        </div>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.target} className="navbar-item">
              <a
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.target);
                }}
                className={`navbar-link ${activeSection === link.target ? 'active-nav-link' : ''
                  }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          type="button"
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <BsMoon size={20} /> : <BsSun size={20} />}
        </button>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          type="button"
        >
          {isOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'mobile-menu-open' : ''}`}>
        <ul className="mobile-menu-links">
          {navLinks.map((link) => (
            <li key={link.target} className="mobile-menu-item">
              <a
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.target);
                  closeMenu();
                }}
                className={`mobile-menu-link ${activeSection === link.target ? 'active-mobile-link' : ''
                  }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;