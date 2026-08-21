import React from 'react';
import { motion } from 'framer-motion';
import FloatingRings from './FloatingRings';
import './VIPGuests.css';

const VIPGuests = () => {
  return (
    <section className="vip-section" style={{ position: 'relative' }}>
      <FloatingRings count={2} opacity={0.1} />
      <div className="vip-header">
        <h3 className="section-subtitle gold-gradient-text">Guest of Honour</h3>
        <h2 className="section-title">Our Most Important People</h2>
        <div className="floral-divider"></div>
        <p className="vip-intro">
          A special celebration shared with the people closest to our hearts.
        </p>
        <p className="vip-subintro">
          Meet the beautiful family and friends standing beside us on our special day — from our parents and siblings to our best friends, and lifelong supporters who have been part of our journey through the years. Together, they make this moment even more meaningful.
        </p>
      </div>
    </section>
  );
};

export default VIPGuests;
