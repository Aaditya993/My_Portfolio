import React from 'react';
import data from '../data/portfolioData.json';
import './InterestsSection.css';

const InterestsSection = () => {
  return (
    <section className="interests-section">
      <div className="interests-section__header">
        <span className="mono interests-section__label">Interests</span>
        <h2 className="interests-section__title">Beyond the screen</h2>
      </div>

      <div className="interests-grid">
        {data.interests.map((item) => (
          <div className="interest-card" key={item.id}>
            <h3 className="interest-card__title">{item.title}</h3>
            <p className="interest-card__desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InterestsSection;
