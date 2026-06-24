import AmbientCanvas from "./components/AmbientCanvas";
import HeroSection from "./components/HeroSection";
import BeforeAfter from "./components/BeforeAfter";
import CountdownSection from "./components/CountdownSection";
import BentoGrid from "./components/BentoGrid";
import FavoriteConversations from "./components/FavoriteConversations";
import LetterSection from "./components/LetterSection";
import FinalReveal from "./components/FinalReveal";

export default function App() {
  const handleEnterClick = () => {
    const nextSection = document.getElementById("before-after");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="main-app-container" className="relative min-h-screen bg-black text-white selection:bg-blue-600/30 selection:text-blue-200">
      {/* 120FPS Interactive Ambient Stardust Canvas Background */}
      <AmbientCanvas />

      {/* Structured Content Layout */}
      <div className="relative z-10">
        {/* Section 1: Cinematic Hero */}
        <HeroSection onEnterClick={handleEnterClick} />

        {/* Section 2: Before & After You */}
        <BeforeAfter />

        {/* Section 2.5: 1-Year Anniversary Countdown */}
        <CountdownSection />

        {/* Section 3: Things I Love About You (Bento Grid) */}
        <BentoGrid />

        {/* Section 4: Favorite Conversations (iMessage bubbles) */}
        <FavoriteConversations />

        {/* Section 5: Letter Section */}
        <LetterSection />

        {/* Section 6: Final Reveal & Premium Footer */}
        <FinalReveal />
      </div>
    </div>
  );
}
