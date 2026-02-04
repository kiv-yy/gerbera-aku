import React from 'react';
import { motion } from 'framer-motion';

/**
 * PROPS INTERFACE
 * @param className - Tambahkan class CSS tambahan (misal: Tailwind classes)
 * @param size      - Ukuran lebar & tinggi dalam pixel (default: 100)
 * @param animate   - Nyalakan/matikan animasi rotasi & denyut kelopak (default: true)
 */
interface GerberaDaisyProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

/**
 * KOMPONEN GERBERA DAISY
 * Digambar menggunakan SVG (Scalable Vector Graphics) agar tajam di semua ukuran.
 * ViewBox diset 0 0 200 200, jadi titik tengahnya adalah (100, 100).
 */
export const GerberaDaisy: React.FC<GerberaDaisyProps> = ({ 
  className = "", 
  size = 100,
  animate = true 
}) => {
  // Jumlah helai kelopak. Gerbera biasanya punya banyak kelopak rapat.
  const petals = Array.from({ length: 24 });
  
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      // ANIMASI ROTASI UTAMA: Memutar seluruh bunga pelan-pelan
      animate={animate ? {
        rotate: 360
      } : {}}
      transition={animate ? {
        duration: 20, // Semakin besar angka, semakin lambat putarannya
        repeat: Infinity,
        ease: "linear"
      } : {}}
    >
      {/* GROUP UTAMA (Center di 100,100) */}
      <g transform="translate(100,100)">

        {/* KELOPAK LUAR (Besar) */}
        {petals.map((_, i) => (
          <motion.g 
            key={i} 
            // ROTASI: Putar group pembungkusnya agar kelopak berputar sempurna mengelilingi pusat bunga.
            initial={{ rotate: (360 / petals.length) * i }}
          >
            <motion.ellipse
              cx="0"
              // POSISI: Geser cy ke negatif (ke atas) agar pangkalnya overlap di pusat (0,0).
              cy="0" 
              rx="12"
              ry="45"
              fill="#F48FB1"
              
              // ANIMASI: ScaleY memanjang dari titik pusat ellips.
              animate={animate ? {
                scaleY: [1, 1.05, 1],
                y: [0, -2, 0] 
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
                ease: "easeInOut"
              }}
            />
          </motion.g>
        ))}

        {/* KELOPAK DALAM (Layer Kedua) */}
        {petals.map((_, i) => (
          <motion.g 
            key={`inner-${i}`}
            initial={{ rotate: (360 / petals.length) * i }}
          >
            <ellipse
              cx="0"
              cy="0" // Geser sedikit saja karena ukurannya kecil
              rx="6"
              ry="20"
              fill="#F06292"
            />
          </motion.g>
        ))}

        {/* BAGIAN TENGAH (DISC) */}
        <circle cx="0" cy="0" r="25" fill="#8D6E63" /> 
        <circle cx="0" cy="0" r="18" fill="#5D4037" />
        
        {/* TEKSTUR DOT */}
        {Array.from({ length: 12 }).map((_, i) => (
          <circle
            key={`dot-${i}`}
            // Koordinat relatif terhadap (0,0) karena group utama sudah di translate(100,100)
            cx={Math.cos((i * 30) * Math.PI / 180) * 12}
            cy={Math.sin((i * 30) * Math.PI / 180) * 12}
            r="2"
            fill="#A1887F"
          />
        ))}
      </g>
    </motion.svg>
  );
};