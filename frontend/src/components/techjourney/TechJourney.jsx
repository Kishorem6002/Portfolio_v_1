import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCode, FaRocket, FaMedal } from 'react-icons/fa';
import './TechJourney.css';

const journeyData = [
  {
    id: 1,
    title: 'Won First place in Creatathon',
    description: 'First place in Creatathon 2025 , by  building Agro Connect AI based Farming consultancy software',
    date: 'January 2025',
    icon: <FaTrophy />,
  },
  {
    id: 2,
    title: 'Started  Learning ML Engineering',
    description: 'Started learning ML Engineering  course and built 5 end-to-end ML projects.',
    date: 'July 2025 ',
    icon: <FaMedal />,
  },
  {
    id: 3,
    title: 'Started Full Stack Journey',
    description: 'Built first full-stack application using MERN stack and deployed to production.',
    date: 'December 2025',
    icon: <FaRocket />,
  },
  {
    id: 4,
    title: 'Solved 250+ DSA Problems',
    description: 'Achieved milestone of solving 250+ problems on LeetCode and codechef.',
    date: '2026',
    icon: <FaCode />,
  },
];

const TechJourney = () => {
  return (
    <section id="tech-journey" className="tech-journey">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Tech Journey & Achievements
        </motion.h2>

        <div className="timeline">
          {journeyData.map((item, idx) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="timeline-icon">{item.icon}</div>
              <div className="timeline-content">
                <span className="timeline-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechJourney;
