import React from 'react';
import { motion } from 'framer-motion';
import './LoveBuiltToLast.css';

const LoveBuiltToLast = () => {
  return (
    <section className="built-to-last-section">
      <div className="built-to-last-bg" style={{ backgroundImage: `url('/images/both of thme.jpeg')` }}>
        <div className="built-to-last-overlay"></div>
      </div>
      
      <div className="built-to-last-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="built-to-last-content"
        >
          <div className="divider gold-gradient-bg"></div>
          <h3 className="section-subtitle gold-gradient-text" style={{ letterSpacing: '3px', textTransform: 'uppercase' }}>TOGETHER</h3>
          <h2 className="section-title">THE LOVE THAT GROWS ON YOU</h2>
          
          <div className="story-text-container">
            <p className="story-text" style={{ fontSize: '1.25rem', lineHeight: '1.9', maxWidth: '800px', margin: '0 auto 1.5rem' }}>
              Our love is built on friendship, gossip, patience, and commitment. We always believed God brought us together through time, and the memories we made gave an opportunity to show what it means to love. Our celebration is to show that our love comes from GOD — because even meeting was a chance that could only happen at that particular time.
            </p>
            
            <p className="story-conclusion">
              This is more than a wedding day.<br/>
              <span className="gold-gradient-text" style={{fontSize: '2rem'}}>It is the continuation of a beautiful story.</span>
            </p>
          </div>
          <div className="divider gold-gradient-bg"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveBuiltToLast;
