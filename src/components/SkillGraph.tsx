"use client";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { links as allLinks, nodes as allNodes } from "@/data/graph";
import { neighbours, shortestPath } from "@/lib/search";

type Body = { id: string; x: number; y: number; vx: number; vy: number; w: number; h: number; heavy: boolean };
const label = (id: string) => allNodes.find((n) => n.id === id)!.label;
const list = new Intl.ListFormat("en", { type: "conjunction" });

export default function SkillGraph() {
  const box = useRef<HTMLDivElement>(null);
  const pills = useRef(new Map<string, HTMLButtonElement>());
  const lines = useRef(new Map<string, SVGLineElement>());
  const routes = useRef(new Map<string, SVGLineElement>());
  const sim = useRef<{ bodies: Map<string, Body>; wake: (heat: number) => void } | null>(null);
  const drag = useRef<{ id: string; dx: number; dy: number; moved: boolean } | null>(null);
  const [compact, setCompact] = useState(false);
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState<string[]>(["flutter", "kafka"]);

  const nodes = useMemo(() => allNodes.filter((n) => !compact || !n.minor), [compact]);
  const links = useMemo(() => {
    const ids = new Set(nodes.map((n) => n.id));
    return allLinks.filter(([a, b]) => ids.has(a) && ids.has(b));
  }, [nodes]);

  // Narrow screens hide minor nodes, so ignore a pick that is no longer on screen.
  const active = picked.filter((id) => nodes.some((n) => n.id === id));
  const path = active.length === 2 ? shortestPath(active[0], active[1], links) : [];
  const near = active.length === 1 ? neighbours(active[0], links) : [];
  const lit = new Set([...active, ...path, ...near]);
  const isLit = (a: string, b: string) =>
    active.length === 1
      ? a === active[0] || b === active[0]
      : path.some((id, i) => (id === a && path[i + 1] === b) || (id === b && path[i + 1] === a));

  useEffect(() => {
    const el = box.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, heat = 0, frame = 0;
    const bodies = new Map<string, Body>();

    const tick = () => {
      const all = [...bodies.values()];
      const spread = Math.sqrt((W * H) / all.length);
      for (const [a, b] of links) {
        const p = bodies.get(a)!, q = bodies.get(b)!;
        const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1;
        const reach = spread * (p.heavy && q.heavy ? 1.75 : 0.8);
        const f = ((d - reach) / d) * 0.04 * heat;
        p.vx += dx * f; p.vy += dy * f; q.vx -= dx * f; q.vy -= dy * f;
      }
      for (let i = 0; i < all.length; i++) {
        const p = all[i];
        p.vx += (W / 2 - p.x) * (p.id === "me" ? 0.25 : 0.003) * heat;
        p.vy += (H / 2 - p.y) * (p.id === "me" ? 0.25 : 0.006) * heat;
        for (let j = i + 1; j < all.length; j++) {
          const q = all[j];
          const dx = q.x - p.x || 0.1, dy = q.y - p.y || 0.1, d2 = dx * dx + dy * dy;
          const charge = p.heavy && q.heavy ? 1.5 : 0.6;
          const f = Math.min((spread * spread * charge * heat) / d2, 1.5) / Math.sqrt(d2) * 2;
          p.vx -= dx * f; p.vy -= dy * f; q.vx += dx * f; q.vy += dy * f;
          const ox = (p.w + q.w) / 2 + 8 - Math.abs(dx), oy = (p.h + q.h) / 2 + 8 - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) { const s = (Math.sign(dx) * ox) / 2; p.x -= s; q.x += s; }
            else { const s = (Math.sign(dy) * oy) / 2; p.y -= s; q.y += s; }
          }
        }
      }
      for (const p of all) {
        if (drag.current?.id === p.id) { p.vx = p.vy = 0; continue; }
        p.vx *= 0.82; p.vy *= 0.82;
        p.x = Math.max(p.w / 2 + 2, Math.min(W - p.w / 2 - 2, p.x + p.vx));
        p.y = Math.max(p.h / 2 + 2, Math.min(H - p.h / 2 - 2, p.y + p.vy));
      }
      heat *= 0.985;
    };
    const paint = () => {
      for (const b of bodies.values()) {
        const pill = pills.current.get(b.id);
        if (pill) pill.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px)`;
      }
      for (const [a, b] of links) {
        const p = bodies.get(a)!, q = bodies.get(b)!;
        for (const line of [lines.current.get(`${a}-${b}`), routes.current.get(`${a}-${b}`)]) {
          line?.setAttribute("x1", p.x.toFixed(1)); line?.setAttribute("y1", p.y.toFixed(1));
          line?.setAttribute("x2", q.x.toFixed(1)); line?.setAttribute("y2", q.y.toFixed(1));
        }
      }
    };
    const run = () => {
      tick(); paint();
      frame = heat > 0.02 || drag.current ? requestAnimationFrame(run) : 0;
    };
    const wake = (h: number) => {
      heat = Math.max(heat, h);
      if (still) { for (let i = 0; i < 300; i++) tick(); paint(); }
      else if (!frame) frame = requestAnimationFrame(run);
    };

    const layout = () => {
      const narrow = el.clientWidth < 560;
      if (narrow !== compact) { setCompact(narrow); return; }
      if (el.clientWidth === W && el.clientHeight === H) return;
      const first = W === 0, sx = W ? el.clientWidth / W : 1, sy = H ? el.clientHeight / H : 1;
      W = el.clientWidth; H = el.clientHeight;
      nodes.forEach((n, i) => {
        const pill = pills.current.get(n.id)!;
        const old = bodies.get(n.id), angle = i * 2.4, r = 0.12 + 0.3 * Math.sqrt(i / nodes.length);
        bodies.set(n.id, {
          id: n.id, vx: 0, vy: 0, w: pill.offsetWidth, h: pill.offsetHeight, heavy: n.kind !== "skill",
          x: old ? old.x * sx : W / 2 + Math.cos(angle) * W * r * (n.id === "me" ? 0 : 1),
          y: old ? old.y * sy : H / 2 + Math.sin(angle) * H * r * (n.id === "me" ? 0 : 1),
        });
      });
      if (first) { heat = 1; for (let i = 0; i < 60; i++) tick(); }
      wake(first ? 0.9 : 0.5);
      setReady(true);
    };
    sim.current = { bodies, wake };
    const watch = new ResizeObserver(layout);
    watch.observe(el);
    document.fonts.ready.then(() => {
      for (const b of bodies.values()) { const p = pills.current.get(b.id); if (p) { b.w = p.offsetWidth; b.h = p.offsetHeight; } }
      if (bodies.size) wake(0.3);
    });
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, [nodes, links, compact]);

  const pick = (id: string) =>
    setPicked(active.length === 1 ? (active[0] === id ? [] : [active[0], id]) : [id]);

  const grab = (id: string) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const b = sim.current?.bodies.get(id);
    if (!b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id, dx: b.x - e.clientX, dy: b.y - e.clientY, moved: false };
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current, b = d && sim.current?.bodies.get(d.id), el = box.current;
    if (!d || !b || !el) return;
    const x = e.clientX + d.dx, y = e.clientY + d.dy;
    if (!d.moved && Math.hypot(x - b.x, y - b.y) < 5) return;
    d.moved = true;
    b.x = Math.max(b.w / 2, Math.min(el.clientWidth - b.w / 2, x));
    b.y = Math.max(b.h / 2, Math.min(el.clientHeight - b.h / 2, y));
    sim.current!.wake(0.35);
  };
  const click = (id: string) => () => {
    const moved = drag.current?.moved;
    drag.current = null;
    if (!moved) pick(id);
  };

  const one = active.length === 1 ? allNodes.find((n) => n.id === active[0])! : null;
  const used = near.filter((id) => id !== "me").map(label);

  return (
    <div className="flex h-full flex-col">
      <div ref={box} className="graph relative min-h-0 flex-1" data-ready={ready} role="group" aria-label="Graph of skills, projects and roles">
        <svg className="absolute inset-0 size-full" aria-hidden="true">
          {links.map(([a, b]) => (
            <line key={`${a}-${b}`} ref={(el) => { if (el) lines.current.set(`${a}-${b}`, el); else lines.current.delete(`${a}-${b}`); }} />
          ))}
        </svg>
        {/* The lit route is drawn again above the unlit labels so it never looks like it stops at one */}
        <svg className="pointer-events-none absolute inset-0 z-[1] size-full" aria-hidden="true">
          {links.map(([a, b]) => (
            <line key={`${a}-${b}`} ref={(el) => { if (el) routes.current.set(`${a}-${b}`, el); else routes.current.delete(`${a}-${b}`); }} data-lit={isLit(a, b)} visibility={isLit(a, b) ? "visible" : "hidden"} />
          ))}
        </svg>
        {nodes.map((n) => (
          <button
            key={n.id} type="button" className="pill" data-kind={n.kind} data-lit={lit.has(n.id)}
            data-dim={lit.size > 0 && !lit.has(n.id)} aria-pressed={active.includes(n.id)}
            ref={(el) => { if (el) pills.current.set(n.id, el); else pills.current.delete(n.id); }}
            onPointerDown={grab(n.id)} onPointerMove={move} onPointerCancel={() => { drag.current = null; }} onClick={click(n.id)}
          >
            {n.label}
          </button>
        ))}
      </div>
      <div className="min-h-24 border-t border-line pt-4 text-[0.95rem]" aria-live="polite">
        {path.length > 0 && (
          <>
            <p className="font-semibold text-fg">{path.map(label).join(" → ")}</p>
            <p className="mt-1 text-muted">
              {path.slice(1, -1).includes("me") ? "The shortest route goes through me. " : `Connected in ${path.length - 1} ${path.length === 2 ? "step" : "steps"}. `}
              Pick any other two to find their route.
            </p>
          </>
        )}
        {one && (
          <>
            <p className="font-semibold text-fg">
              {one.label}
              {one.kind === "skill" ? `: used in ${list.format(used)}` : used.length > 0 && one.kind !== "me" ? `: ${list.format(used)}` : ""}
            </p>
            <p className="mt-1 text-muted">
              Pick a second one to find the shortest route between them.
              {one.href && <> <a className="link" href={one.href}>See {one.label}</a></>}
            </p>
          </>
        )}
        {active.length === 0 && <p className="text-muted">Pick a skill to see where I used it, or pick two to find the route between them.</p>}
      </div>
    </div>
  );
}
