import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 150]);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  const sentence = "A love story written through time";
  
  const ringVariants = {
    animate: (i) => ({
      x: [0, 80 * (i % 2 === 0 ? 1 : -1), -80 * (i % 2 === 0 ? 1 : -1), 0],
      y: [0, -60, 60, 0],
      rotate: [0, 360],
      transition: {
        duration: 25 + i * 5,
        repeat: Infinity,
        ease: "linear",
      }
    })
  };

  return (
    <section className="hero-container">
      <motion.div 
        className="hero-background" 
        style={{ 
          backgroundImage: `url('/images/hero image.jpeg')`,
          y: yParallax 
        }}
      >
        <div className="hero-overlay darkest"></div>
      </motion.div>

      {/* Floating Wedding Bands */}
      <div className="floating-elements-container">
        {[0, 1, 2, 3].map((i) => {
          const positions = [
            { left: '-5%', top: '-5%' },   // Top Left
            { right: '-5%', top: '-5%' },  // Top Right
            { left: '-5%', bottom: '5%' }, // Bottom Left
            { right: '-5%', bottom: '5%' } // Bottom Right
          ];
          const pos = positions[i];
          
          return (
            <motion.div
              key={i}
              custom={i}
              variants={ringVariants}
              animate="animate"
              className="floating-ring"
              style={{
                ...pos,
                opacity: 0.4,
                filter: `blur(${i * 2}px)`,
                zIndex: 1
              }}
            >
              <img 
                src={i % 2 === 0 ? '/images/rings_new1.png' : '/images/rings_new2.png'} 
                alt="" 
                style={{ width: `${180 + i * 40}px` }} 
              />
            </motion.div>
          );
        })}
      </div>
      
      <div className="hero-content">
        <div className="hero-text-clean">
          <p className="hero-announcement" style={{ letterSpacing: '3px', fontSize: '1.1rem', marginBottom: '0.5rem', color: '#d4af37', textTransform: 'uppercase' }}>
            THE NTELEKO & MAHLOPHE
          </p>
          <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontStyle: 'italic', fontSize: '1rem', marginBottom: '1rem', fontFamily: 'serif' }}>
            Cordially invite you to the wedding celebration of
          </p>
          
          <h1 className="hero-title">
            NHLANHLA & LERATO
          </h1>
          
          <div className="hero-divider" style={{ width: '200px', margin: '1rem auto' }} />

          <div className="hero-quote" style={{ fontSize: '1.4rem', marginTop: '0.5rem', marginBottom: '0.8rem' }}>
            "{sentence}"
          </div>

          <p className="hero-date-location" style={{ fontSize: '1.2rem', fontWeight: 500, color: '#f3e5ab' }}>
            10 OCTOBER 2026 • JOHANNESBURG, GAUTENG
          </p>
        </div>
      </div>

      <div className="hero-scroll-indicator" onClick={scrollToNext}>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={48} color="#d4af37" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
