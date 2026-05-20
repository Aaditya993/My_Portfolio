import React from 'react';
import Footer from '../components/Footer';
import data from '../data/portfolioData.json';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__label mono">02 / ABOUT</div>
        <h1 className="about-hero__title">
          I'm <em>Aaditya</em>.<br />
          A student, a thinker,<br />
          a maker.
        </h1>
        <div className="about-hero__right">
          <p className="about-hero__bio">
            Based in Nerul, Navi Mumbai. Currently pursuing B.Tech at ITM Skills University.
            I inhabit multiple worlds simultaneously — the world of code, of moving images,
            of ancient temple spires, and of philosophical inquiry.
          </p>
          <p className="about-hero__bio">
            I believe the best ideas live at the intersection of disciplines. That's where
            I try to be.
          </p>
        </div>
      </section>

      <div className="section-divider" />

      {/* Philosophy section */}
      <section className="about-philosophy">
        <div className="about-philosophy__label mono">Philosophy & Thought</div>
        <div className="about-philosophy__content">
          <div className="about-philosophy__left">
            <h2 className="about-philosophy__heading">
              The examined life<br />is the only one<br />worth living.
            </h2>
            <span className="about-philosophy__quote-attr mono">— After Socrates</span>
          </div>
          <div className="about-philosophy__right">
            <p>
              Philosophy is not just an academic pursuit for me — it is how I navigate the world.
              I have spent years studying both Eastern and Western traditions: Advaita Vedanta,
              Stoicism, Existentialism, Buddhist philosophy, and the Upanishads.
            </p>
            <p>
              I find that the best philosophers — whether Adi Shankaracharya or Marcus Aurelius —
              ask the same essential questions. The vocabulary differs; the wonder does not.
            </p>
            <div className="about-philosophy__traditions">
              {['Advaita Vedanta', 'Stoicism', 'Existentialism', 'Buddhist Philosophy', 'Upanishads', 'Aristotle'].map(t => (
                <span key={t} className="about-tag mono">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Architecture section */}
      <section className="about-architecture">
        <div className="about-architecture__label mono">Indian History & Architecture</div>

        <div className="about-architecture__grid">
          {[
            { title: 'Temple Architecture', desc: 'Nagara, Dravida, and Vesara styles. The grammar of sacred space — how proportion, direction, and symbol converge in stone.' },
            { title: 'Cave Architecture', desc: 'Ellora, Ajanta, Elephanta — rock-cut wonders that defined an era. Two years of study and still counting.' },
            { title: 'Indian Sculpture', desc: 'The aesthetics of form in Indian sculpture — Yakshis, Nataraja, Mahishasuramardini. Iconography as theology.' },
            { title: 'History & Legacy', desc: 'Studied Indian history across Vedic, Classical, and Medieval periods. Understanding the past to make sense of the present.' },
          ].map((item, i) => (
            <div key={i} className="about-arch-card">
              <span className="about-arch-card__num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="about-arch-card__title">{item.title}</h3>
              <p className="about-arch-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Stats row */}
      <section className="about-stats">
        {[
          { num: '4', label: 'Years Video Editing' },
          { num: '2+', label: 'Years Architecture Study' },
          { num: '∞', label: 'Philosophy Questions' },
          { num: '1', label: 'Startup Win' },
        ].map((stat, i) => (
          <div key={i} className="about-stat">
            <span className="about-stat__num">{stat.num}</span>
            <span className="about-stat__label mono">{stat.label}</span>
          </div>
        ))}
      </section>

      <div className="section-divider" />

      <Footer />
    </div>
  );
};

export default AboutPage;
