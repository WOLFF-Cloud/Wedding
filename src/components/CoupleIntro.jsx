import React from 'react';
import { motion } from 'framer-motion';
import FloatingRings from './FloatingRings';
import './CoupleIntro.css';

const CoupleIntro = () => {
  return (
    <section className="couple-section" style={{ position: 'relative' }}>
      <FloatingRings count={3} opacity={0.15} />
      <div className="couple-container">
        
        {/* Groom's Profile (Left) */}
        <motion.div 
          className="person-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="person-image-wrapper">
            <div className="diagonal-line"></div>
            <div className="circle-border"></div>
            <img src="/images/The Groom- Nhlanhla.JPG" alt="Nhlanhla - Groom" className="person-image groom-image-fix" />
          </div>
          <div className="person-info">
            <h2 className="person-name cursive-text gold-text">Nhlanhla Nteleko</h2>
            <p className="person-subtext">The Groom</p>
            <p className="person-quote">"To Lerato, loving you became easy from the moment I met you. My life has changed forever, little did I know that you are the love of my life. You are my better half, my always and forever."</p>
          </div>
        </motion.div>

        {/* Center Invitation Details */}
        <motion.div 
          className="invitation-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="center-top-title" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>THE NTELEKO & MAHLOPHE</h3>
          <div className="hearts-divider">
            <div className="line"></div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#d4af37" strokeWidth="1" fill="transparent"/>
            </svg>
            <div className="line"></div>
          </div>
          
          <h1 className="invitation-cursive">Invitation</h1>
          <p className="invitation-text">Cordially invite you to the wedding celebration of<br/><strong className="gold-text">NHLANHLA & LERATO</strong></p>
          
          <h2 className="invitation-day gold-text">SATURDAY</h2>
          <h1 className="invitation-date">10 OCT 2026</h1>
          
          <p className="invitation-location"><strong style={{ color: '#d4af37' }}>The Chosen Venue</strong><br/>23 Summit Dr, Rispark,<br/>Johannesburg South, 2053.</p>
          
          <button className="rsvp-button-center" onClick={() => document.getElementById('rsvp').scrollIntoView({behavior: 'smooth'})}>
            RSVP
          </button>
        </motion.div>

        {/* Bride's Profile (Right) */}
        <motion.div 
          className="person-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="person-image-wrapper">
            <div className="diagonal-line"></div>
            <div className="circle-border"></div>
            <img src="/images/The Bride - Lerato.PNG" alt="Lerato - Bride" className="person-image" />
          </div>
          <div className="person-info">
            <h2 className="person-name cursive-text gold-text">Lerato Mahlophe</h2>
            <p className="person-subtext">The Bride</p>
            <p className="person-quote">"To Nhlanhla, we are like a perfect puzzle that fits perfectly. You are everything I have dreamed of in a man. In the few years we knew each other, I knew we were meant to spend our life together."</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CoupleIntro;
