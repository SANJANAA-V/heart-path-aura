import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";

interface Question {
  question: string;
  key: string;
  options: { emoji: string; label: string; value: string }[];
}

const ParentForm = () => {
  const { profile, setProfile } = useAura();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const childName = profile?.childName || "your child";

  const questions: Question[] = [
    {
      question: `How does ${childName} communicate?`,
      key: "speech",
      options: [
        { emoji: "💬", label: "Full sentences", value: "full" },
        { emoji: "🗣️", label: "A few words", value: "few" },
        { emoji: "🤐", label: "No speech yet", value: "none" },
      ],
    },
    {
      question: `Does ${childName} make eye contact?`,
      key: "eyeContact",
      options: [
        { emoji: "👀", label: "Always", value: "always" },
        { emoji: "🙂", label: "Sometimes", value: "sometimes" },
        { emoji: "😶", label: "Rarely", value: "rarely" },
      ],
    },
    {
      question: `Does ${childName} need strict daily routines?`,
      key: "routine",
      options: [
        { emoji: "✅", label: "Very strictly", value: "strict" },
        { emoji: "🤷", label: "Sometimes", value: "sometimes" },
        { emoji: "🚶", label: "Not really", value: "flexible" },
      ],
    },
    {
      question: `How does ${childName} react to loud sounds?`,
      key: "sound",
      options: [
        { emoji: "😰", label: "Gets very upset", value: "upset" },
        { emoji: "😟", label: "Mildly bothered", value: "mild" },
        { emoji: "😐", label: "No reaction", value: "none" },
      ],
    },
    {
      question: `Does ${childName} play with other children?`,
      key: "social",
      options: [
        { emoji: "🧒", label: "Yes often", value: "often" },
        { emoji: "🙂", label: "Sometimes", value: "sometimes" },
        { emoji: "🧸", label: "Prefers to play alone", value: "alone" },
      ],
    },
    {
      question: "Has a doctor ever mentioned development concerns?",
      key: "doctorMentioned",
      options: [
        { emoji: "✅", label: "Yes", value: "yes" },
        { emoji: "❌", label: "No", value: "no" },
        { emoji: "🤔", label: "Not sure", value: "unsure" },
      ],
    },
  ];

  const handleSelect = (key: string, value: string) => {
    const newAnswers = { ...answers, [key]: value };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setTimeout(() => setStep(step + 1), 400);
    }
  };

  const handleFinish = () => {
    if (profile) {
      setProfile({ ...profile, ...answers });
    }
    navigate("/games");
  };

  const q = questions[step];
  const progress = ((step + 1) / questions.length) * 100;
  const isLastAnswered = answers[questions[questions.length - 1].key];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6">
        {/* Header */}
        <div className="text-center space-y-2" style={{ animation: "fade-up 0.5s ease-out forwards" }}>
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">
            📋 Tell us about {childName}
          </h1>
          <p className="text-muted-foreground font-semibold">6 simple questions — takes 2 minutes</p>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-bold text-muted-foreground">
            <span>Question {step + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="aura-progress-bar">
            <div className="aura-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question */}
        <div key={step} className="space-y-4" style={{ animation: "fade-up 0.4s ease-out forwards" }}>
          <h2 className="text-xl font-extrabold text-foreground text-center">{q.question}</h2>
          <div className="grid gap-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(q.key, opt.value)}
                className={`aura-card flex items-center gap-4 text-left !p-5 cursor-pointer border-2 transition-all duration-300 ${
                  answers[q.key] === opt.value
                    ? "border-primary bg-primary/10"
                    : "border-transparent hover:border-primary/30"
                }`}
              >
                <span className="text-4xl">{opt.emoji}</span>
                <span className="text-lg font-bold text-foreground">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="aura-btn-outline !py-2 !px-4 !text-sm disabled:opacity-30"
          >
            ← Back
          </button>

          {step < questions.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!answers[q.key]}
              className="aura-btn-primary !py-2 !px-4 !text-sm disabled:opacity-30"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={!isLastAnswered}
              className="aura-btn-accent !py-3 !px-6 disabled:opacity-30"
            >
              Start the Games! 🎮
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParentForm;
