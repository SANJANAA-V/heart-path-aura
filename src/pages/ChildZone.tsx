import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";
import ChildBottomNav from "@/components/ChildBottomNav";

const modules = [
  { emoji: "🧩", title: "Learning Games", desc: "Fun activities that build skills", path: "/child/learn" },
  { emoji: "🗣️", title: "Communication Board", desc: "Express needs with pictures & voice", path: "/child/talk" },
  { emoji: "😊", title: "Emotion Mirror", desc: "Explore feelings together", path: "/child/feelings" },
];

const ChildZone = () => {
  const { profile } = useAura();
  const navigate = useNavigate();
  const childName = profile?.childName || "Friend";

  return (
    <div className="min-h-[calc(100vh-64px)] pb-20 md:pb-8 px-4 py-8">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-2" style={{ animation: "fade-up 0.6s ease-out forwards" }}>
          <h1 className="text-3xl font-extrabold text-foreground">
            Hello {childName}! 👋
          </h1>
          <p className="text-lg text-muted-foreground font-semibold">What do we do today?</p>
        </div>

        <div className="grid gap-4">
          {modules.map((m, i) => (
            <button
              key={m.path}
              onClick={() => navigate(m.path)}
              className="aura-card flex items-center gap-5 text-left !p-6 cursor-pointer border-2 border-transparent hover:border-primary transition-all duration-300"
              style={{ animation: `fade-up 0.5s ease-out ${0.2 + i * 0.1}s forwards`, opacity: 0 }}
            >
              <span className="text-5xl">{m.emoji}</span>
              <div>
                <h3 className="text-xl font-extrabold text-foreground">{m.title}</h3>
                <p className="text-muted-foreground font-semibold">{m.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <ChildBottomNav />
    </div>
  );
};

export default ChildZone;
