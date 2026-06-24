import { motion } from "motion/react";
import { Quote } from "lucide-react";

export default function LetterSection() {
  return (
    <section id="letter-section" className="relative py-24 md:py-32 px-6">
      {/* Absolute glow element centered under the letter */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-500 font-mono mb-3"
          >
            A Message From My Heart
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-white"
          >
            A Letter For Pihul
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-[1px] bg-red-500/20 mx-auto mt-6"
          />
        </div>

        {/* Large centered premium card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] glass p-8 md:p-16 shadow-[0_40px_120px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Subtle water-mark style overlay */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/[0.01] rounded-full blur-2xl" />
          
          {/* Beautiful Quote Icon */}
          <div className="absolute top-8 left-8 text-white/[0.03] pointer-events-none">
            <Quote className="w-24 h-24 stroke-[0.8]" />
          </div>

          <div className="relative z-10 font-sans flex flex-col gap-6 md:gap-8 text-gray-300 font-light leading-relaxed tracking-wide select-none">
            
            {/* Salutation */}
            <h3 className="text-xl md:text-2xl font-sans font-medium text-white tracking-tight mb-2">
              My Dearest Pihul,
            </h3>

            {/* Paragraphs */}
            <p className="text-sm md:text-base text-balance">
              There are moments in life that are so quiet, yet they define everything that comes after. Meeting you was one of those moments. I didn't realize it immediately, but from the second you stepped into my universe, you started painting my world with colors I didn't even know existed.
            </p>

            <p className="text-sm md:text-base text-balance">
              You are the most beautiful combination of kindness, intelligence, and grace. Your laughter is my favorite melody, your voice is my peaceful sanctuary, and your happiness is the highest priority of my life. The way you care for people, your warmth, and your endless empathy leave me in complete awe of who you are.
            </p>

            <blockquote className="border-l-2 border-blue-500/30 pl-4 py-1 my-2 text-white italic text-base md:text-lg font-serif tracking-wide bg-blue-500/[0.01] rounded-r-lg">
              "In a world of temporary things, you are my absolute favorite forever."
            </blockquote>

            <p className="text-sm md:text-base text-balance">
              I want to thank you. Thank you for listening to my stories, for laughing at my stupid jokes, for sharing your dreams with me, and for simply being you. With you, I don't have to pretend. I don't have to wear a mask. You accept me exactly as I am, and in doing so, you make me want to become the absolute best version of myself.
            </p>

            <p className="text-sm md:text-base text-balance">
              No matter where life leads us, no matter the distance or the challenges that come our way, I promise to always stand by you, to cherish you, and to love you. You are my home, Pihul.
            </p>

            {/* Signature Block */}
            <div className="mt-6 md:mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="text-[11px] font-mono text-gray-500 tracking-widest uppercase">
                With all my love and devotion,
              </div>
              
              <div className="flex flex-col items-end">
                <span className="font-serif italic text-2xl md:text-3xl text-white tracking-wide font-medium select-none text-right">
                  Sudhanshu Jha
                </span>
                <span className="text-[10px] font-mono text-blue-500 mt-1 tracking-wider">
                  Always & Forever
                </span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
