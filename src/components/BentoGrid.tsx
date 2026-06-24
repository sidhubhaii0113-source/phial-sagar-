import { motion } from "motion/react";
import { 
  Heart, 
  MessageCircle, 
  Sparkles, 
  Moon, 
  Compass, 
  Layers 
} from "lucide-react";

export default function BentoGrid() {
  const cards = [
    {
      id: "smile",
      title: "Your Smile",
      subtitle: "The light of my days",
      description: "It has this effortless warmth that can instantly melt away the heaviest of my worries and brighten the entire world.",
      icon: Heart,
      span: "lg:col-span-1",
      height: "h-[320px]",
      interactiveElement: (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          {/* Pulsing smooth radial glow */}
          <div className="w-24 h-24 rounded-full bg-red-500/10 blur-xl animate-pulse" />
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="p-4 rounded-full bg-red-500/5 border border-red-500/15"
          >
            <Heart className="w-8 h-8 text-red-400 fill-red-400/20" />
          </motion.div>
        </div>
      )
    },
    {
      id: "personality",
      title: "Your Personality",
      subtitle: "Beautiful, pure, and rare",
      description: "An incredible blend of intelligence, playfulness, and pure grace. You carry yourself with a gentle confidence that inspires everyone around you.",
      icon: Compass,
      span: "lg:col-span-2",
      height: "h-[320px]",
      interactiveElement: (
        <div className="absolute right-6 bottom-6 top-12 left-1/2 hidden md:flex flex-col gap-3 justify-center pl-6 border-l border-white/5 pointer-events-none">
          <span className="text-[11px] font-mono text-blue-400 uppercase tracking-widest">Traits of Pihul</span>
          <div className="flex flex-wrap gap-2">
            {["Graceful", "Empathetic", "Incredibly Smart", "Hilarious", "Deep Listener", "Warm-hearted"].map((trait, i) => (
              <motion.span
                key={trait}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="px-3 py-1 text-xs rounded-full bg-white/[0.03] border border-white/10 text-white font-medium"
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "messages",
      title: "Your Messages",
      subtitle: "Lock screen magic",
      description: "Every alert from you starts a countdown of smiles. Getting a text from you is still my favorite notification of the day.",
      icon: MessageCircle,
      span: "lg:col-span-1",
      height: "h-[320px]",
      interactiveElement: (
        <div className="absolute inset-x-6 bottom-4 flex flex-col gap-2 pointer-events-none">
          <div className="self-end px-3 py-1.5 rounded-2xl rounded-tr-none bg-blue-600/20 border border-blue-500/30 text-[11px] text-white backdrop-blur-sm shadow-md animate-bounce">
            Hey Sudhanshu! ❤️
          </div>
          <div className="self-start px-3 py-1.5 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-[11px] text-gray-300 backdrop-blur-sm shadow-md">
            Pihul, you just made my day...
          </div>
        </div>
      )
    },
    {
      id: "kindness",
      title: "Your Kindness",
      subtitle: "A gentle touch in a loud world",
      description: "The way you care for people, your infinite empathy, and how you speak with so much respect. You are a truly gentle soul.",
      icon: Sparkles,
      span: "lg:col-span-1",
      height: "h-[320px]",
      interactiveElement: (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute w-28 h-28 rounded-full bg-purple-500/5 blur-2xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="text-purple-400"
          >
            <Sparkles className="w-12 h-12 stroke-[1.2]" />
          </motion.div>
        </div>
      )
    },
    {
      id: "talks",
      title: "Late Night Talks",
      subtitle: "When the universe quietens",
      description: "Our conversations at 2 AM feel like another dimension. It's when we strip away the noise of the world and just belong to each other's thoughts.",
      icon: Moon,
      span: "lg:col-span-2",
      height: "h-[320px]",
      interactiveElement: (
        <div className="absolute right-8 bottom-4 top-12 left-1/2 hidden md:flex items-center justify-center pointer-events-none">
          <div className="relative w-40 h-40 rounded-full border border-white/5 bg-gradient-to-b from-blue-950/10 to-transparent flex items-center justify-center">
            <div className="absolute w-20 h-20 rounded-full bg-indigo-950/20 blur-xl" />
            <Moon className="w-10 h-10 text-indigo-300 animate-pulse fill-indigo-300/10" />
            
            {/* Little orbit dots representing stars */}
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${20 + Math.random() * 60}%`,
                  opacity: Math.random() * 0.8 + 0.2
                }}
              />
            ))}
          </div>
        </div>
      )
    },
    {
      id: "everything",
      title: "Everything About You",
      subtitle: "An absolute masterpiece",
      description: "From the sound of your laughter to the way you express your dreams. There is no version of this universe where I wouldn't choose you.",
      icon: Layers,
      span: "lg:col-span-3",
      height: "h-[280px] md:h-[260px]",
      interactiveElement: null
    }
  ];

  return (
    <section id="bento-grid-section" className="relative py-24 md:py-32 px-6">
      {/* Absolute Glow Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[700px] h-[400px] md:h-[700px] bg-blue-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-500 font-mono mb-3"
          >
            Aesthetic Details
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-white"
          >
            Things I Love About You
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base text-gray-400 mt-4 max-w-xl mx-auto font-light"
          >
            Every single attribute, detail, and spark that makes you the wonderful person you are.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`group relative ${card.span} ${card.height} rounded-[32px] glass p-8 flex flex-col justify-between overflow-hidden shadow-xl transition-all duration-300`}
              >
                {/* Highlight/glowing border line on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Background soft glow on card hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card Content */}
                <div className="max-w-[75%] md:max-w-[65%] z-10 flex flex-col justify-start">
                  <div className="p-2.5 w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 text-white mb-5 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-500 tracking-wider block mb-1">
                      {card.subtitle}
                    </span>
                    <h3 className="text-xl font-sans font-medium text-white tracking-tight mb-3">
                      {card.title}
                    </h3>
                  </div>
                </div>

                {/* Absolute element illustration for Apple-design depth */}
                {card.interactiveElement}

                {/* Bottom text description */}
                <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-[85%] z-10 mt-auto select-none">
                  {card.description}
                </p>

                {/* Tiny Apple style index */}
                <span className="absolute top-8 right-8 text-[10px] font-mono text-gray-600 group-hover:text-gray-400 transition-colors duration-300">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
