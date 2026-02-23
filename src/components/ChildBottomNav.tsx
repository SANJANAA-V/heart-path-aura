import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", emoji: "🏠", path: "/child" },
  { label: "Learn", emoji: "🧩", path: "/child/learn" },
  { label: "Talk", emoji: "🗣️", path: "/child/talk" },
  { label: "Feelings", emoji: "😊", path: "/child/feelings" },
];

const ChildBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl min-w-[60px] transition-colors duration-300 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-xs font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default ChildBottomNav;
