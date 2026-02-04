import React from 'react';
import { motion } from 'framer-motion';
import { GerberaDaisy } from './GerberaDaisy';

export const DaisyMound: React.FC = () => {
  const daisies = Array.from({ length: 8 });

  return (
    <div className="relative w-full h-48 flex items-end justify-center perspective-1000">
      {/* 1. The Mound (Gundukan) */}
      <div className="absolute bottom-0 w-96 h-32 bg-green-300 rounded-t-full blur-sm opacity-80 z-0" />
      
      {/* 2. Container Bunga - Saya rapikan agar tidak ada div ganda yang bentrok */}
      <div className="flex mb-32 justify-center -space-x-12 items-end relative z-10">
        {daisies.map((_, i) => {
          const flowerSize = 80 + Math.random() * 20;
          
          // LOGIKA OVAL
          const centerIndex = (daisies.length - 1) / 2;
          const distanceFromCenter = i - centerIndex; 
          
          const yOffset = Math.pow(distanceFromCenter, 2) * 3; // Saya kecilkan sedikit (15 ke 5) agar tidak terlalu turun
          const baseRotation = distanceFromCenter * 5; // Miring proporsional

          return (
            <motion.div
              key={i}
              className="relative flex flex-col items-center origin-bottom"
              style={{ 
                y: `${yOffset}px`, 
                rotate: baseRotation, 
                zIndex: Math.floor(10 - Math.abs(distanceFromCenter)) 
              }}
              animate={{
                rotate: [baseRotation - 2, baseRotation + 2, baseRotation - 2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }}
            >
              {/* Bunga */}
              <div className="relative z-10">
                <GerberaDaisy size={flowerSize} animate={false} />
              </div>

              {/* Tangkai */}
              <div 
                className="w-1.5 bg-green-400 rounded-full absolute"
                style={{ 
                  height: '50px', 
                  top: `${flowerSize / 2}px`, 
                  zIndex: -1 // Di belakang bunga
                }} 
              />
            </motion.div>
          ); // Penutup Return Map
        })} {/* Penutup Map */}
      </div> {/* Penutup Flex Container */}
    </div> // Penutup Main Container
  );
};