import React, { useState } from 'react';
import Footer from '../components/Footer';
import data from '../data/portfolioData.json';
import './ConnectPage.css';

const ConnectPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '', interest: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <section className="connect-hero">
        <div className="connect-hero__label mono">04 / CONNECT</div>
        <h1 className="connect-hero__title">
          Let's make<br />
          something<br />
          <em>interesting.</em>
        </h1>
        <div className="connect-hero__right">
          <p className="connect-hero__sub">
            Whether you want to talk philosophy, collaborate on a design project,
            discuss Indian history, or just say hello — I'm always up for a good
            conversation.
          </p>
          <div className="connect-hero__details">
            <div className="connect-detail">
              <span className="mono connect-detail__label">Location</span>
              <span className="connect-detail__val">{data.contact.location}</span>
            </div>
            <div className="connect-detail">
              <span className="mono connect-detail__label">University</span>
              <span className="connect-detail__val">{data.contact.university}</span>
            </div>
            <div className="connect-detail">
              <span className="mono connect-detail__label">Email</span>
              <a href={`mailto:${data.contact.email}`} className="connect-detail__val connect-detail__link">
                {data.contact.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Socials strip */}
      <div className="connect-socials">
        {data.contact.socials.map((s, i) => (
          <a
            key={s.name}
            href={s.url}
            className="connect-social-item"
            target="_blank"
            rel="noreferrer"
          >
            <span className="connect-social-item__num mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="connect-social-item__name">{s.name}</span>
            <span className="connect-social-item__arrow">↗</span>
          </a>
        ))}
      </div>

      <div className="section-divider" />

      {/* Contact form */}
      <section className="connect-form-section">
        <div className="connect-form-section__left">
          <span className="mono connect-form-section__label">Drop a message</span>
          <h2 className="connect-form-section__title">
            Start the<br /><em>conversation.</em>
          </h2>
          <p className="connect-form-section__note">
            I typically respond within a day or two. Looking forward to hearing from you.
          </p>
        </div>

        <div className="connect-form-section__right">
          {sent ? (
            <div className="connect-success">
              <div className="connect-success__icon">✓</div>
              <h3 className="connect-success__title">Message sent!</h3>
              <p className="connect-success__body">
                Thanks for reaching out. I'll get back to you soon.
              </p>
              <button className="connect-success__reset mono" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          ) : (
            <form className="connect-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-field__label mono" htmlFor="name">Your Name</label>
                <input
                  className="form-field__input"
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Aaditya Bhosale"
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-field__label mono" htmlFor="email">Email Address</label>
                <input
                  className="form-field__input"
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="hello@example.com"
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-field__label mono" htmlFor="interest">I want to talk about</label>
                <select
                  className="form-field__input form-field__select"
                  id="interest"
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a topic</option>
                  <option value="design">Design / Motion</option>
                  <option value="philosophy">Philosophy</option>
                  <option value="history">Indian History & Architecture</option>
                  <option value="startup">Startups & Ideas</option>
                  <option value="collab">Collaboration</option>
                  <option value="other">Just saying hello</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-field__label mono" htmlFor="message">Message</label>
                <textarea
                  className="form-field__input form-field__textarea"
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me what's on your mind..."
                  rows={5}
                  required
                />
              </div>

              <button className="connect-submit" type="submit">
                <span>Send Message</span>
                <span className="connect-submit__arrow">↗</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <div className="section-divider" />

      {/* Open to section */}
      <section className="connect-open-to">
        <span className="mono connect-open-to__label">Open to</span>
        <div className="connect-open-to__list">
          {[
            'Freelance Design Projects',
            'Video Editing Gigs',
            'Philosophy Discussions',
            'Startup Ideas',
            'Collaborative Research',
            'Just Good Conversations',
          ].map((item, i) => (
            <div key={i} className="connect-open-to__item">
              <span className="mono connect-open-to__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="connect-open-to__text">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />
      <Footer />
    </div>
  );
};

export default ConnectPage;
