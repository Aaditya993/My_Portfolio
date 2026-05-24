import React, { useState } from 'react';
import './WorkCard.css';

const WorkCard = ({ work, index }) => {
  const [hovered, setHovered] = useState(false);

  // This function handles the click. If a link exists, it opens it in a new tab.
  const handleClick = () => {
    if (work.link) {
      window.open(work.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`work-card ${hovered ? 'work-card--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      style={{ cursor: work.link ? 'pointer' : 'default' }} 
      /* Changes cursor to a pointer ONLY if it's clickable */
    >
      <div className="work-card__top">
        <span className="work-card__category mono">{work.category}</span>
        <span className="work-card__year mono">{work.year}</span>
      </div>

      <div className="work-card__visual">
        <div className="work-card__visual-inner">
          {work.video ? (
            <video 
              src={work.video} 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="work-card__media" 
            />
          ) : work.image ? (
            <img 
              src={work.image} 
              alt={work.title} 
              className="work-card__media" 
            />
          ) : (
            <span className="work-card__visual-num">{String(index + 1).padStart(2, '0')}</span>
          )}
        </div>
      </div>

      <div className="work-card__body">
        <h3 className="work-card__title">{work.title}</h3>
        <p className="work-card__desc">{work.description}</p>
      </div>

      <div className="work-card__tags">
        {work.tags.map((tag) => (
          <span key={tag} className="work-card__tag mono">{tag}</span>
        ))}
      </div>

      {/* This ensures "View Project ↗" ONLY shows up if you provided a link in the JSON */}
      {work.link && (
        <div className="work-card__cta mono">
          View Project ↗
        </div>
      )}
    </div>
  );
};

export default WorkCard;