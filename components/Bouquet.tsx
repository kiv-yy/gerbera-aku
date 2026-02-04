
import React from 'react';
import { motion } from 'framer-motion';
import { GerberaDaisy } from './GerberaDaisy';

export const Bouquet: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center">
      {/* Ribbon/Wrapper */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="relative z-10"
      >
        {/* Wrapping Paper - White with a hint of pink */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-44 bg-[#5e1b32] border border-pink-50 rounded-b-3xl opacity-95 -z-10 skew-x-3 shadow-sm" />
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-44 bg-[#5e1b32] border border-pink-50 rounded-b-3xl opacity-95 -z-10 -skew-x-3 shadow-sm" />
        
        <div className="grid grid-cols-3 gap-2">
          <GerberaDaisy size={80} />
          <GerberaDaisy size={90} />
          <GerberaDaisy size={80} />
          <div className="col-span-3 flex justify-center -mt-6">
            <GerberaDaisy size={100} />
            <GerberaDaisy size={90} />
          </div>
        </div>
        
        {/* The Ribbon Bow - Keep pink for accent */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center">
           <div className="w-8 h-8 bg-[##3B0C37] rounded-full shadow-md z-20" />
           <div className="absolute -left-6 w-10 h-6 bg-[#F06292] rounded-full -rotate-12 shadow-sm" />
           <div className="absolute -right-6 w-10 h-6 bg-[#F06292] rounded-full rotate-12 shadow-sm" />
        </div>
      </motion.div>
    </div>
  );
};
