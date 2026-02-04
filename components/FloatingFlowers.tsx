
import React from 'react';
import { motion } from 'framer-motion';
import { GerberaDaisy } from './GerberaDaisy';

export const FloatingFlowers: React.FC = () => {
  const flowers = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {flowers.map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -100,
            rotate: 0,
            opacity: 0.4
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 360,
            x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 50}px)`
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
        >
          <GerberaDaisy size={40 + Math.random() * 60} animate={false} />
        </motion.div>
      ))}
    </div>
  );
};
