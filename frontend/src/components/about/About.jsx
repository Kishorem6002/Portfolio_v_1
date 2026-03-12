import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
           I'm Kishore, a passionate Machine Learning Engineer actively working in Web Development. 
           I focus on building intelligent systems and scalable web applications while exploring 
           innovative solutions through data and modern technologies. I enjoy solving complex 
           problems and turning ideas into reality through code.
          </p>
          <p>
           As a Machine Learning Engineer with hands-on experience in Web Development, 
           I build intelligent systems and scalable web applications that combine data-driven 
           insights with modern user experiences. I enjoy developing solutions that bridge 
           machine learning capabilities with real-world web applications.
          </p>
          <p>
           I’m constantly learning and experimenting with new technologies in both AI and 
           full-stack development. From designing responsive UI components to building and 
           deploying ML models, I focus on creating impactful, efficient, and innovative solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
