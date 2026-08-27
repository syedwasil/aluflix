"use client";

import { useEffect } from "react";

interface KeyboardShortcutsProps {
  onBack: () => void;
  onFullscreen: () => void;
}

export default function KeyboardShortcuts({
  onBack,
  onFullscreen,
}: KeyboardShortcutsProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Don't trigger when typing in inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      switch (e.key) {
        case "Escape":
          e.preventDefault();
          onBack();
          break;
        case "f":
        case "F":
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            onFullscreen();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onBack, onFullscreen]);

  return null;
}
