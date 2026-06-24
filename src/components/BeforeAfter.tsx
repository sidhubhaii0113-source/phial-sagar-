import { motion } from "motion/react";
import { 
  Calendar, 
  MinusCircle, 
  Smartphone, 
  Moon, 
  MessageCircle, 
  Smile, 
  MessagesSquare, 
  Sparkles 
} from "lucide-react";

export default function BeforeAfter() {
  const beforeItems = [
    { text: "Ordinary days", desc: "A repetitive cycle of routine with nothing to look forward to.", icon: Calendar },
    { text: "No excitement", desc: "The days blended together, lacking color, vibrancy, and meaning.", icon: MinusCircle },
    { text: "Random scrolling", desc: "Mindless scrolling to fill the quiet, unoccupied hours of the day.", icon: Smartphone },
    { text: "Empty nights", desc: "Staring at the ceiling, wondering when life would feel complete.", icon: Moon },
  ];

  const afterItems = [
    { text: "Waiting for your messages", desc: "The sweet anticipation of seeing your name light up my lock screen.", icon: MessageCircle, accent: "text-blue-400 group-hover:scale-110 duration-300" },
    { text: "Smiling without reason", desc: "Catching myself smiling at my screen just thinking about you.", icon: Smile, accent: "text-emerald-400 group-hover:scale-110 duration-300" },
    { text: "Meaningful conversations", desc: "Deep talks that stretch into the early hours, feeling understood.", icon: MessagesSquare, accent: "text-purple-400 group-hover:scale-110 duration-300" },
    { text: "Better days", desc: "A heart full of warmth, purposeful moments, and a beautiful future.", icon: Sparkles, accent: "text-amber-400 group-hover:scale-110 duration-300" },
  ];

  return (
    <section id="before-after" className="relative min-h-screen py-24 md:py-32 px-6 overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-red-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-500 font-mono mb-3"
          >
            The Shift
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-white"
          >
            Before & After You
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-[1px] bg-blue-500/30 mx-auto mt-6"
          />
        </div>

        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          
          {/* Left Column: Before You (Monochromatic, Dim, Cold) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 rounded-[32px] glass p-8 md:p-12 shadow-2xl relative group overflow-hidden"
          >
            {/* Soft cold glow in corner */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-white/5 blur-3xl rounded-full" />

            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-6">
              <h3 className="text-xl md:text-2xl font-sans font-medium text-gray-400 tracking-wide">
                Before You
              </h3>
              <span className="text-xs text-gray-600 font-mono tracking-wider">0.0 (Pre-Pihul)</span>
            </div>

            <div className="flex flex-col gap-6">
              {beforeItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 0.7, y: 0 }}
                    whileHover={{ opacity: 1, x: 5 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-4 transition-all duration-300"
                  >
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-gray-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-sans font-medium text-gray-300 mb-1">
                        {item.text}
                      </h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: After You (Vibrant, Warm, Glowing) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 rounded-[32px] glass p-8 md:p-12 shadow-[0_0_50px_rgba(0,113,227,0.03)] relative overflow-hidden group"
          >
            {/* Apple Blue warm glowing spotlight */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
            <div className="absolute top-0 right-0 w-1.5 h-12 bg-blue-500/80 rounded-l-full" />

            <div className="flex items-center justify-between mb-4 border-b border-blue-500/10 pb-6">
              <h3 className="text-xl md:text-2xl font-sans font-medium text-white tracking-wide flex items-center gap-2">
                After You <span className="text-blue-400">⚡</span>
              </h3>
              <span className="text-xs text-blue-500 font-mono font-medium tracking-wider">1.0 (The Present)</span>
            </div>

            <div className="flex flex-col gap-6">
              {afterItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ x: 6 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className="flex items-start gap-4 group cursor-pointer transition-all duration-300"
                  >
                    <div className={`p-2.5 rounded-xl bg-blue-500/[0.05] border border-blue-500/10 shadow-[0_0_15px_rgba(0,113,227,0.05)]`}>
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-sans font-semibold text-white mb-1 tracking-wide group-hover:text-blue-300 transition-colors duration-300">
                        {item.text}
                      </h4>
                      <p className="text-xs text-gray-400 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
