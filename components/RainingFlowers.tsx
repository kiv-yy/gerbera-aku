
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GerberaDaisy } from './GerberaDaisy';

const InteractiveFlower: React.FC<{ delay: number; index: number }> = ({ delay, index }) => {
  const [isExploded, setIsExploded] = useState(false);

  const handleExplode = () => {
    if (isExploded) return;
    setIsExploded(true);
    // Reset after some time so it can reappear in the loop
    setTimeout(() => setIsExploded(false), 5000);
  };

  return (
    <AnimatePresence>
      {!isExploded && (
        <motion.div
          className="absolute cursor-pointer pointer-events-auto"
          initial={{
            x: `${Math.random() * 100}vw`,
            y: -150,
            rotate: 0,
            opacity: 0
          }}
          animate={{
            y: "110vh",
            rotate: 720,
            opacity: [0, 0.6, 0.6, 0],
            x: `calc(${Math.random() * 100}vw + ${Math.sin(index) * 100}px)`
          }}
          exit={{
            scale: [1, 2, 0],
            opacity: 0,
            filter: "blur(10px)",
            transition: { duration: 0.4 }
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: delay,
            ease: "linear"
          }}
          onPointerDown={handleExplode}
        >
          <GerberaDaisy size={40 + Math.random() * 40} animate={true} />
        </motion.div>
      )}
      {isExploded && (
        <motion.div
          className="absolute pointer-events-none"
          initial={{ opacity: 1, scale: 0.5 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.5 }}
          style={{
            left: `${Math.random() * 100}vw`, // Dummy position to keep it in DOM if needed
            top: `${Math.random() * 100}vh`,
          }}
        />
      )}
    </AnimatePresence>
  );
};

export const RainingFlowers: React.FC = () => {
  const flowers = Array.from({ length: 25 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {flowers.map((_, i) => (
        <InteractiveFlower key={i} index={i} delay={Math.random() * 10} />
      ))}
    </div>
  );
};
