import React from 'react';
import './Timeline.css';
import { experiences } from '../../data/timeline';

const Timeline = () => {
  return (
    <section id="experience" className="timeline">
      <div className="container">
        <h2>Experience & Education</h2>
        <div className="timeline-list">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-date">{exp.period}</div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <p className="timeline-company">{exp.company}</p>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
