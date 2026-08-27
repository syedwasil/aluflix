"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/contexts/ThemeContext";

export default function HeartCursor() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme !== "pink") return;
    const container = containerRef.current;
    if (!container) return;

    let lastTime = 0;
    let heartCount = 0;
    const MAX_HEARTS = 6;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 120) return;
      lastTime = now;
      if (heartCount >= MAX_HEARTS) return;
      heartCount++;

      const heart = document.createElement("div");
      heart.textContent = "♥";
      heart.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:9999;font-size:${8 + Math.random() * 8}px;color:rgba(236,72,153,${0.3 + Math.random() * 0.2});will-change:transform;transform:translate(-50%,-50%)`;
      container.appendChild(heart);

      requestAnimationFrame(() => {
        heart.style.transition = "all 0.8s ease-out";
        heart.style.transform = `translate(-50%, -${30 + Math.random() * 20}px) scale(0.1)`;
        heart.style.opacity = "0";
      });

      setTimeout(() => {
        heart.remove();
        heartCount--;
      }, 800);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      container.innerHTML = "";
    };
  }, [theme]);

  if (theme !== "pink") return null;
  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[9999]" />;
}
