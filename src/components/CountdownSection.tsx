import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Clock, Sparkles } from "lucide-react";

export default function CountdownSection() {
  // Target date: exactly 1 year from current date (June 24, 2027)
  const targetDate = new Date("2027-06-24T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isCompleted: false });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const timeUnits = [
    { label: "DAYS", value: timeLeft.days, gradient: "from-blue-500 to-indigo-500" },
    { label: "HOURS", value: timeLeft.hours, gradient: "from-purple-500 to-pink-500" },
    { label: "MINUTES", value: timeLeft.minutes, gradient: "from-pink-500 to-red-500" },
    { label: "SECONDS", value: timeLeft.seconds, gradient: "from-red-500 to-amber-500" },
  ];

  return (
    <section id="countdown-section" className="relative py-20 md:py-28 px-6 overflow-hidden">
      {/* Background lights and soft glowing circular outlines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/10 bg-blue-500/5 backdrop-blur-md text-[11px] font-mono tracking-widest text-blue-400 uppercase mb-4"
          >
            <Clock className="w-3.5 h-3.5" />
            Milestone Countdown
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-white"
          >
            Our 1-Year Anniversary
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base text-gray-400 mt-4 max-w-xl mx-auto font-light"
          >
            Marking every beautiful second as we march closer to celebrating one full year of love, laughter, and magical stories together.
          </motion.p>
        </div>

        {/* Sophisticated countdown timer layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-[24px] p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden group hover:border-white/15 transition-all duration-300"
            >
              {/* Top soft spotlight gradient */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/25 to-transparent opacity-50 group-hover:via-blue-500/50 transition-all duration-500" />
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent opacity-50" />

              {/* Glowing animated halo */}
              <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full group-hover:bg-blue-500/10 transition-all duration-500" />

              {/* Number Value */}
              <span className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-gradient select-none mb-2 md:mb-3">
                {String(unit.value).padStart(2, "0")}
              </span>

              {/* Label */}
              <span className="text-[10px] md:text-xs font-mono font-medium tracking-[0.2em] text-gray-500 group-hover:text-gray-300 transition-colors duration-300">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Dynamic target date text badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 text-center flex flex-col items-center gap-2"
        >
          <div className="text-xs text-gray-500 tracking-wider font-mono flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Target Celebration Date: <span className="text-white font-sans font-medium">June 24, 2027</span>
          </div>
          <span className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.2em]">
            every second with you is a lifelong memory
          </span>
        </motion.div>
      </div>
    </section>
  );
}
