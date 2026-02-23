import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";

const levelColors: Record<number, string> = {
  1: "bg-aura-success text-primary-foreground",
  2: "bg-aura-warning text-foreground",
  3: "bg-primary text-primary-foreground",
};

const levelLabels: Record<number, string> = {
  1: "Mild Support Needed",
  2: "Moderate Support Needed",
  3: "Substantial Support Needed",
};

const Results = () => {
  const { profile } = useAura();
  const navigate = useNavigate();
  const result = profile?.assessmentResult;
  const childName = profile?.childName || "Your child";

  if (!result) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl font-bold text-foreground">No results yet</p>
          <button onClick={() => navigate("/parent-form")} className="aura-btn-primary">Take Assessment</button>
        </div>
      </div>
    );
  }

  const scores = [
    { label: "Communication", emoji: "🗣️", value: result.communicationScore },
    { label: "Emotion Recognition", emoji: "😊", value: result.emotionScore },
    { label: "Sensory Sensitivity", emoji: "🎧", value: result.sensoryScore },
    { label: "Attention & Pattern", emoji: "🧩", value: result.attentionScore },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6" style={{ animation: "fade-up 0.6s ease-out forwards" }}>
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-foreground text-center">
          {childName}'s profile is ready 💜
        </h1>

        {/* Level badge */}
        <div className="flex justify-center">
          <div className={`${levelColors[result.level]} w-40 h-40 rounded-full flex flex-col items-center justify-center shadow-aura`}>
            <span className="text-sm font-bold opacity-80">Support Level</span>
            <span className="text-5xl font-extrabold">{result.level}</span>
            <span className="text-xs font-bold opacity-80">{levelLabels[result.level]}</span>
          </div>
        </div>

        {/* Score bars */}
        <div className="space-y-4">
          {scores.map((s) => (
            <div key={s.label} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-foreground">{s.emoji} {s.label}</span>
                <span className="text-sm font-bold text-primary">{s.value}%</span>
              </div>
              <div className="aura-progress-bar">
                <div className="aura-progress-fill" style={{ width: `${s.value}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* AI Summary */}
        <div className="aura-card border-2 border-accent/30 space-y-2">
          <h3 className="text-sm font-extrabold text-accent flex items-center gap-2">🤖 AI Summary</h3>
          <p className="text-foreground font-medium leading-relaxed">{result.gptSummary}</p>
        </div>

        {/* Weak areas */}
        <div className="flex flex-wrap gap-2">
          {result.weakAreas.map((w) => (
            <span key={w} className="bg-primary/15 text-primary rounded-full px-4 py-1.5 text-sm font-bold">
              Needs focus: {w}
            </span>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          ⚕️ This is a supportive screening tool, not a medical diagnosis. Please consult a specialist for clinical assessment.
        </p>

        {/* CTA */}
        <button onClick={() => navigate("/child")} className="aura-btn-accent w-full">
          Begin {childName}'s Journey → 🚀
        </button>
      </div>
    </div>
  );
};

export default Results;
