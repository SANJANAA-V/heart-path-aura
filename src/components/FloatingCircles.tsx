const circles = [
  { size: 200, top: "10%", left: "5%", delay: "0s", color: "bg-primary" },
  { size: 150, top: "60%", right: "8%", delay: "2s", color: "bg-accent" },
  { size: 120, bottom: "15%", left: "15%", delay: "4s", color: "bg-primary" },
  { size: 80, top: "30%", right: "20%", delay: "1s", color: "bg-accent" },
  { size: 100, top: "75%", left: "60%", delay: "3s", color: "bg-primary" },
];

const FloatingCircles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {circles.map((c, i) => (
        <div
          key={i}
          className={`floating-circle ${c.color}`}
          style={{
            width: c.size,
            height: c.size,
            top: c.top,
            left: c.left,
            right: (c as any).right,
            bottom: (c as any).bottom,
            animationDelay: c.delay,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingCircles;
