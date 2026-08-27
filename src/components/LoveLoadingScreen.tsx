"use client";

import { useTheme } from "@/contexts/ThemeContext";

export default function LoveLoadingScreen() {
  const { theme } = useTheme();
  if (theme !== "pink") return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0d0a12] pointer-events-none opacity-0 transition-opacity">
      <div className="text-center">
        {/* Animated hearts */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Center heart */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl animate-pulse">💕</span>
          </div>
          {/* Orbiting elements */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                animation: `loveOrbit 2s linear infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              <div
                className="absolute w-3 h-3 rounded-full"
                style={{
                  top: "0",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: `radial-gradient(circle, rgba(236, 72, 153, ${0.6 + i * 0.1}), transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Loading text */}
        <p className="text-sm text-pink-300/60 font-medium tracking-wide">
          Loading with love...
        </p>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-pink-400/40"
              style={{
                animation: "lovePulseDot 1.2s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes loveOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes lovePulseDot {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.5); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
