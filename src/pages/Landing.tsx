import { useNavigate } from "react-router-dom";
import FloatingCircles from "@/components/FloatingCircles";
import heroImage from "@/assets/hero-illustration.jpg";

const featureCards = [
  { emoji: "🔍", title: "Assess First", desc: "AI identifies your child's unique support level through fun, gentle games." },
  { emoji: "🧩", title: "Personalized Learning", desc: "Adapts to every child uniquely — no two journeys are the same." },
  { emoji: "🗣️", title: "Communication Tools", desc: "Visual board with voice output helps your child express needs." },
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FloatingCircles />

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 pt-12 pb-8 md:pt-20 md:pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6" style={{ animation: "fade-up 0.8s ease-out forwards" }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
              Every child is different.{" "}
              <span className="text-primary">Now their support can be too.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              AURA understands your child first — then personalizes everything. Free. Works on any device. No download needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button onClick={() => navigate("/auth")} className="aura-btn-primary text-lg">
                ✨ Get Started — It's Free
              </button>
              <button onClick={() => {
                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
              }} className="aura-btn-outline text-lg">
                👀 See How It Works
              </button>
            </div>
          </div>
          <div className="flex-1 max-w-lg" style={{ animation: "fade-up 1s ease-out 0.2s forwards", opacity: 0 }}>
            <img
              src={heroImage}
              alt="Parent and child together, surrounded by hearts and puzzle pieces"
              className="w-full rounded-3xl shadow-aura"
            />
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section id="features" className="relative z-10 max-w-5xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featureCards.map((card, i) => (
            <div
              key={card.title}
              className="aura-card text-center space-y-3"
              style={{ animation: `fade-up 0.6s ease-out ${0.3 + i * 0.15}s forwards`, opacity: 0 }}
            >
              <span className="text-5xl block">{card.emoji}</span>
              <h3 className="text-xl font-extrabold text-foreground">{card.title}</h3>
              <p className="text-muted-foreground">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-muted-foreground text-sm font-semibold">
        Built with ❤️ for every family. Always free.
      </footer>
    </div>
  );
};

export default Landing;
