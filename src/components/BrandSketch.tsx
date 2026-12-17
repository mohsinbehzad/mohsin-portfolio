"use client";
import { useState, type CSSProperties } from "react";

const moods = {
  Warm: { ink: "#4a1d0f", paper: "#fff1e0", pop: "#e2572b", font: "Georgia, serif", radius: "50%", weight: 700, word: "Made with care, served with pride." },
  Bold: { ink: "#111111", paper: "#ffe14a", pop: "#111111", font: "Impact, 'Arial Narrow Bold', sans-serif", radius: "0", weight: 400, word: "Louder. Faster. Yours." },
  Calm: { ink: "#173b45", paper: "#e8f1ef", pop: "#4b8b8c", font: "'Gill Sans', Optima, sans-serif", radius: "50% 50% 50% 0", weight: 500, word: "A quieter way to get it done." },
  Playful: { ink: "#3b1466", paper: "#ffe3f3", pop: "#ff4f8b", font: "'Trebuchet MS', 'Comic Sans MS', sans-serif", radius: "38%", weight: 800, word: "Go on, have some fun." },
} as const;
type Mood = keyof typeof moods;

export default function BrandSketch() {
  const [name, setName] = useState("Chai Corner");
  const [mood, setMood] = useState<Mood>("Warm");
  const m = moods[mood];
  const brand = name.trim() || "Your brand";
  const mark = (size: string) => (
    <span className="brand-mark" style={{ fontSize: size, borderRadius: m.radius }} aria-hidden="true">{[...brand][0].toUpperCase()}</span>
  );
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end gap-x-6 gap-y-4">
        <label className="grid gap-1.5 text-sm text-muted">
          Brand name
          <input className="field w-56" value={name} maxLength={18} onChange={(e) => setName(e.target.value)} />
        </label>
        <fieldset>
          <legend className="mb-1.5 text-sm text-muted">Personality</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(moods) as Mood[]).map((k) => (
              <button key={k} type="button" className="choice" aria-pressed={k === mood} onClick={() => setMood(k)}>{k}</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="brand-board" style={{ "--ink": m.ink, "--paper": m.paper, "--pop": m.pop, fontFamily: m.font, fontWeight: m.weight } as CSSProperties}>
        <div className="brand-logo">{mark("clamp(2.5rem, 6vw, 4.5rem)")}<span className="text-2xl sm:text-3xl">{brand}</span></div>
        <div className="brand-site">
          <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-2">{mark("0.7rem")}{brand}</span><span>Menu</span></div>
          <p className="mt-auto max-w-[14ch] text-2xl leading-tight sm:text-4xl">{m.word}</p>
          <span className="brand-button">Visit us</span>
        </div>
        <div className="brand-card">{mark("0.9rem")}<span className="mt-auto text-base leading-tight">{brand}<br /><span className="text-xs opacity-75">Business card</span></span></div>
        <div className="brand-flyer"><span className="text-xl leading-none sm:text-2xl">Now open</span><span className="mt-auto text-xs">{brand}</span></div>
      </div>
      <p className="mt-3 text-sm text-muted">A small sketch of the idea that runs in your browser. The real product generates these with AI.</p>
    </div>
  );
}
