import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import './CodingProfiles.css';

const profilesData = [
  {
    name: 'LinkedIn',
    icon: <FaLinkedin />,
    link: 'https://www.linkedin.com/in/kishore-m-851805330/',
    color: '#0077b5',
  },
  {
    name: 'GitHub',
    icon: <FaGithub />,
    link: 'https://github.com/Kishorem6002',
    color: '#333',
  },
  {
    name: 'LeetCode',
    icon: <SiLeetcode />,
    link: 'https://leetcode.com/kishorem_2006',
    color: '#ffa116',
  },
  {
    name: 'CodeChef',
    icon: <SiCodechef />,
    link: 'https://www.codechef.com/users/kishorem_005',
    color: '#5B4638',
  },
  {
    name: 'Codeforces',
    icon: <SiCodeforces />,
    link: 'https://codeforces.com/profile/kishorem.2006',
    color: '#1F8ACB',
  },
  {
    name: 'Email',
    icon: <FaEnvelope />,
    link: 'mailto:mkishore0846@gmail.com',
    color: '#ea4335',
  },
];

const CodingProfiles = () => {
  return (
    <section id="coding-profiles" className="coding-profiles">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Connect With Me
        </motion.h2>

        <div className="profiles-grid">
          {profilesData.map((profile, idx) => (
            <motion.a
              key={profile.name}
              href={profile.link}
              target={profile.link.startsWith('mailto:') ? "_self" : "_blank"}
              rel={profile.link.startsWith('mailto:') ? "" : "noopener noreferrer"}
              className="profile-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              style={{ '--profile-color': profile.color }}
            >
              <div className="profile-icon">{profile.icon}</div>
              <p>{profile.name}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
