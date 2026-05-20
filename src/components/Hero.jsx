import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.classList.add('hero--visible');
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__grid">
        {/* LEFT — Big headline */}
        <div className="hero__left">
          <h1 className="hero__headline">
            <em className="hero__italic">Aaditya<sup>°</sup></em> is the creative work of{' '}
            <span className="hero__name">*Bhosale</span>, BTech student at ITM
            Skills University,{' '}
            <span className="hero__link-text">
              <span className="hero__arrow">↗</span>Navi Mumbai.
            </span>
          </h1>

          <div className="hero__footnote mono">
            <span className="hero__asterisk">*</span>
            <span>
              Bhosale (<span className="hero__phonetic">bho-sa-le</span>) from Marathi/Sanskrit<br />
              means <em>rooted in valour & legacy.</em>
            </span>
          </div>
        </div>

        {/* RIGHT — Portrait placeholder */}
        <div className="hero__right">
          <div className="hero__portrait">
            <div className="hero__portrait-placeholder">
              <div className="hero__smiley">
                <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="60" cy="60" r="54" stroke="white" strokeWidth="5" />
                  <circle cx="44" cy="50" r="4" fill="white" />
                  <circle cx="76" cy="50" r="4" fill="white" />
                  <path d="M38 72 Q60 92 82 72" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
                </svg>
              </div>
              <div className="hero__initials">A.B.</div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM — Bio text column, like the reference */}
      <div className="hero__bio-row">
        <div className="hero__bio-spacer" />
        <div className="hero__bio-text">
          <p>
            A first-year BTech student with a passion that spans across disciplines — from
            motion graphics and video editing to the philosophy of Advaita Vedanta and the
            architecture of Ellora caves.
          </p>
          <p>
            I have won a startup competition, made bioinformatics programs, and spent
            countless hours studying Indian temple and cave architecture. I believe curiosity
            is the most powerful tool one can carry.
          </p>
          <p>
            I am also a self-taught video editor with 4 years of experience, and have created
            motion graphics projects in After Effects. I am passionate about pushing
            boundaries across every field I explore.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
