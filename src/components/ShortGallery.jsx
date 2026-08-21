import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ShortGallery.css';

const collages = [
  [
    { src: '/images/Gallary/IMG_9275.jpg', alt: 'Moment Together', span: 'col-span-2 row-span-2' },
    { src: '/images/Gallary/IMG_9266.jpg', alt: 'Happy Memories', span: 'col-span-1 row-span-1' },
    { src: '/images/Gallary/IMG_9264y.jpg', alt: 'Cherished Moment', span: 'col-span-1 row-span-1' },
  ],
  [
    { src: '/images/Gallary/IMG_9273.jpg', alt: 'Love & Laughter', span: 'col-span-1 row-span-2' },
    { src: '/images/Gallary/IMG_9267.jpg', alt: 'Together Forever', span: 'col-span-2 row-span-1' },
    { src: '/images/Gallary/IMG_9267y.jpg', alt: 'Beautiful Memories', span: 'col-span-2 row-span-1' },
  ]
];

const ShortGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slideNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % collages.length);
  };

  const slidePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 < 0 ? collages.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      slideNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h2 className="section-title gold-gradient-text">Captured Memories</h2>
        <p className="gallery-subtitle">A glimpse into our beautiful journey</p>
        <div className="floral-divider"></div>
      </div>
      
      <div className="collage-slider-container">
        <button className="slider-btn prev" onClick={slidePrev}>
          <ChevronLeft size={30} color="#d4af37" />
        </button>
        
        <div className="slider-viewport">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="collage-grid"
            >
              {collages[currentIndex].map((img, i) => (
                <div key={i} className={`collage-item ${img.span}`}>
                  <img src={img.src} alt={img.alt} className="collage-image" loading="lazy" decoding="async" />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="slider-btn next" onClick={slideNext}>
          <ChevronRight size={30} color="#d4af37" />
        </button>
      </div>
      
      <div className="slider-dots">
        {collages.map((_, index) => (
          <div 
            key={index} 
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default ShortGallery;
