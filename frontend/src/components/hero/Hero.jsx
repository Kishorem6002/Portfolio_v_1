import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Side: Profile Image */}
        <motion.div
          className="hero-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="hero-image-group">
            <div className="hero-image-bg"></div>

            <div className="hero-image-card">
              <div className="hero-image-frame">
                <img
                  src="/images/profile2.png"
                  alt="Kishore"
                  className="hero-image"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Intro Text */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="hero-text-block">
            <p className="hero-greeting">Hello, I’m</p>

            <h1 className="hero-title">
              Kishore <span className="hero-title-light">M</span>
            </h1>

            <h2 className="hero-subtitle">Machine Learning Engineer</h2>

            <p className="hero-description">
              I build reliable, scalable, and modern digital solutions with a
              strong focus on <span className="hero-highlight">web development</span>{' '}
              and practical machine learning applications.
            </p>
          </div>

          <div className="hero-buttons">
            <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn hero-btn-primary"
            >
            View Resume
            </a>

            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-100}
              className="hero-btn hero-btn-secondary"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;