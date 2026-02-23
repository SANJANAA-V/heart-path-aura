import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";
import { Brain, Heart } from "lucide-react";

const messages = [
  "Understanding communication patterns...",
  "Analysing sensory responses...",
  "Identifying learning strengths...",
  "Personalizing your child's journey...",
  "Almost ready...",
];

const Analysis = () => {
  const navigate = useNavigate();
  const { profile, setProfile } = useAura();
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2500);

    // Simulate scoring after 8 seconds
    const timer = setTimeout(() => {
      // Generate mock scores based on parent form answers
      const scoreMap: Record<string, number> = {
        full: 9, few: 5, none: 2,
        always: 9, sometimes: 5, rarely: 2,
        strict: 3, flexible: 8,
        upset: 2, mild: 5, none_s: 9,
        often: 9, alone: 2,
        yes: 3, no: 8, unsure: 5,
      };

      const communicationScore = (scoreMap[profile?.speech || "few"] || 5);
      const emotionScore = Math.round(4 + Math.random() * 4);
      const sensoryScore = (scoreMap[profile?.sound || "mild"] || 5);
      const attentionScore = Math.round(5 + Math.random() * 3);

      const total = communicationScore + emotionScore + sensoryScore + attentionScore;
      const level = total >= 28 ? 1 : total >= 15 ? 2 : 3;

      const weakAreas: string[] = [];
      if (sensoryScore <= 4) weakAreas.push("Sensory Support 🎧");
      if (communicationScore <= 4) weakAreas.push("Communication 🗣️");
      if (emotionScore <= 4) weakAreas.push("Emotion Recognition 😊");
      if (attentionScore <= 4) weakAreas.push("Attention & Patterns 🧩");
      if (weakAreas.length === 0) weakAreas.push("Keep building strengths! 💪");

      const summaries = [
        `${profile?.childName || "Your child"} shows a wonderful capacity for engagement. We noticed some areas where targeted support could help, particularly in sensory processing and social communication. With consistent, gentle practice, progress is very achievable.`,
        `Based on our assessment, ${profile?.childName || "your child"} demonstrates strong attention patterns and curiosity. There are opportunities to strengthen emotional recognition and communication skills through playful, daily activities.`,
        `${profile?.childName || "Your child"} responded positively to our activities! We identified some areas where additional support may be helpful. The personalized learning path we've created focuses on building confidence and skills at a comfortable pace.`,
      ];

      if (profile) {
        setProfile({
          ...profile,
          assessmentResult: {
            level,
            emotionScore: emotionScore * 10,
            communicationScore: communicationScore * 10,
            sensoryScore: sensoryScore * 10,
            attentionScore: attentionScore * 10,
            gptSummary: summaries[Math.floor(Math.random() * summaries.length)],
            weakAreas,
          },
        });
      }
      navigate("/results");
    }, 8000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-8" style={{ animation: "fade-up 0.8s ease-out forwards" }}>
        {/* Spinning brain + heart */}
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 flex items-center justify-center" style={{ animation: "spin-slow 8s linear infinite" }}>
            <Brain className="w-16 h-16 text-primary" />
          </div>
          <div className="absolute bottom-0 right-0">
            <Heart className="w-8 h-8 text-accent" style={{ animation: "gentle-pulse 2s ease-in-out infinite" }} />
          </div>
        </div>

        {/* Rotating message */}
        <p
          key={msgIndex}
          className="text-xl font-bold text-foreground"
          style={{ animation: "fade-up 0.5s ease-out forwards" }}
        >
          {messages[msgIndex]}
        </p>

        <div className="aura-progress-bar w-64 mx-auto">
          <div
            className="aura-progress-fill"
            style={{
              width: `${Math.min(100, (msgIndex + 1) * 20)}%`,
              transition: "width 2s ease-out",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Analysis;
