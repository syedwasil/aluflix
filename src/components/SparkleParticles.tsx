"use client";

import { useTheme } from "@/contexts/ThemeContext";

const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${10 + (i * 11) % 80}%`,
  size: `${3 + (i % 3) * 2}px`,
  duration: `${10 + (i % 4) * 3}s`,
  delay: `${i * 1.5}s`,
}));

export default function SparkleParticles() {
  const { theme } = useTheme();
  if (theme !== "pink") return null;

  return (
    <div className="sparkle-container">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="sparkle-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
