import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function FinalReveal() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="relative h-screen w-full flex flex-col justify-between items-center px-6 overflow-hidden select-none">
      
      {/* Top Spacer to push content down */}
      <div className="h-10" />

      {/* Main Cinematic Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 relative">
        {/* Pulsing red romantic backlight centered */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-600/5 rounded-full blur-[140px] pointer-events-none" />

        {/* Small floating romantic badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="p-3.5 rounded-full bg-red-500/5 border border-red-500/15 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.15)] inline-block animate-pulse">
            <Heart className="w-6 h-6 fill-red-500/10" />
          </div>
        </motion.div>

        {/* Large Heading: "Thank You, Pihul ❤️" */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl font-sans font-semibold tracking-tight text-white mb-6"
        >
          Thank You, Pihul <span className="text-red-500">❤️</span>
        </motion.h2>

        {/* Text: "For becoming..." */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-gray-400 font-light max-w-xl leading-relaxed tracking-wide mb-12 text-balance"
        >
          "For becoming the most beautiful chapter of my life."
        </motion.p>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-gray-500 font-mono text-[10px] tracking-[0.3em] uppercase mb-1">
            With Love
          </span>
          <span className="text-2xl md:text-3.5xl font-serif italic font-semibold text-white tracking-wide">
            — Sudhanshu Jha
          </span>
        </motion.div>
      </div>

      {/* Elegant minimalist bottom footer */}
      <footer className="w-full max-w-6xl mx-auto py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center text-gray-500 text-[10px] font-mono tracking-wider z-10">
        <div>
          DESIGNED WITH PASSION • {currentYear}
        </div>
        <div>
          FOR PIHUL SAGAR, FOREVER & ALWAYS
        </div>
        <div>
          CRAFTED IN LUXURY CODE
        </div>
      </footer>

    </section>
  );
}
