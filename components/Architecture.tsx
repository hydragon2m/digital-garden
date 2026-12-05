"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "../app/LanguageContext";

const W = 140;
const H = 52;

const nodes: Record<string, { x: number; y: number; label: string; sub: string }> = {
  client: { x: 90, y: 66, label: "Client", sub: "web / mobile" },
  order: { x: 290, y: 66, label: "Order Service", sub: "NestJS" },
  db: { x: 290, y: 196, label: "PostgreSQL", sub: "orders + outbox" },
  relay: { x: 290, y: 326, label: "Outbox Relay", sub: "Go worker" },
  broker: { x: 500, y: 326, label: "RabbitMQ", sub: "confirms + acks" },
  saga: { x: 500, y: 196, label: "Saga Orchestrator", sub: "state machine" },
  inventory: { x: 710, y: 126, label: "Inventory", sub: "reserve / release" },
  payment: { x: 710, y: 266, label: "Payment", sub: "charge" },
};

const edges: [string, string][] = [
  ["client", "order"],
  ["order", "db"],
  ["db", "relay"],
  ["relay", "broker"],
  ["broker", "saga"],
  ["saga", "inventory"],
  ["saga", "payment"],
];

/** Point where the segment from a's center toward b's center exits a's box (plus a small gap). */
function clip(a: { x: number; y: number }, b: { x: number; y: number }, gap = 6) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const sx = dx === 0 ? Infinity : (W / 2 + gap) / Math.abs(dx);
  const sy = dy === 0 ? Infinity : (H / 2 + gap) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return { x: a.x + dx * s, y: a.y + dy * s };
}

export default function Architecture() {
  const { content, t } = useLanguage();
  const { architecture } = content;
  const [mode, setMode] = useState<"happy" | "failure">("happy");
  const [step, setStep] = useState(0);

  const steps = mode === "happy" ? architecture.happyPath : architecture.failurePath;
  const current = steps[step];
  const activeNodes = new Set(current.nodes);
  const activeEdges = new Set(current.edges);
  const tone = current.failure ? "var(--danger)" : "var(--accent)";

  const switchMode = (m: "happy" | "failure") => {
    setMode(m);
    setStep(0);
  };

  return (
    <Section id="architecture" index="04" title={t("sectionArchitecture")}>
      <h3 className="text-2xl font-semibold tracking-tight text-fg">{architecture.title}</h3>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{architecture.intro}</p>

      <div className="mt-8 overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div role="tablist" className="flex gap-1 rounded-md bg-bg p-1">
            {(["happy", "failure"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                type="button"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === m ? "bg-surface text-fg shadow-sm" : "text-muted hover:text-fg"
                }`}
              >
                {m === "happy" ? t("happyPath") : t("failurePath")}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-2 font-mono text-xs text-subtle">
              {t("step")} {step + 1}/{steps.length}
            </span>
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              aria-label={t("prev")}
              className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-bg hover:text-fg disabled:opacity-30"
            >
              <ChevronLeft size={16} />
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                aria-label={t("next")}
                className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-bg hover:text-fg"
              >
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(0)}
                aria-label={t("reset")}
                className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-bg hover:text-fg"
              >
                <RotateCcw size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 800 392"
            className="block min-w-[640px] w-full"
            role="img"
            aria-label={architecture.title}
          >
            <defs>
              {["idle", "on"].map((k) => (
                <marker
                  key={k}
                  id={`arrow-${k}`}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill={k === "on" ? tone : "var(--subtle)"} />
                </marker>
              ))}
            </defs>

            {edges.map(([from, to]) => {
              const a = clip(nodes[from], nodes[to]);
              const b = clip(nodes[to], nodes[from]);
              const on = activeEdges.has(`${from}-${to}`);
              return (
                <line
                  key={`${from}-${to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={on ? tone : "var(--line)"}
                  strokeWidth={on ? 2 : 1.25}
                  strokeDasharray={on ? "6 4" : undefined}
                  markerEnd={`url(#arrow-${on ? "on" : "idle"})`}
                  style={{ transition: "stroke 200ms" }}
                >
                  {on && <animate attributeName="stroke-dashoffset" from="20" to="0" dur="0.8s" repeatCount="indefinite" />}
                </line>
              );
            })}

            {Object.entries(nodes).map(([id, n]) => {
              const on = activeNodes.has(id);
              return (
                <g key={id} style={{ transition: "opacity 200ms" }} opacity={on ? 1 : 0.55}>
                  <rect
                    x={n.x - W / 2}
                    y={n.y - H / 2}
                    width={W}
                    height={H}
                    rx={8}
                    fill="var(--bg)"
                    stroke={on ? tone : "var(--line)"}
                    strokeWidth={on ? 1.75 : 1}
                  />
                  <text
                    x={n.x}
                    y={n.y - 3}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight={600}
                    fill="var(--fg)"
                    fontFamily="var(--font-sans)"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 14}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--muted)"
                    fontFamily="var(--font-mono)"
                  >
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <ol className="border-t border-line">
          {steps.map((s, i) => (
            <li key={`${mode}-${i}`}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`flex w-full gap-4 px-5 py-3 text-left text-sm leading-relaxed transition-colors ${
                  i === step ? "bg-bg text-fg" : "text-muted hover:text-fg"
                }`}
              >
                <span
                  className={`shrink-0 pt-px font-mono text-xs ${
                    i === step ? (s.failure ? "text-danger" : "text-accent") : "text-subtle"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{t("tradeoffs")}</p>
        <ul className="mt-4 space-y-2.5">
          {architecture.tradeoffs.map((tr) => (
            <li key={tr} className="relative pl-5 text-[15px] leading-relaxed text-fg/85">
              <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" aria-hidden />
              {tr}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
