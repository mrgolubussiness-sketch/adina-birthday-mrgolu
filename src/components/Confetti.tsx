import { useEffect, useState } from 'react';

export default function Confetti() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; color: string; duration: number; delay: number }>>([]);

  useEffect(() => {
    const colors = ['#D48C8B', '#EEDCD3', '#F3E8E0', '#C86C6B', '#FFFFFF'];
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // vw
      y: -10 - Math.random() * 20, // start above screen
      size: 4 + Math.random() * 8, // px
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 3 + Math.random() * 4, // s
      delay: Math.random() * 2, // s
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full opacity-70"
          style={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animation: `fall ${p.duration}s linear ${p.delay}s forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(120vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
