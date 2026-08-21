import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FloatingRings from './FloatingRings';
import './CountdownTimer.css';

const CountdownTimer = () => {
  const targetDate = new Date('October 10, 2026 00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section" style={{ position: 'relative' }}>
      <FloatingRings count={2} opacity={0.2} />
      <motion.div 
        className="countdown-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="save-the-date gold-gradient-text">Save the Date</h2>
        <p className="countdown-subtitle">Countdown to our big day</p>
        
        <div className="timer-grid">
          <div className="timer-item">
            <span className="timer-value">{timeLeft.days}</span>
            <span className="timer-label">Days</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{timeLeft.hours}</span>
            <span className="timer-label">Hours</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{timeLeft.minutes}</span>
            <span className="timer-label">Minutes</span>
          </div>
          <div className="timer-item">
            <span className="timer-value">{timeLeft.seconds}</span>
            <span className="timer-label">Seconds</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CountdownTimer;
