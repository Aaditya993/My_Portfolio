import React, { useRef, useState } from 'react';
import data from '../data/portfolioData.json';
import './SkillsCarousel.css';

const SkillsCarousel = () => {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e) => {
    setDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => setDragging(false);

  return (
    <section className="skills-section">
      <div className="skills-section__header">
        <span className="mono skills-section__label">Skills & Tools</span>
        <h2 className="skills-section__title">What I work with</h2>
      </div>

      <div className="skills-section__hint mono">← drag to explore →</div>

      <div
        className={`skills-carousel ${dragging ? 'skills-carousel--dragging' : ''}`}
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
      >
        {data.skills.map((skill, i) => (
          <div className="skill-card" key={skill.id}>
            <div className="skill-card__num mono">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="skill-card__title">{skill.name}</h3>
            <div className="skill-card__meta">
              <span className="mono skill-card__tools">{skill.tools}</span>
              <span className="mono skill-card__years">{skill.years}</span>
            </div>
            <div className="skill-card__bar">
              <div className="skill-card__bar-fill" style={{ width: `${(i % 3 === 0) ? '80%' : (i % 3 === 1) ? '65%' : '50%'}` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsCarousel;
