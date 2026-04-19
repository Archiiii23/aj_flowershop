import { useState, useEffect, useCallback } from "react";

const getGreetingData = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return { greeting: "Good Morning", emoji: "☀️", period: "morning" };
  } else if (hour >= 12 && hour < 17) {
    return { greeting: "Good Afternoon", emoji: "🌤️", period: "afternoon" };
  } else if (hour >= 17 && hour < 21) {
    return { greeting: "Good Evening", emoji: "🌅", period: "evening" };
  } else {
    return { greeting: "Good Night", emoji: "🌙", period: "night" };
  }
};

const WelcomeModal = () => {
  const [step, setStep] = useState<"name" | "greeting" | "hidden">("hidden");
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem("aj_flower_user");
    if (savedName) {
      setDisplayName(savedName);
      setStep("greeting");
    } else {
      setStep("name");
    }
  }, []);

  const handleNameSubmit = useCallback(() => {
    if (name.trim()) {
      const trimmed = name.trim();
      localStorage.setItem("aj_flower_user", trimmed);
      setDisplayName(trimmed);
      setStep("greeting");
    }
  }, [name]);

  const closeModal = useCallback(() => {
    setFadeOut(true);
    setTimeout(() => setStep("hidden"), 500);
  }, []);

  useEffect(() => {
    if (step === "greeting") {
      const timer = setTimeout(closeModal, 4000);
      return () => clearTimeout(timer);
    }
  }, [step, closeModal]);

  if (step === "hidden") return null;

  const { greeting, emoji, period } = getGreetingData();

  const bgTint: Record<string, string> = {
    morning: "rgba(245,237,232,0.88)",
    afternoon: "rgba(242,232,226,0.88)",
    evening: "rgba(238,228,222,0.88)",
    night: "rgba(235,228,232,0.88)",
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      style={{ backdropFilter: "blur(16px) brightness(1.02)", backgroundColor: "rgba(232,213,204,0.2)" }}
    >
      <div
        className="relative mx-4 w-full max-w-md rounded-[28px] p-10 text-center animate-fade-in liquid-caustic"
        style={{
          background: `linear-gradient(145deg, ${bgTint[period]}, rgba(255,252,250,0.7), ${bgTint[period]})`,
          backdropFilter: 'blur(32px) saturate(1.5) brightness(1.08)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.5) brightness(1.08)',
          border: '1px solid rgba(255,248,244,0.6)',
          boxShadow: '0 24px 64px rgba(180,150,138,0.12), 0 4px 20px rgba(0,0,0,0.04), inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -2px 4px rgba(212,184,173,0.06)',
        }}
      >
        <span className="absolute top-5 left-6 text-2xl">{emoji}</span>

        {step === "greeting" && (
          <button
            onClick={closeModal}
            className="absolute top-5 right-6 text-sm text-foreground/40 hover:text-foreground/70 transition-colors font-body w-7 h-7 rounded-full hover:bg-white/30 flex items-center justify-center"
          >
            ✕
          </button>
        )}

        {step === "name" && (
          <div className="space-y-6 pt-2 relative z-[2]">
            <div className="space-y-2">
              <p className="text-3xl">🌸</p>
              <h2 className="font-heading text-2xl text-foreground/90" style={{ fontWeight: 400 }}>
                Welcome to A.J Flower Shop
              </h2>
              <p className="font-body text-sm text-foreground/50 leading-relaxed">
                We'd love to know your name so we can greet you properly 💕
              </p>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleNameSubmit()}
                placeholder="Enter your name..."
                autoFocus
                className="liquid-glass-input w-full rounded-full px-6 py-3 font-body text-sm text-foreground/80 placeholder:text-foreground/30"
              />
              <button
                onClick={handleNameSubmit}
                disabled={!name.trim()}
                className="w-full rounded-full liquid-glass-btn py-3 font-body text-sm tracking-wide text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Say Hello 🌷
              </button>
            </div>
          </div>
        )}

        {step === "greeting" && (
          <div className="space-y-3 py-4 relative z-[2]">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-foreground/40">
              {emoji} welcome back
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground/85" style={{ fontWeight: 400, lineHeight: 1.3 }}>
              {greeting},
            </h2>
            <p className="font-dancing text-4xl md:text-5xl italic text-[#C9A598]" style={{ fontWeight: 300 }}>
              {displayName}
            </p>
            <p className="font-body text-sm text-foreground/40 pt-2">
              We're glad to have you here 🌸
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomeModal;
