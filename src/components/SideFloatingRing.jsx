import React from 'react';
import { motion } from 'framer-motion';

const SideFloatingRing = ({ side = 'left', top = '50%', blur = 0, opacity = 0.3, size = 300 }) => {
  const isLeft = side === 'left';
  const imgPath = isLeft ? '/images/rings_new1.png' : '/images/rings_new2.png';

  return (
    <div 
      style={{ 
        position: 'absolute', 
        top: top, 
        [side]: `-${size / 2}px`, 
        zIndex: 0, 
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: isLeft ? [0, 5, 0] : [0, -5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          opacity: opacity,
          filter: blur > 0 ? `blur(${blur}px)` : 'none',
        }}
      >
        <img src={imgPath} alt="" style={{ width: `${size}px` }} />
      </motion.div>
    </div>
  );
};

export default SideFloatingRing;
