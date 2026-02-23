import { useAura } from "@/contexts/AuraContext";
import { useNavigate, useLocation } from "react-router-dom";
import { Moon, Sun, Heart, Brain } from "lucide-react";

const AuraHeader = () => {
  const { calmMode, setCalmMode, darkMode, setDarkMode, isLoggedIn, setIsLoggedIn, profile } = useAura();
  const navigate = useNavigate();
  const location = useLocation();

  const isChildZone = location.pathname.startsWith("/child");
  const showParentNav = isLoggedIn && !isChildZone && location.pathname !== "/" && location.pathname !== "/auth";

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => navigate("/")} className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <Brain className="w-6 h-6 text-primary absolute" />
            <Heart className="w-3.5 h-3.5 text-accent absolute bottom-0 right-0" />
          </div>
          <span className="text-xl font-extrabold text-foreground tracking-tight">AURA</span>
        </button>

        {/* Parent nav links - desktop */}
        {showParentNav && (
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "📊 Dashboard", path: "/dashboard" },
              { label: "🧒 Child Zone", path: "/child" },
              { label: "⚙️ Settings", path: "/settings" },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-300 ${
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Calm Mode */}
          <button
            onClick={() => setCalmMode(!calmMode)}
            className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors duration-300 ${
              calmMode ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"
            }`}
            title="Calm Mode"
          >
            {calmMode ? "🧘 Calm" : "🧘"}
          </button>

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-secondary text-secondary-foreground transition-colors duration-300 hover:bg-muted"
            title="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Login/Logout */}
          {isLoggedIn ? (
            <button
              onClick={() => {
                setIsLoggedIn(false);
                navigate("/");
              }}
              className="px-3 py-2 rounded-xl text-sm font-semibold bg-secondary text-secondary-foreground hover:bg-muted transition-colors duration-300"
            >
              Logout
            </button>
          ) : (
            location.pathname !== "/auth" && (
              <button
                onClick={() => navigate("/auth")}
                className="aura-btn-primary !py-2 !px-5 !text-sm !min-h-0"
              >
                Login
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
};

export default AuraHeader;
