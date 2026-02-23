import { useState } from "react";
import { useAura } from "@/contexts/AuraContext";
import ChildBottomNav from "@/components/ChildBottomNav";

const learningModules = [
  { emoji: "😊", title: "Emotion Learning", color: "bg-aura-warning/20" },
  { emoji: "🏠", title: "Daily Life Skills", color: "bg-aura-success/20" },
  { emoji: "🗣️", title: "Communication", color: "bg-primary/20" },
  { emoji: "🔷", title: "Patterns & Shapes", color: "bg-aura-info/20" },
  { emoji: "🔤", title: "Letters & Numbers", color: "bg-accent/20" },
];

const sampleTasks = [
  { question: "Which face is HAPPY?", options: ["😊", "😢", "😠"], correct: 0 },
  { question: "Find the CIRCLE", options: ["🔷", "⬛", "🔴"], correct: 2 },
  { question: "Which is a DOG?", options: ["🐱", "🐶", "🐟"], correct: 1 },
];

const LearningGames = () => {
  const { profile } = useAura();
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [taskIndex, setTaskIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const [answered, setAnswered] = useState<number | null>(null);

  const handleAnswer = (index: number) => {
    setAnswered(index);
    const isCorrect = index === sampleTasks[taskIndex].correct;
    if (isCorrect) setScore(score + 1);

    setTimeout(() => {
      if ((taskIndex + 1) % 5 === 0 || taskIndex === sampleTasks.length - 1) {
        setShowReward(true);
        setTimeout(() => {
          setShowReward(false);
          if (taskIndex < sampleTasks.length - 1) {
            setTaskIndex(taskIndex + 1);
            setAnswered(null);
          } else {
            setSelectedModule(null);
            setTaskIndex(0);
            setScore(0);
          }
        }, 2000);
      } else {
        setTaskIndex(taskIndex + 1);
        setAnswered(null);
      }
    }, 800);
  };

  if (showReward) {
    return (
      <div className="min-h-[calc(100vh-64px)] pb-20 flex items-center justify-center">
        <div className="text-center space-y-4" style={{ animation: "fade-up 0.5s ease-out forwards" }}>
          <span className="text-8xl block" style={{ animation: "star-burst 0.6s ease-out forwards" }}>🌟</span>
          <h2 className="text-3xl font-extrabold text-foreground">You're doing amazing!</h2>
          <p className="text-xl text-primary font-bold">Score: {score} ⭐</p>
        </div>
        <ChildBottomNav />
      </div>
    );
  }

  if (selectedModule === null) {
    return (
      <div className="min-h-[calc(100vh-64px)] pb-20 px-4 py-8">
        <div className="max-w-lg mx-auto space-y-6">
          <h1 className="text-2xl font-extrabold text-foreground text-center">🧩 Choose a game!</h1>
          <div className="grid grid-cols-2 gap-4">
            {learningModules.map((m, i) => (
              <button
                key={m.title}
                onClick={() => setSelectedModule(i)}
                className={`aura-card ${m.color} flex flex-col items-center gap-3 !p-6 cursor-pointer border-2 border-transparent hover:border-primary transition-all duration-300`}
                style={{ animation: `fade-up 0.4s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
              >
                <span className="text-5xl">{m.emoji}</span>
                <span className="text-sm font-extrabold text-foreground text-center">{m.title}</span>
              </button>
            ))}
          </div>
        </div>
        <ChildBottomNav />
      </div>
    );
  }

  const task = sampleTasks[taskIndex];

  return (
    <div className="min-h-[calc(100vh-64px)] pb-20 px-4 py-8">
      <div className="max-w-lg mx-auto space-y-6" style={{ animation: "fade-up 0.4s ease-out forwards" }}>
        <div className="flex justify-between items-center">
          <button onClick={() => { setSelectedModule(null); setTaskIndex(0); }} className="text-sm font-bold text-primary">← Back</button>
          <span className="text-sm font-bold text-muted-foreground">⭐ {score}</span>
        </div>

        <h2 className="text-2xl font-extrabold text-foreground text-center">{task.question}</h2>

        <div className="grid grid-cols-3 gap-4">
          {task.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => answered === null && handleAnswer(i)}
              className={`aura-card !p-6 flex items-center justify-center cursor-pointer border-2 transition-all duration-300 ${
                answered === i
                  ? i === task.correct
                    ? "border-aura-success bg-aura-success/20"
                    : "border-destructive bg-destructive/10"
                  : "border-transparent hover:border-primary"
              }`}
            >
              <span className="text-5xl">{opt}</span>
            </button>
          ))}
        </div>
      </div>
      <ChildBottomNav />
    </div>
  );
};

export default LearningGames;
