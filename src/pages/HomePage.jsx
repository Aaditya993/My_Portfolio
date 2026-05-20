import React from 'react';
import Hero from '../components/Hero';
import SkillsCarousel from '../components/SkillsCarousel';
import EducationSection from '../components/EducationSection';
import InterestsSection from '../components/InterestsSection';
import Footer from '../components/Footer';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="page-wrapper">
      <Hero />
      <SkillsCarousel />
      <EducationSection />
      <InterestsSection />

      {/* Marquee strip */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {Array(3).fill([
            'Video Editing',
            '·',
            'Motion Graphics',
            '·',
            'Philosophy',
            '·',
            'Indian History',
            '·',
            'Startups',
            '·',
            'After Effects',
            '·',
            'Python',
            '·',
          ]).flat().map((word, i) => (
            <span key={i} className="marquee-word mono">{word}</span>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
