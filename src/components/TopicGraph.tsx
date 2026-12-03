import { useCallback, useEffect, useRef, useState } from "react";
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

  // Calm spring physics: every node eases back to its home spot, nodes nudge
  // each other apart only when crowded (e.g. while one is dragged), and the
  // loop stops entirely once everything has settled, so nothing jitters at rest.
  const raf = useRef(0);
  const kick = useCallback(() => {
    if (raf.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches && !drag.current) {
      // no animation: snap straight home
      topics.forEach((t) => Object.assign(pos.current[t.id]!, { x: t.x, y: t.y, vx: 0, vy: 0 }));
      tick((n) => n + 1);
      return;
    }
    let last = performance.now();
    const K = 55; // spring strength towards home (1/s²)
    const C = 2 * Math.sqrt(K); // critical damping: no overshoot, no wobble
    const GAP = 75; // nodes closer than this push apart
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30); // frame-rate independent
      last = now;
      const P = pos.current;
      let busy = !!drag.current;
      topics.forEach((a) => {
        if (drag.current === a.id) return;
        const p = P[a.id]!;
        let ax = K * (a.x - p.x) - C * p.vx;
        let ay = K * (a.y - p.y) - C * p.vy;
        topics.forEach((b) => {
          if (a === b) return;
          const q = P[b.id]!;
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < GAP) { const f = (GAP - d) * 40 / d; ax += dx * f; ay += dy * f; }
        });
        p.vx += ax * dt; p.vy += ay * dt;
        p.x = Math.min(730, Math.max(30, p.x + p.vx * dt));
        p.y = Math.min(325, Math.max(35, p.y + p.vy * dt));
        if (Math.hypot(p.vx, p.vy) > 1 || Math.hypot(a.x - p.x, a.y - p.y) > 0.5) busy = true;
      });
      if (!busy) {
        topics.forEach((t) => Object.assign(P[t.id]!, { x: t.x, y: t.y, vx: 0, vy: 0 }));
        raf.current = 0;
        tick((n) => n + 1);
        return;
      }
      tick((n) => n + 1);
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const toSvg = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 760, y: ((e.clientY - r.top) / r.height) * 390 };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    moved.current = true;
    const p = pos.current[drag.current]!;
    const { x, y } = toSvg(e);
    p.x = Math.min(730, Math.max(30, x)); p.y = Math.min(325, Math.max(35, y)); p.vx = 0; p.vy = 0;
    if (!raf.current) tick((n) => n + 1);
  };
  const release = () => { if (drag.current) { drag.current = null; kick(); } };
  const P = pos.current;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-lg border border-border bg-card p-2 md:col-span-2">
        <svg ref={svg} viewBox="0 0 760 390" className="w-full touch-none select-none" role="img" aria-label="Topic map"
          onPointerMove={onMove} onPointerUp={release} onPointerCancel={release} onPointerLeave={release}>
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
                onPointerDown={(e) => { drag.current = t.id; moved.current = false; kick(); (e.target as Element).setPointerCapture?.(e.pointerId); }}
                onClick={() => { if (!moved.current) setSel(t.id); }}>
                <circle cx={p.x} cy={p.y} r={active ? 30 : 24} fill={active ? "var(--primary)" : near ? "var(--secondary)" : "var(--card)"} stroke="var(--primary)" strokeWidth={2} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={t.code.length > 3 ? "8" : "10"} fontFamily="var(--font-mono)" fill={active ? "var(--primary-foreground)" : "var(--foreground)"}>{t.code}</text>
                <text x={p.x} y={p.y + 48} textAnchor="middle" fontSize="13" fontFamily="var(--font-sans)" fill="var(--foreground)">{t.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="rounded-lg border-l-4 border-primary bg-card p-5 shadow-sm">
        <p className="font-mono text-xs text-primary">[explore topic]</p>
        <h3 className="mt-2 text-2xl font-semibold">{cur.label}</h3>
        <p className="mt-3 leading-relaxed">{cur.note}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">click a node to explore · drag to play →</p>
      </div>
    </div>
  );
}
