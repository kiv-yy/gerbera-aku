
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingFlowers } from './components/FloatingFlowers';
import { GerberaDaisy } from './components/GerberaDaisy';
import { DaisyMound } from './components/DaisyMound';
import { RainingFlowers } from './components/RainingFlowers';
import { DaisyField } from './components/DaisyField';

enum Step {
  INTRO = 0,
  QUESTION = 1,
  HISTORY = 2,
  MEANING = 3,
  COMPARISON = 4,
  FINAL = 5,
  EXIT = 6
}

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.INTRO);

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const containerVariants = {
    initial: { opacity: 0, scale: 0.95, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 1.05, y: -30 }
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF0F3] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FCE4EC] via-[#FFF0F3] to-[#F8BBD0] opacity-60 z-0" />
      
      {/* Conditional Background Animations */}
      {step < Step.HISTORY && <FloatingFlowers />}
      {step === Step.MEANING && (
        <>
          <RainingFlowers />
          {/* Small Instruction Text */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed top-4 right-4 text-pink-400 text-xs italic font-medium z-50 bg-white/30 px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none"
          >
            coba pencet bunganya ✨
          </motion.div>
        </>
      )}

      {/* Final Step Background Field */}
      {step === Step.FINAL}

      <main className="z-10 w-full max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {step === Step.INTRO && (
            <motion.div
              key="intro"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-4xl md:text-6xl font-pacifico text-[#E91E63] drop-shadow-md">
                eh apaan nih
              </h1>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextStep}
                className="bg-[#F06292] text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all border-b-4 border-[#C2185B]"
              >
                aku mau kepoin dong ✨
              </motion.button>
            </motion.div>
          )}

          {step === Step.QUESTION && (
            <motion.div
              key="question"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-12 flex flex-col items-center"
            >
              <GerberaDaisy size={200} />
              <h2 className="text-3xl md:text-5xl font-bold text-[#D81B60] leading-snug px-4">
                kamu tau ga bunga pink gerbera daisy?
              </h2>
              <h1 className="text-3xl md:text-5xl font-pacifico text-[#D81B60] leading-snug px-4">
                pink gerbera daisy?
              </h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="bg-white mb-20 text-[#F06292] border-2 border-[#F06292] px-12 py-4 rounded-full font-bold text-xl shadow-md hover:bg-pink-50 transition-all"
              >
                ga tauu 🤔
              </motion.button>
            </motion.div>
          )}

          {step === Step.HISTORY && (
            <motion.div
              key="history"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8 flex flex-col items-center"
            >
              <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white/50">
                <p className="text-[#880E4F] text-lg md:text-xl leading-relaxed font-medium text-left">
                  Sebelumnya sejarah dulu yaaaaa, bunga gerbera pink itu ditemukan pada tahun 1727 oleh seorang ilmuwan Belanda <strong>Traugott Gerber</strong> makanya nama jenis bunganya ini tuh gerbera...
                  <br /><br />
                  Tapi bunga ini baru mulai populer di abad ke-19 sebagai bunga hias, peliharaan, atau bunga buat karangan bunga...
                </p>
              </div>
              <DaisyMound />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="bg-[#F06292] text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg"
              >
                ohh gituu pak guruu 👨‍🏫
              </motion.button>
            </motion.div>
          )}

          {step === Step.MEANING && (
            <motion.div
              key="meaning"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8 flex flex-col items-center"
            >
              <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white/50">
                <p className="text-[#880E4F] text-lg md:text-xl leading-relaxed font-medium">
                  Nah karena bentuk bunga ini yang mirip matahari tapi warnanya pink kalem lucu gitu, bunga ini tuh melambangkan keceriaan dan ketulusan matahari dan juga keanggunan, kepolosan, dan kebaikann
                
                  <br /><br />
                  Bunga ini tuh cantiikkk banget deh buat aku ✨✨
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="bg-[#F48FB1] text-[#880E4F] px-10 py-4 rounded-full font-bold text-lg shadow-lg border-2 border-white relative z-50"
              >
                iyaaa pink pink gitu gemash 🌸
              </motion.button>
            </motion.div>
          )}

          {step === Step.COMPARISON && (
            <motion.div
              key="comparison"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8 flex flex-col items-center pb-32"
            >
              <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-pink-200">
                <p className="text-[#880E4F] text-lg md:text-xl leading-relaxed font-medium italic">
                  "Sama seperti kamuu, bunga ini itu mirippp banget sama andin. Sifat andin yang ceria tapi juga gentle yang bikin semua orang dari anak kecil sampe orang tua pasti suka sama kamu. Pink yang bener bener ngingetin aku ke kamu and juga bunga ini yang bisa bertahan hampir di segala musim yang mirip kayak kamu juga yang tetep bisa kuat menghadapi semua rintangan hidup iniiii"
                </p>
              </div>
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="fixed bottom-[-40px] md:bottom-[-60px]"
              >
                <GerberaDaisy size={300} />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="bg-[#D81B60] text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl relative z-20"
              >
                menuju halaman terakhirrrr 🏁
              </motion.button>
            </motion.div>
          )}

          {step === Step.FINAL && (
            <motion.div
              key="final"
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-8 flex flex-col items-center max-w-md mx-auto"
            >
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-2xl border-t-8 border-[#F06292] relative z-10"
              >
                {/* Letter Content */}
                <div className="font-medium text-[#D81B60] text-sm md:text-base text-left space-y-4">
                  <p>Meskipun aku belum bisa ngasih kamu bunganya yang asli tapi aku harap ini bisa jadi penyemangat kecil di tengah kehidupan semester 6 kamu yang surprisingly padat ini yaaa</p>
                  <p>Maaf kalo belum bisa seromantis orang-orang lain soalnya aku juga masih belajar menghadapi hubungan kita iniii</p>
                  <p>Pelan-pelan nanti kita belajar bersama-sama yaaa untuk menjadi lebih baik kedepannyaaaa...</p>
                  <p className="text-right font-pacifico text-2xl mt-6">Love you mucchhhhh my andinnn❤️</p>
                </div>
                
                {/* Decorative Seal */}
                <div className="absolute -top-10 right-4">
                   <GerberaDaisy size={60} />
                </div>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setStep(Step.INTRO)}
                className="text-[#F06292] font-bold text-sm underline opacity-60 bg-white/40 px-3 py-1 rounded-full relative z-10"
              >
                mulai dari awal?
              </motion.button>
                <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setStep(Step.EXIT)}
                className="text-[#F06292] font-bold text-sm underline opacity-60 bg-white/40 px-3 py-1 rounded-full relative z-10"
              >
                keluar
              </motion.button>
            </motion.div>
          )}
          {step === Step.EXIT && (
            <div className="exit-screen">
              <h1>makasih yaaa</h1>
              <p>Semoga harimu menyenangkan sehangat bunga gerbera.</p>
              {/* Opsional: tombol untuk benar-benar menutup tab */}
                <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => {window.close();}}
                className="text-[#F06292] font-bold text-sm underline opacity-60 bg-white/40 px-3 py-1 rounded-full relative z-10"
              >
                keluar
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent corner accents - Hidden on final step to avoid cluttering the field */}
      {step !== Step.FINAL && (
        <>
          <div className="fixed top-0 left-0 p-4 opacity-10 hidden md:block">
            <GerberaDaisy size={80} animate={false} />
          </div>
          <div className="fixed bottom-0 right-0 p-4 opacity-10 hidden md:block">
            <GerberaDaisy size={80} animate={false} />
          </div>
        </>
      )}


    </div>
  );
};

export default App;
