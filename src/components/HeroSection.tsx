import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onEnterClick: () => void;
}

export default function HeroSection({ onEnterClick }: HeroSectionProps) {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden select-none">
      {/* Absolute Soft Orb behind text for Apple product-launch aesthetic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Cinematic Content Wrapper */}
      <div className="max-w-4xl mx-auto flex flex-col items-center z-10">
        
        {/* Subtle, highly premium Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[11px] md:text-xs tracking-[0.25em] uppercase text-blue-400 font-mono inline-block">
            A Special Tribute
          </span>
        </motion.div>

        {/* Large display heading: Pihul Sagar ❤️ */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-sans font-bold tracking-tight mb-6 select-none filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]"
        >
          <span className="text-gradient">Pihul Sagar</span> <span className="text-red-500 animate-pulse inline-block">❤️</span>
        </motion.h1>

        {/* Subheading: "Some people enter your life..." */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl leading-relaxed tracking-wide mb-10 text-balance"
        >
          "Some people enter your life and quietly become your favorite part of it."
        </motion.p>

        {/* Elegant CTA button: "Enter My World" */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <button
            onClick={onEnterClick}
            id="hero-cta-btn"
            className="group relative px-8 py-4 rounded-full font-sans text-sm font-medium tracking-wide text-white transition-all duration-300 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 shadow-[0_0_30px_rgba(0,113,227,0.3)] hover:shadow-[0_0_40px_rgba(0,113,227,0.5)] border border-blue-400/30 active:scale-95 cursor-pointer overflow-hidden"
          >
            {/* Subtle inner reflective light */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            
            <span className="relative z-10 flex items-center gap-2">
              Enter My World
              <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-1" />
            </span>
          </button>

          {/* Small text: "Made by Sudhanshu Jha" */}
          <span className="text-xs text-gray-500 tracking-wider font-mono mt-2">
            Made with love by <span className="text-white/80 font-sans font-medium">Sudhanshu Jha</span>
          </span>
        </motion.div>
      </div>

      {/* Floating prompt indicating scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-10 flex flex-col items-center cursor-pointer pointer-events-none"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-gray-500 mb-2">Scroll To Explore</span>
        <div className="w-1 h-12 bg-gradient-to-b from-gray-500 to-transparent rounded-full animate-bounce" />
      </motion.div>
    </section>
  );
}
