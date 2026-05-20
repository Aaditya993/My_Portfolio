import React from 'react';
import data from '../data/portfolioData.json';
import './EducationSection.css';

const EducationSection = () => {
  return (
    <section className="edu-section">
      <div className="edu-section__header">
        <span className="mono edu-section__label">Education</span>
        <h2 className="edu-section__title">Where I've learned</h2>
      </div>

      <div className="edu-list">
        {data.education.map((item, i) => (
          <div className="edu-item" key={item.id}>
            <div className="edu-item__num mono">{String(i + 1).padStart(2, '0')}</div>
            <div className="edu-item__content">
              <div className="edu-item__top">
                <h3 className="edu-item__degree">{item.degree}</h3>
                <span className="edu-item__year mono">{item.year}</span>
              </div>
              <p className="edu-item__institution">{item.institution}</p>
              <p className="edu-item__desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
