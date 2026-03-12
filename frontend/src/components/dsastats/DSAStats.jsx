import React from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiGithub } from 'react-icons/si';
import { fadeIn, staggerContainer } from '../../animations/motionVariants';
import { stats } from '../../data/stats';
import './DSAStats.css';

const DSAStats = () => {
  return (
    <section id="dsastats" className="dsastats">
      <div className="container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.h2 variants={fadeIn('up', 0.2)} className="section-title">
            Coding Stats
          </motion.h2>

          <div className="stats-grid">
            <motion.div variants={fadeIn('left', 0.3)} className="stat-card">
              <div className="stat-header">
                <SiLeetcode size={40} />
                <h3>LeetCode</h3>
              </div>
              <div className="stat-details">
                <div className="stat-item">
                  <h4>{stats.leetcode.totalSolved}</h4>
                  <p>Problems Solved</p>
                </div>
                <div className="difficulty-stats">
                  <div className="difficulty-item easy">
                    <span>Easy</span>
                    <strong>{stats.leetcode.easy}</strong>
                  </div>
                  <div className="difficulty-item medium">
                    <span>Medium</span>
                    <strong>{stats.leetcode.medium}</strong>
                  </div>
                  <div className="difficulty-item hard">
                    <span>Hard</span>
                    <strong>{stats.leetcode.hard}</strong>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeIn('right', 0.3)} className="stat-card">
              <div className="stat-header">
                <SiGithub size={40} />
                <h3>GitHub</h3>
              </div>
              <div className="stat-details">
                <div className="github-stats">
                  <div className="stat-item">
                    <h4>{stats.github.repositories}</h4>
                    <p>Repositories</p>
                  </div>
                  <div className="stat-item">
                    <h4>{stats.github.contributions}</h4>
                    <p>Contributions</p>
                  </div>
                  <div className="stat-item">
                    <h4>{stats.github.stars}</h4>
                    <p>Stars</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DSAStats;
