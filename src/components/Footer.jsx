import React from 'react';
import { Link } from 'react-router-dom';
import data from '../data/portfolioData.json';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__left">
          <p className="footer__name">Aaditya Bhosale</p>
          <p className="footer__sub mono">BTech Student · Creative · Curious</p>
          <p className="footer__location mono">⌖ Nerul, Navi Mumbai</p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <span className="footer__col-title mono">Navigation</span>
            <Link to="/">01/Hey</Link>
            <Link to="/about">02/About</Link>
            <Link to="/work">03/Work</Link>
            <Link to="/connect">04/Connect</Link>
          </div>
          <div className="footer__col">
            <span className="footer__col-title mono">Socials</span>
            {data.contact.socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="mono footer__copy">
          * Bhosale (bho-sa-le) — rooted in the proud Maratha legacy.
        </p>
        <p className="mono footer__year">© {year}</p>
      </div>
    </footer>
  );
};

export default Footer;
