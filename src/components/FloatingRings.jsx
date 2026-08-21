import React from 'react';
import { motion } from 'framer-motion';

const FloatingRings = ({ count = 3, opacity = 0.4 }) => {
  const ringImages = ['/images/rings_new1.png', '/images/rings_new2.png'];

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
      {Array.from({ length: count }).map((_, i) => {
        const isMoving = i % 2 === 0;
        const blurLevel = i === 0 ? 0 : i * 2;
        const imgIndex = i % 2;
        
        return (
          <motion.div
            key={i}
            animate={isMoving ? {
              y: [0, 30, 0],
              x: [0, 10, 0],
              rotate: [0, 5, 0],
            } : {}}
            transition={isMoving ? {
              duration: 12 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
            } : {}}
            style={{
              position: 'absolute',
              left: `${10 + i * 35}%`,
              top: `${15 + (i % 2) * 45}%`,
              opacity: opacity,
              filter: blurLevel > 0 ? `blur(${blurLevel}px)` : 'none',
            }}
          >
            <img 
              src={ringImages[imgIndex]} 
              alt="" 
              style={{ 
                width: `${120 + i * 60}px`,
                transform: `rotate(${i * 45}deg)`,
                boxShadow: i === 0 ? '0 10px 30px rgba(212, 175, 55, 0.2)' : 'none'
              }} 
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingRings;
