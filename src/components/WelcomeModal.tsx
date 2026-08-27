"use client";

import { useState, useEffect } from "react";
import { Heart, X, Sparkles, Play } from "lucide-react";

const WELCOME_KEY = "aluflix_welcome_seen";

export default function WelcomeModal() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem(WELCOME_KEY);
    if (!seen) {
      const timer = setTimeout(() => setShow(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem(WELCOME_KEY, "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={dismiss}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md animate-fade-in-up">
        <div className="glass rounded-2xl p-8 text-center relative overflow-hidden">
          {/* Decorative hearts */}
          <div className="absolute top-4 left-4 text-accent/20 text-4xl animate-float">♥</div>
          <div className="absolute top-6 right-6 text-accent/15 text-2xl animate-float" style={{ animationDelay: "1s" }}>♥</div>
          <div className="absolute bottom-4 left-8 text-accent/10 text-3xl animate-float" style={{ animationDelay: "0.5s" }}>♥</div>

          {/* Gradient glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-50" />

          {step === 0 && (
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center pulse-glow">
                <Heart className="w-10 h-10 text-white fill-white" />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">
                Hey Alina! 💕
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                Someone special made this just for you...<br/>
                <span className="text-accent font-semibold">A movie night, just for us.</span>
              </p>
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold hover:from-pink-600 hover:to-purple-700 transition-all hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                What's this?
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-4xl">🎬</span>
              </div>
              <h2 className="text-2xl font-black text-white mb-2">
                ALU FLIX ✨
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                Your personal streaming site with every movie and show — completely free.
              </p>
              <p className="text-xs text-gray-400 leading-relaxed mb-6 italic">
                "Made with love, just for you"<br/>
                — from your Bebe 🤍
              </p>
              <button
                onClick={dismiss}
                className="flex items-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold hover:from-pink-600 hover:to-purple-700 transition-all hover:scale-105 active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                Start Watching
              </button>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={dismiss}
            className="absolute top-3 right-3 p-1.5 rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Step dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {[0, 1].map((s) => (
              <button
                key={s}
                onClick={() => setStep(s)}
                className={`h-1.5 rounded-full transition-all ${
                  s === step ? "w-6 bg-accent" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
