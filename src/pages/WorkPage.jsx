import React, { useState } from 'react';
import WorkCard from '../components/WorkCard';
import Footer from '../components/Footer';
import data from '../data/portfolioData.json';
import './WorkPage.css';

const FILTERS = ['All', 'CODE', 'MOTION', 'VIDEO', 'STARTUP', 'DESIGN', 'RESEARCH'];

const WorkPage = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? data.works
    : data.works.filter(w => w.category.includes(active));

  return (
    <div className="page-wrapper">
      {/* Header */}
      <section className="work-hero">
        <div className="work-hero__label mono">03 / WORK</div>
        <h1 className="work-hero__title">
          Things I've<br />
          <em>built, made,</em><br />
          and explored.
        </h1>
        <p className="work-hero__sub">
          A selection of projects across code, design, motion, and ideas.
        </p>
      </section>

      {/* Filters */}
      <div className="work-filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`work-filter mono ${active === f ? 'work-filter--active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="work-grid">
        {filtered.map((work, i) => (
          <WorkCard key={work.id} work={work} index={i} />
        ))}
      </div>

      {/* Carousel section — Featured */}
      {/* Carousel section — Currently Learning */}
      <section className="work-carousel-section">
        <div className="work-carousel-section__header">
          <span className="mono work-carousel-section__label">In Focus</span>
          <h2 className="work-carousel-section__title">Currently exploring</h2>
        </div>

       <div className="work-carousel">
          {data.learning.map((item, i) => (
            <div className="work-carousel-item" key={item.id}>
              
              {/* --- UPDATED VISUAL SECTION --- */}
              <div className="work-carousel-item__visual">
                {item.video ? (
                  <video 
                    src={item.video} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="work-carousel-item__media" 
                  />
                ) : item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="work-carousel-item__media" 
                  />
                ) : (
                  <span className="work-carousel-item__num">{String(i + 1).padStart(2, '0')}</span>
                )}
              </div>
              {/* --- END UPDATED VISUAL SECTION --- */}

              <div className="work-carousel-item__info">
                <span className="mono work-carousel-item__cat">{item.category}</span>
                <h3 className="work-carousel-item__title">{item.title}</h3>
                <div className="work-carousel-item__tags">
                  {item.tags.map(t => (
                    <span key={t} className="mono work-carousel-item__tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="section-divider" />
      <Footer />
    </div>
  );
};

export default WorkPage;
