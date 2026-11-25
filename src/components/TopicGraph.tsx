import { useEffect, useRef, useState } from "react";
import { edges, topics } from "@/lib/camp";

type P = { x: number; y: number; vx: number; vy: number };

export function TopicGraph() {
  const [sel, setSel] = useState("silver");
  const [, tick] = useState(0);
  const pos = useRef<Record<string, P>>(Object.fromEntries(topics.map((t) => [t.id, { x: t.x, y: t.y, vx: 0, vy: 0 }])));
  const drag = useRef<string | null>(null);
  const moved = useRef(false);
  const svg = useRef<SVGSVGElement>(null);
  const cur = topics.find((t) => t.id === sel)!;
  const linked = new Set(edges.filter((e) => e.includes(sel)).flat());

  const restart = useRef(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let running = true;
    let restFrames = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = (now - start) / 1000;
      const P = pos.current;
      topics.forEach((a, i) => {
        const p = P[a.id]!;
        if (drag.current === a.id) return;
        // gentle drift around a wandering home point; the wander fades out
        // over ~12s so the graph settles into complete stillness
        const calm = Math.max(0, 1 - t / 12);
        const hx = a.x + Math.sin(t * 0.3 + i * 1.7) * 7 * calm;
        const hy = a.y + Math.cos(t * 0.25 + i * 2.3) * 6 * calm;
        p.vx += (hx - p.x) * 0.0015;
        p.vy += (hy - p.y) * 0.0015;
        topics.forEach((b) => {
          if (a === b) return;
          const q = P[b.id]!;
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy + 0.01;
          if (d2 < 140 * 140) { const f = 25 / d2; p.vx += dx * f; p.vy += dy * f; }
        });
      });
      edges.forEach(([a, b]) => {
        const p = P[a]!, q = P[b]!;
        const dx = q.x - p.x, dy = q.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = (d - 150) * 0.0004;
        if (drag.current !== a) { p.vx += (dx / d) * f * d * 0.005; p.vy += (dy / d) * f * d * 0.005; }
        if (drag.current !== b) { q.vx -= (dx / d) * f * d * 0.005; q.vy -= (dy / d) * f * d * 0.005; }
      });
      let anyMoving = false;
      Object.entries(P).forEach(([id, p]) => {
        if (drag.current === id) { anyMoving = true; return; }
        p.vx *= 0.94; p.vy *= 0.94;
        // cap speed so forces can't stack into a visible jump
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 0.5) { p.vx = (p.vx / sp) * 0.5; p.vy = (p.vy / sp) * 0.5; }
        // dead zone: below this speed the node is fully at rest, no micro-movement
        if (sp < 0.25) { p.vx = 0; p.vy = 0; } else anyMoving = true;
        p.x = Math.min(730, Math.max(30, p.x + p.vx));
        p.y = Math.min(325, Math.max(35, p.y + p.vy));
      });
      tick((n) => n + 1);
      // once every node has been at rest for ~2s, stop the loop entirely
      restFrames = anyMoving ? 0 : restFrames + 1;
      if (restFrames > 120) { running = false; return; }
      raf = requestAnimationFrame(step);
    };
    restart.current = () => {
      if (running) return;
      running = true;
      restFrames = 0;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const toSvg = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 760, y: ((e.clientY - r.top) / r.height) * 390 };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    moved.current = true;
    const p = pos.current[drag.current]!;
    const { x, y } = toSvg(e);
    p.x = x; p.y = y; p.vx = 0; p.vy = 0;
  };
  const P = pos.current;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-lg border border-border bg-card p-2 md:col-span-2">
        <svg ref={svg} viewBox="0 0 760 390" className="w-full touch-none select-none" role="img" aria-label="Topic map"
          onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
          {edges.map(([a, b]) => {
            const A = P[a]!, B = P[b]!;
            const on = a === sel || b === sel;
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={on ? "var(--accent)" : "var(--border)"} strokeWidth={on ? 3 : 2} />;
          })}
          {topics.map((t) => {
            const p = P[t.id]!;
            const active = t.id === sel;
            const near = linked.has(t.id);
            return (
              <g key={t.id} className="cursor-grab active:cursor-grabbing" role="button" aria-label={t.label}
                onPointerDown={(e) => { drag.current = t.id; moved.current = false; (e.target as Element).setPointerCapture?.(e.pointerId); }}
                onClick={() => { if (!moved.current) setSel(t.id); }}>
                <circle cx={p.x} cy={p.y} r={active ? 30 : 24} fill={active ? "var(--primary)" : near ? "var(--secondary)" : "var(--card)"} stroke="var(--primary)" strokeWidth={2} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill={active ? "var(--primary-foreground)" : "var(--foreground)"}>D{t.day}</text>
                <text x={p.x} y={p.y + 48} textAnchor="middle" fontSize="13" fontFamily="var(--font-sans)" fill="var(--foreground)">{t.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="rounded-lg border-l-4 border-primary bg-card p-5 shadow-sm">
        <p className="font-mono text-xs text-primary">[!day {cur.day}]</p>
        <h3 className="mt-2 text-2xl font-semibold">{cur.label}</h3>
        <p className="mt-3 leading-relaxed">{cur.note}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">click a node to explore · drag to play →</p>
      </div>
    </div>
  );
}
