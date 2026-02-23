import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";

type GameId = "face" | "pattern" | "want" | "calm";

interface GameResult {
  correct?: number;
  total?: number;
  responseTime?: number;
  tapped?: string;
}

const EMOTIONS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😢", label: "Sad" },
  { emoji: "😠", label: "Angry" },
  { emoji: "😨", label: "Scared" },
];

const PATTERNS = [
  ["🔴", "🔵", "🔴"],
  ["🔵", "🔴", "🔵", "🔴"],
  ["🔴", "🔴", "🔵", "🔵", "🔴"],
];

const NEEDS = [
  { emoji: "🍎", label: "Food" },
  { emoji: "💧", label: "Water" },
  { emoji: "😴", label: "Sleep" },
  { emoji: "🎮", label: "Play" },
  { emoji: "🤗", label: "Hug" },
  { emoji: "🚽", label: "Toilet" },
];

const Games = () => {
  const navigate = useNavigate();
  const { profile } = useAura();
  const [currentGame, setCurrentGame] = useState<GameId>("face");
  const [gameResults, setGameResults] = useState<Record<string, GameResult>>({});
  const [showStar, setShowStar] = useState(false);
  const [showShake, setShowShake] = useState(false);

  // Game 1 state
  const [faceRound, setFaceRound] = useState(0);
  const [faceTarget, setFaceTarget] = useState(0);
  const [faceScore, setFaceScore] = useState(0);

  // Game 2 state
  const [patternRound, setPatternRound] = useState(0);
  const [patternInput, setPatternInput] = useState<string[]>([]);
  const [patternScore, setPatternScore] = useState(0);

  // Game 3 state
  const [wantRound, setWantRound] = useState(0);
  const [wantTapped, setWantTapped] = useState<string[]>([]);

  // Game 4 state
  const [calmPhase, setCalmPhase] = useState<"calm" | "flash" | "done">("calm");

  // Audio refs for Calm or Chaos
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopAllAudio = useCallback(() => {
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  }, []);

  const playCalmMusic = useCallback(() => {
    stopAllAudio();
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;
    // Gentle C-major arpeggio: C4, E4, G4, C5
    const freqs = [261.6, 329.6, 392.0, 523.3];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.6;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.4);
      gain.gain.linearRampToValueAtTime(0.04, t + 1.2);
      gain.gain.linearRampToValueAtTime(0, t + 2.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.5);
    });
  }, [stopAllAudio]);

  const playChaosSound = useCallback(() => {
    stopAllAudio();
    const ctx = new AudioContext();
    audioCtxRef.current = ctx;
    // Rapid discordant square-wave blasts
    const freqs = [880, 550, 770, 440, 660, 330, 990];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.18;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }, [stopAllAudio]);

  // Stop audio on unmount
  useEffect(() => () => stopAllAudio(), [stopAllAudio]);

  const games: { id: GameId; label: string; emoji: string }[] = [
    { id: "face", label: "Find the Face", emoji: "😊" },
    { id: "pattern", label: "Copy Me", emoji: "🔴" },
    { id: "want", label: "What Do You Want", emoji: "🍎" },
    { id: "calm", label: "Calm or Chaos", emoji: "🎵" },
  ];

  const gameIndex = games.findIndex((g) => g.id === currentGame);

  useEffect(() => {
    setFaceTarget(Math.floor(Math.random() * 4));
  }, [faceRound]);

  const triggerStar = () => {
    setShowStar(true);
    setTimeout(() => setShowStar(false), 800);
  };

  const triggerShake = () => {
    setShowShake(true);
    setTimeout(() => setShowShake(false), 500);
  };

  const nextGame = useCallback((gId: GameId, result: GameResult) => {
    const newResults = { ...gameResults, [gId]: result };
    setGameResults(newResults);
    const idx = games.findIndex((g) => g.id === gId);
    if (idx < games.length - 1) {
      setCurrentGame(games[idx + 1].id);
    } else {
      // All games done
      localStorage.setItem("aura-game-results", JSON.stringify(newResults));
      navigate("/analysis");
    }
  }, [gameResults, navigate]);

  // Game 1: Find the Face
  const handleFaceTap = (index: number) => {
    if (index === faceTarget) {
      triggerStar();
      const newScore = faceScore + 1;
      setFaceScore(newScore);
      if (faceRound >= 2) {
        nextGame("face", { correct: newScore, total: 3, responseTime: 1200 });
      } else {
        setTimeout(() => setFaceRound(faceRound + 1), 600);
      }
    } else {
      triggerShake();
    }
  };

  // Game 2: Copy Me
  const handlePatternTap = (color: string) => {
    const newInput = [...patternInput, color];
    setPatternInput(newInput);
    const target = PATTERNS[patternRound];
    if (newInput.length === target.length) {
      const correct = newInput.every((c, i) => c === target[i]);
      if (correct) {
        triggerStar();
        setPatternScore(patternScore + 1);
      } else {
        triggerShake();
      }
      if (patternRound >= 2) {
        nextGame("pattern", { correct: patternScore + (correct ? 1 : 0), total: 3, responseTime: 2000 });
      } else {
        setTimeout(() => {
          setPatternRound(patternRound + 1);
          setPatternInput([]);
        }, 600);
      }
    }
  };

  // Game 3: What do you want
  const handleWantTap = (label: string) => {
    triggerStar();
    const newTapped = [...wantTapped, label];
    setWantTapped(newTapped);
    if (wantRound >= 1) {
      nextGame("want", { tapped: newTapped.join(","), responseTime: 1500 });
    } else {
      setTimeout(() => setWantRound(wantRound + 1), 600);
    }
  };

  // Game 4: Calm or Chaos
  useEffect(() => {
    if (currentGame === "calm") {
      setCalmPhase("calm");
      playCalmMusic();
      const timer1 = setTimeout(() => {
        setCalmPhase("flash");
        playChaosSound();
      }, 5000);
      const timer2 = setTimeout(() => {
        stopAllAudio();
        setCalmPhase("done");
        setTimeout(() => nextGame("calm", { responseTime: 1000 }), 2000);
      }, 6500);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        stopAllAudio();
      };
    }
  }, [currentGame, playCalmMusic, playChaosSound, stopAllAudio]);

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-extrabold text-foreground">Let's play some fun games! 🎮</h1>
          {/* Progress dots */}
          <div className="flex justify-center gap-3">
            {games.map((g, i) => (
              <div
                key={g.id}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  i <= gameIndex ? "bg-primary scale-110" : "bg-secondary"
                }`}
              />
            ))}
          </div>
          <p className="text-muted-foreground font-semibold">
            {games[gameIndex].emoji} {games[gameIndex].label}
          </p>
        </div>

        {/* Star burst overlay */}
        {showStar && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <span className="text-8xl" style={{ animation: "star-burst 0.6s ease-out forwards" }}>⭐</span>
          </div>
        )}

        {/* Game content */}
        <div className={`${showShake ? "animate-gentle-shake" : ""}`} style={{ animation: "fade-up 0.4s ease-out forwards" }}>
          {/* Game 1: Find the Face */}
          {currentGame === "face" && (
            <div className="space-y-4">
              <p className="text-center text-lg font-bold text-foreground">
                Tap the <span className="text-primary">{EMOTIONS[faceTarget].label}</span> face! (Round {faceRound + 1}/3)
              </p>
              <div className="grid grid-cols-2 gap-4">
                {EMOTIONS.map((e, i) => (
                  <button
                    key={e.label}
                    onClick={() => handleFaceTap(i)}
                    className="aura-card !p-8 flex flex-col items-center gap-2 cursor-pointer hover:border-primary border-2 border-transparent transition-all duration-300"
                  >
                    <span className="text-6xl">{e.emoji}</span>
                    <span className="text-sm font-bold text-muted-foreground">{e.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Game 2: Copy Me */}
          {currentGame === "pattern" && (
            <div className="space-y-6">
              <p className="text-center text-lg font-bold text-foreground">
                Copy this pattern! (Round {patternRound + 1}/3)
              </p>
              {/* Target pattern */}
              <div className="flex justify-center gap-3">
                {PATTERNS[patternRound].map((c, i) => (
                  <span key={i} className="text-4xl">{c}</span>
                ))}
              </div>
              {/* Input display */}
              <div className="flex justify-center gap-3 min-h-[48px]">
                {patternInput.map((c, i) => (
                  <span key={i} className="text-4xl">{c}</span>
                ))}
                {Array.from({ length: PATTERNS[patternRound].length - patternInput.length }).map((_, i) => (
                  <span key={`empty-${i}`} className="text-4xl opacity-20">⬜</span>
                ))}
              </div>
              {/* Buttons */}
              <div className="flex justify-center gap-4">
                <button onClick={() => handlePatternTap("🔴")} className="aura-card !p-6 cursor-pointer hover:scale-105 transition-transform duration-300">
                  <span className="text-5xl">🔴</span>
                </button>
                <button onClick={() => handlePatternTap("🔵")} className="aura-card !p-6 cursor-pointer hover:scale-105 transition-transform duration-300">
                  <span className="text-5xl">🔵</span>
                </button>
              </div>
            </div>
          )}

          {/* Game 3: What Do You Want */}
          {currentGame === "want" && (
            <div className="space-y-4">
              <p className="text-center text-lg font-bold text-foreground">
                🎤 Show me what you need right now! (Round {wantRound + 1}/2)
              </p>
              <div className="grid grid-cols-3 gap-3">
                {NEEDS.map((n) => (
                  <button
                    key={n.label}
                    onClick={() => handleWantTap(n.label)}
                    className="aura-card !p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary border-2 border-transparent transition-all duration-300"
                  >
                    <span className="text-5xl">{n.emoji}</span>
                    <span className="text-xs font-bold text-muted-foreground">{n.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Game 4: Calm or Chaos */}
          {currentGame === "calm" && (
            <div className="space-y-4 text-center">
              {calmPhase === "calm" && (
                <div className="aura-card !p-12 space-y-4" style={{ animation: "gentle-pulse 3s ease-in-out infinite" }}>
                  <span className="text-6xl block">🎵</span>
                  <p className="text-xl font-bold text-foreground">Relax and listen...</p>
                  <p className="text-muted-foreground">Soft, calming music 🎶</p>
                </div>
              )}
              {calmPhase === "flash" && (
                <div className="aura-card !p-12 bg-aura-warning/20 space-y-4" style={{ animation: "gentle-shake 0.3s ease-in-out 4" }}>
                  <span className="text-6xl block">🔔</span>
                  <p className="text-xl font-bold text-foreground">Chaos! 🌪️</p>
                  <p className="text-muted-foreground">Did that feel different?</p>
                </div>
              )}
              {calmPhase === "done" && (
                <div className="aura-card !p-12 space-y-4" style={{ animation: "fade-up 0.5s ease-out forwards" }}>
                  <span className="text-6xl block">🌸</span>
                  <p className="text-xl font-bold text-foreground">You did great!</p>
                  <p className="text-muted-foreground">Loading results...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Games;
