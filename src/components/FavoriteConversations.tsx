import { motion } from "motion/react";
import { Send, Phone, Video, Info } from "lucide-react";

export default function FavoriteConversations() {
  const conversation = [
    {
      id: "m1",
      sender: "sudhanshu",
      text: "You have this magical ability to make even the most ordinary days feel like a movie scene. ✨",
      time: "10:14 PM"
    },
    {
      id: "m2",
      sender: "pihul",
      text: "Stop, you are making me blush so hard right now! 🙈 But honestly... you make me feel so incredibly special too.",
      time: "10:15 PM"
    },
    {
      id: "m3",
      sender: "sudhanshu",
      text: "Do you know what my absolute favorite time of the entire day is? 🌙",
      time: "11:21 PM"
    },
    {
      id: "m4",
      sender: "pihul",
      text: "When?? Tell me! 😮",
      time: "11:22 PM"
    },
    {
      id: "m5",
      sender: "sudhanshu",
      text: "The late nights when it's just you and me. Talking about everything and absolutely nothing at all, while the whole world is fast asleep.",
      time: "11:24 PM"
    },
    {
      id: "m6",
      sender: "pihul",
      text: "I was literally thinking the exact same thing. I'm so incredibly glad our paths crossed. You're my favorite person in the universe. ❤️",
      time: "11:26 PM"
    },
    {
      id: "m7",
      sender: "sudhanshu",
      text: "And you are my entire world, Pihul. Always. ♾️",
      time: "11:27 PM"
    }
  ];

  return (
    <section id="conversations-section" className="relative py-24 md:py-32 px-6 overflow-hidden">
      {/* Soft blue glowing backlights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-purple-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-500 font-mono mb-3"
          >
            Favorite Conversations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl font-sans font-medium tracking-tight text-white"
          >
            Our Shared Universe
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base text-gray-400 mt-4 max-w-lg mx-auto font-light"
          >
            A glassmorphic capture of those little digital bubbles that carry our biggest feelings.
          </motion.p>
        </div>

        {/* Premium iMessage Chat Box container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[32px] glass shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Header of Chat */}
          <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Profile Avatar with soft glowing halo */}
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-sans font-semibold text-white text-sm shadow-[0_0_15px_rgba(0,113,227,0.3)]">
                PS
                {/* Active Indicator dot */}
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0c0c0e]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white tracking-wide flex items-center gap-1.5">
                  Pihul Sagar <span className="text-red-500 text-xs">❤️</span>
                </div>
                <span className="text-[10px] font-mono text-gray-500 block">iMessage • Online</span>
              </div>
            </div>

            {/* Simulated Apple-style chat controls */}
            <div className="flex items-center gap-4 text-gray-400">
              <button className="hover:text-blue-400 transition-colors cursor-pointer" title="Audio Call">
                <Phone className="w-4 h-4 stroke-[1.8]" />
              </button>
              <button className="hover:text-blue-400 transition-colors cursor-pointer" title="FaceTime">
                <Video className="w-4.5 h-4.5 stroke-[1.8]" />
              </button>
              <button className="hover:text-blue-400 transition-colors cursor-pointer" title="Info">
                <Info className="w-4.5 h-4.5 stroke-[1.8]" />
              </button>
            </div>
          </div>

          {/* Conversation Bubbles Container */}
          <div className="p-6 md:p-8 flex flex-col gap-6 max-h-[650px] overflow-y-auto select-none scrollbar-thin scrollbar-thumb-white/10">
            {conversation.map((msg, index) => {
              const isSudhanshu = msg.sender === "sudhanshu";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: isSudhanshu ? 30 : -30, y: 15 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col max-w-[80%] md:max-w-[70%] ${
                    isSudhanshu ? "self-end items-end" : "self-start items-start"
                  }`}
                >
                  {/* Sender Name */}
                  <span className="text-[10px] font-mono text-gray-500 mb-1.5 px-1 tracking-wider">
                    {isSudhanshu ? "Me" : "Pihul"}
                  </span>

                  {/* Message Bubble */}
                  <div
                    className={`relative px-5 py-3.5 rounded-[22px] text-xs md:text-sm leading-relaxed tracking-wide shadow-md ${
                      isSudhanshu
                        ? "bg-[#0071E3] text-white rounded-tr-none shadow-[0_4px_20px_rgba(0,113,227,0.25)] border border-blue-400/20"
                        : "bg-white/[0.04] text-gray-100 rounded-tl-none border border-white/5 backdrop-blur-md"
                    }`}
                  >
                    {msg.text}

                    {/* Bubble tail element can be simulated or simplified for elegant geometry */}
                    {isSudhanshu ? (
                      <div className="absolute right-0 top-0 -mr-1.5 w-3 h-3 bg-[#0071E3] clip-path-tail-right" style={{ display: 'none' }} />
                    ) : (
                      <div className="absolute left-0 top-0 -ml-1.5 w-3 h-3 bg-white/[0.04]" style={{ display: 'none' }} />
                    )}
                  </div>

                  {/* Timestamp */}
                  <span className="text-[9px] font-mono text-gray-600 mt-1.5 px-1 tracking-wide">
                    {msg.time}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Simulated Apple-style Input Bar at bottom */}
          <div className="p-4 md:p-6 border-t border-white/5 bg-white/[0.01] flex items-center gap-3">
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-full px-5 py-2.5 flex items-center justify-between text-gray-500 text-xs md:text-sm">
              <span className="text-gray-500 font-light italic">iMessage</span>
              <div className="flex items-center gap-2">
                {/* Simulated mic or audio icon */}
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] text-blue-400 font-mono tracking-wider font-semibold">Live</span>
              </div>
            </div>
            <button className="p-3 rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-500 active:scale-95 transition-all cursor-pointer">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
