import React from 'react';
import { motion } from 'framer-motion';
import FloatingRings from './FloatingRings';
import './LoveStory.css';

const timelineData = [
  {
    year: 'How We Started',
    title: 'A Lucky Chance',
    text: 'Some love stories begin with grand gestures, but ours started from mutual friends — one lucky chance to meet a stranger. We are high school sweethearts that are not from the same school. Talk about chances! The first time we met, everything fell into place; there was no life that we saw that didn’t include each other.'
  },
  {
    year: 'Choosing Each Other',
    title: 'Through Every Season',
    text: 'Through every season of life we learn each other, growing up together was the first thing we built our love on. Then came the choice: loving someone doesn’t always feel great, but there was always something that brought us back to each other. The vow we made was not just words, but it had taken on its own life. When they say opposites attract, they speak about us — even the time we are born are summer and winter. Choosing each other each day shows how much love is there.'
  },
  {
    year: 'ALWAYS & FOREVER',
    title: 'A Walk to Remember',
    text: 'We started as young love and grew into a story of how I met your mother. So many adventures we took, and each time it gave more reason why it makes sense that we should be together. It had become second nature; we could sit in silence and we would still be comfortable. This is only the beginning of a new adventure. Our story is a walk to remember.'
  }
];

const LoveStory = () => {
  return (
    <section className="love-story-section" style={{ position: 'relative' }}>
      <FloatingRings count={3} opacity={0.15} />
      <div className="love-story-container">
        
        <div className="love-story-header">
          <h2 className="section-title gold-gradient-text">Our True Love Story</h2>
          <h3 className="story-subtitle">From High School to Forever</h3>
          <div className="floral-divider"></div>
        </div>

        <div className="timeline-container">
          {timelineData.map((item, index) => (
            <motion.div 
              key={index}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="timeline-content">
                <h3 className="timeline-year gold-text">{item.year}</h3>
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-text">{item.text}</p>
              </div>
            </motion.div>
          ))}
          <div className="timeline-line"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="story-conclusion-container"
        >
          <p className="story-conclusion gold-gradient-text" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ALWAYS AND FOREVER IS NOT JUST A VOW, IT’S A CHOICE TAKEN EACH DAY TO LOVE, TO BE KIND, TO BE PATIENT AND TO BE UNDERSTANDING.
          </p>
        </motion.div>
        
      </div>
    </section>
  );
};

export default LoveStory;
