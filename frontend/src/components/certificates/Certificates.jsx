import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCertificate } from 'react-icons/fa';
import './Certificates.css';
import { certificates as certificatesData } from '../../data/certificates';

const Certificates = () => {
  return (
    <section id="certificates" className="certificates">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Certificates & Achievements
        </motion.h2>

        <div className="certificates-grid">
          {certificatesData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              className="certificate-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="cert-icon">
                <FaCertificate />
              </div>
              <h3>{cert.title}</h3>
              <p className="cert-org">{cert.organization}</p>
              <p className="cert-date">{cert.date}</p>
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                <FaExternalLinkAlt /> View Certificate
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
