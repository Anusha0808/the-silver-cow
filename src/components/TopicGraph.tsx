import { useState } from "react";
import { edges, topics } from "@/lib/camp";

export function TopicGraph() {
  const [sel, setSel] = useState("silver");
  const cur = topics.find((t) => t.id === sel)!;
  const byId = Object.fromEntries(topics.map((t) => [t.id, t]));
  const linked = new Set(edges.filter((e) => e.includes(sel)).flat());
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-lg border border-border bg-card p-2 md:col-span-2">
        <svg viewBox="0 0 760 390" className="w-full" role="img" aria-label="Topic map">
          {edges.map(([a, b]) => {
            const A = byId[a]!, B = byId[b]!;
            const on = a === sel || b === sel;
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={on ? "var(--accent)" : "var(--border)"} strokeWidth={on ? 3 : 2} />;
          })}
          {topics.map((t) => {
            const active = t.id === sel;
            const near = linked.has(t.id);
            return (
              <g key={t.id} onClick={() => setSel(t.id)} className="cursor-pointer" role="button" aria-label={t.label}>
                <circle cx={t.x} cy={t.y} r={active ? 30 : 24} fill={active ? "var(--primary)" : near ? "var(--secondary)" : "var(--card)"} stroke="var(--primary)" strokeWidth={2} style={{ transition: "all .2s" }} />
                <text x={t.x} y={t.y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill={active ? "var(--primary-foreground)" : "var(--foreground)"}>D{t.day}</text>
                <text x={t.x} y={t.y + 48} textAnchor="middle" fontSize="13" fontFamily="var(--font-sans)" fill="var(--foreground)">{t.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="rounded-lg border-l-4 border-primary bg-card p-5 shadow-sm">
        <p className="font-mono text-xs text-primary">[!day {cur.day}]</p>
        <h3 className="mt-2 text-2xl font-semibold">{cur.label}</h3>
        <p className="mt-3 leading-relaxed">{cur.note}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">click any node to explore →</p>
      </div>
    </div>
  );
}
