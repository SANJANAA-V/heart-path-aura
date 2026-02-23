import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAura } from "@/contexts/AuraContext";
import { Eye, EyeOff } from "lucide-react";

const Auth = () => {
  const [tab, setTab] = useState<"login" | "register">("register");
  const [showPassword, setShowPassword] = useState(false);
  const { setIsLoggedIn, setProfile } = useAura();
  const navigate = useNavigate();

  // Form state
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "register") {
      setProfile({ parentName, email, childName, childAge });
    } else {
      // For demo, create a profile on login too
      // For demo login, use existing profile or create default
      const existing = localStorage.getItem("aura-profile");
      if (!existing) {
        setProfile({ parentName: "Parent", email, childName: "Child", childAge: 6 });
      }
    }
    setIsLoggedIn(true);
    navigate("/parent-form");
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8">
      <div className="aura-card w-full max-w-md space-y-6" style={{ animation: "fade-up 0.6s ease-out forwards" }}>
        {/* Tab toggle */}
        <div className="flex rounded-xl bg-secondary p-1">
          {(["register", "login"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${
                tab === t ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {t === "register" ? "📝 Register" : "🔑 Login"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "register" && (
            <>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">👤 Parent Name</label>
                <input
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                  placeholder="Your name"
                />
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-foreground">📧 Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
              placeholder="your@email.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-foreground">🔒 Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 pr-12"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {tab === "register" && (
            <>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">🧒 Child's Name</label>
                <input
                  type="text"
                  required
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
                  placeholder="Child's name"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-foreground">🎂 Child's Age ({childAge})</label>
                <input
                  type="range"
                  min={3}
                  max={18}
                  value={childAge}
                  onChange={(e) => setChildAge(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground font-semibold">
                  <span>3</span><span>18</span>
                </div>
              </div>
            </>
          )}

          <button type="submit" className="aura-btn-primary w-full">
            {tab === "register" ? "🚀 Create Account" : "🔑 Login"}
          </button>

          {tab === "login" && (
            <p className="text-center text-sm text-muted-foreground">
              <button type="button" className="text-primary font-bold hover:underline">Forgot password?</button>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Auth;
