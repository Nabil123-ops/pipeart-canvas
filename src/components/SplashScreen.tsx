import { useEffect, useState } from "react";
import { SpinningLogo } from "@/components/SpinningLogo";

const SEEN_KEY = "pipeart_splash_seen_v2";

export function SplashScreen() {
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Only run on client. Show once per session for a native-app feel.
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch { /* ignore */ }
    setMounted(true);
    const leaveT = setTimeout(() => setLeaving(true), 1600);
    const doneT = setTimeout(() => {
      setMounted(false);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* ignore */ }
    }, 2400);
    return () => { clearTimeout(leaveT); clearTimeout(doneT); };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-background transition-all duration-700 ${
        leaving ? "opacity-0 scale-[1.04] pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Aurora backdrop */}
      <div className="absolute inset-0 animate-aurora opacity-80" />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, oklch(0.82 0.13 85 / 0.25), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.82 0.13 85) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.13 85) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Corner ticks */}
      <span className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l border-t border-gold/70" />
      <span className="pointer-events-none absolute right-6 top-6 h-8 w-8 border-r border-t border-gold/70" />
      <span className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 border-b border-l border-gold/70" />
      <span className="pointer-events-none absolute bottom-6 right-6 h-8 w-8 border-b border-r border-gold/70" />

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="animate-breathe">
          <SpinningLogo size={112} />
        </div>
        <div className="mt-8 h-px w-40 gold-line" />
        <div className="mt-6 text-center">
          <h1 className="font-display text-3xl tracking-[0.32em] text-gold-foil animate-letter-in">
            PIPES BY FADY
          </h1>
          <p className="mt-3 text-[10px] uppercase tracking-[0.55em] text-muted-foreground animate-fade-up" style={{ animationDelay: "500ms" }}>
            Sculpted Steel · Luxury Light
          </p>
        </div>

        {/* Progress bar */}
        <div className="mt-10 h-[2px] w-48 overflow-hidden bg-gold/10">
          <div
            className="h-full bg-gradient-to-r from-transparent via-gold to-transparent"
            style={{ animation: "splash-progress 1.6s cubic-bezier(0.22,1,0.36,1) forwards" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes splash-progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
