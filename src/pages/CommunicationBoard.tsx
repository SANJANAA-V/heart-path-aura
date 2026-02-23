import { useState, useCallback } from "react";
import ChildBottomNav from "@/components/ChildBottomNav";

const categories = ["Needs", "Feelings", "Food", "Actions"];

const symbols: Record<string, { emoji: string; label: string }[]> = {
  Needs: [
    { emoji: "💧", label: "Water" },
    { emoji: "😴", label: "Sleep" },
    { emoji: "🚽", label: "Toilet" },
    { emoji: "🤗", label: "Hug" },
  ],
  Feelings: [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😠", label: "Angry" },
    { emoji: "😰", label: "Scared" },
  ],
  Food: [
    { emoji: "🍎", label: "Apple" },
    { emoji: "🍞", label: "Bread" },
    { emoji: "🥛", label: "Milk" },
    { emoji: "🍌", label: "Banana" },
  ],
  Actions: [
    { emoji: "▶️", label: "Play" },
    { emoji: "📚", label: "Learn" },
    { emoji: "🛑", label: "Stop" },
    { emoji: "✅", label: "Yes" },
  ],
};

const CommunicationBoard = () => {
  const [activeCategory, setActiveCategory] = useState("Needs");
  const [tappedSymbol, setTappedSymbol] = useState<string | null>(null);
  const [volume, setVolume] = useState(80);

  const speak = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.volume = volume / 100;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  }, [volume]);

  const handleTap = (label: string) => {
    setTappedSymbol(label);
    speak(label);
    setTimeout(() => setTappedSymbol(null), 600);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] pb-20 px-4 py-6">
      <div className="max-w-lg mx-auto space-y-4">
        <h1 className="text-2xl font-extrabold text-foreground text-center">🗣️ Communication Board</h1>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Symbol grid */}
        <div className="grid grid-cols-2 gap-3">
          {symbols[activeCategory]?.map((s) => (
            <button
              key={s.label}
              onClick={() => handleTap(s.label)}
              className={`aura-card !p-6 flex flex-col items-center gap-2 cursor-pointer border-2 transition-all duration-300 relative overflow-hidden ${
                tappedSymbol === s.label ? "border-primary scale-95" : "border-transparent"
              }`}
            >
              <span className="text-5xl">{s.emoji}</span>
              <span className="text-lg font-extrabold text-foreground">{s.label}</span>
              {tappedSymbol === s.label && (
                <div
                  className="absolute inset-0 bg-primary/10 rounded-2xl"
                  style={{ animation: "ripple 0.6s ease-out forwards" }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-muted-foreground">🔊 Volume</span>
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="flex-1 accent-primary"
          />
        </div>
      </div>
      <ChildBottomNav />
    </div>
  );
};

export default CommunicationBoard;
