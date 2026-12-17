"use client";
import { useState } from "react";

export function ThemeToggle() {
  return (
    <button type="button" className="icon-button" aria-label="Switch between light and dark" onClick={() => {
      const root = document.documentElement;
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch { /* storage blocked */ }
    }}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" /></svg>
    </button>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button type="button" className="button-quiet" aria-live="polite" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setState("done"); } catch { setState("failed"); }
      setTimeout(() => setState("idle"), 2000);
    }}>
      {state === "done" ? "Email copied" : state === "failed" ? "Couldn't copy" : "Copy email"}
    </button>
  );
}
