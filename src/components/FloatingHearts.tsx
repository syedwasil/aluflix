"use client";

import { useTheme } from "@/contexts/ThemeContext";

const HEARTS = [
  { left: "10%", size: 12, opacity: 0.12, duration: 12, delay: 0 },
  { left: "25%", size: 14, opacity: 0.08, duration: 15, delay: 3 },
  { left: "40%", size: 10, opacity: 0.10, duration: 11, delay: 1 },
  { left: "55%", size: 16, opacity: 0.07, duration: 14, delay: 5 },
  { left: "70%", size: 11, opacity: 0.09, duration: 13, delay: 2 },
  { left: "85%", size: 13, opacity: 0.11, duration: 12, delay: 4 },
];

export default function FloatingHearts() {
  const { theme } = useTheme();
  if (theme !== "pink") return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {HEARTS.map((h, i) => (
        <div
          key={i}
          className="absolute select-none will-change-transform"
          style={{
            left: h.left,
            fontSize: `${h.size}px`,
            color: `rgba(236, 72, 153, ${h.opacity})`,
            animation: `floatHeart ${h.duration}s linear infinite`,
            animationDelay: `${h.delay}s`,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}
