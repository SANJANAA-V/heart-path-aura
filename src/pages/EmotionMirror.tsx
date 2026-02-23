import { useState } from "react";
import ChildBottomNav from "@/components/ChildBottomNav";

const emotions = [
  { emoji: "😊", label: "Happy", color: "bg-aura-success/20" },
  { emoji: "😢", label: "Sad", color: "bg-aura-info/20" },
  { emoji: "😠", label: "Angry", color: "bg-destructive/20" },
  { emoji: "😨", label: "Scared", color: "bg-aura-warning/20" },
  { emoji: "😐", label: "Neutral", color: "bg-secondary" },
  { emoji: "🤗", label: "Loved", color: "bg-primary/20" },
];

const EmotionMirror = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [showStar, setShowStar] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleEmotionTap = (label: string) => {
    setSelectedEmotion(label);
    setHistory((prev) => [...prev.slice(-9), label]);

    // Simulate a "match" after a moment
    setTimeout(() => {
      setShowStar(true);
      setTimeout(() => setShowStar(false), 1000);
    }, 500);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] pb-20 px-4 py-6">
      <div className="max-w-lg mx-auto space-y-6">
        <h1 className="text-2xl font-extrabold text-foreground text-center">😊 Emotion Mirror</h1>

        {/* Camera placeholder */}
        <div className="aura-card !p-0 overflow-hidden aspect-video flex items-center justify-center bg-secondary relative">
          <div className="text-center space-y-2">
            <span className="text-6xl block">📷</span>
            <p className="text-sm font-bold text-muted-foreground">Camera view would appear here</p>
            <p className="text-xs text-muted-foreground">(Requires camera permission)</p>
          </div>
          {selectedEmotion && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card px-4 py-2 rounded-xl shadow-aura">
              <p className="text-lg font-extrabold text-foreground">
                You look {selectedEmotion}! {emotions.find((e) => e.label === selectedEmotion)?.emoji}
              </p>
            </div>
          )}
        </div>

        {/* Star overlay */}
        {showStar && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <span className="text-8xl" style={{ animation: "star-burst 0.6s ease-out forwards" }}>⭐</span>
          </div>
        )}

        {/* Teaching mode */}
        <div>
          <p className="text-sm font-bold text-muted-foreground mb-3 text-center">Try making this face:</p>
          <div className="grid grid-cols-3 gap-3">
            {emotions.map((e) => (
              <button
                key={e.label}
                onClick={() => handleEmotionTap(e.label)}
                className={`aura-card ${e.color} !p-4 flex flex-col items-center gap-1 cursor-pointer border-2 transition-all duration-300 ${
                  selectedEmotion === e.label ? "border-primary" : "border-transparent"
                }`}
              >
                <span className="text-4xl">{e.emoji}</span>
                <span className="text-xs font-bold text-foreground">{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div>
            <p className="text-sm font-bold text-muted-foreground mb-2">Recent emotions:</p>
            <div className="flex gap-2 flex-wrap">
              {history.map((h, i) => (
                <span key={i} className="text-2xl">{emotions.find((e) => e.label === h)?.emoji}</span>
              ))}
            </div>
          </div>
        )}
      </div>
      <ChildBottomNav />
    </div>
  );
};

export default EmotionMirror;
