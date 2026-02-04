
import React from 'react';
import { motion } from 'framer-motion';
import { GerberaDaisy } from './GerberaDaisy';

export const DaisyField: React.FC = () => {
  // Generate a large number of daisies for the field
  const daisies = Array.from({ length: 45 });

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="relative w-full h-full bg-gradient-to-b from-pink-50 to-pink-100">
        {daisies.map((_, i) => {
          const size = 300 + Math.random() * 90;
          const left = Math.random() * 110 - 5; // Slight overflow
          const top = Math.random() * 110 - 5;
          const delay = Math.random() * 5;
          const duration = 4 + Math.random() * 3;
          
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{ 
                left: `${left}%`, 
                top: `${top}%`,
                zIndex: Math.floor(top) // Simple depth sorting
              }}
              animate={{
                rotate: [-8, 8, -8],
                y: [0, -10, 0],
                scale: [0.9, 1.1, 0.9]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: delay,
              }}
            >
              <GerberaDaisy 
                size={size} 
                animate={false} 
                className="drop-shadow-sm opacity-90"
              />
            </motion.div>
          );
        })}
        {/* Subtle blur overlay to make background feel more atmospheric and keep text legible */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px] pointer-events-none" />
      </div>
    </div>
  );
};
