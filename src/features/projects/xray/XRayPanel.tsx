"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/i18n/settings";
import { cn } from "@/lib/cn";
import {
  architectureEdges,
  architectureNodes,
  cartFlowSources,
  type XRayContent,
} from "./architecture.data";

export default function XRayPanel({
  content: c,
  locale,
}: {
  content: XRayContent;
  locale: Locale;
}) {
  const [tab, setTab] = useState(0);
  const [node, setNode] = useState(0);
  const [step, setStep] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const selected = architectureNodes[node];
  const selectedNode = c.nodes[node];
  const selectedStep = c.steps[step];
  if (!selected || !selectedNode || !selectedStep) return null;
  const neighbors = architectureEdges.flatMap(([a, b]) =>
    a === selected.id ? [b] : b === selected.id ? [a] : [],
  );
  const point = (index: number) => ({
    x: index % 2 === 0 ? 25 : 75,
    y: Math.floor(index / 2) * 100 + 50,
  });

  return (
    <div className="mt-6 overflow-hidden rounded-card border border-border bg-surface">
      <div
        role="tablist"
        aria-label={c.entry}
        className="flex overflow-x-auto border-b border-border"
      >
        {c.tabs.map((label, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={tab === index}
            tabIndex={tab === index ? 0 : -1}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            className={cn(
              "min-h-14 min-w-0 flex-1 border-b-2 px-3 py-3 text-xs text-balance sm:text-sm",
              tab === index
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:text-text",
            )}
            onClick={() => setTab(index)}
            onKeyDown={(event) => {
              let next: number;
              if (event.key === "Home") next = 0;
              else if (event.key === "End") next = c.tabs.length - 1;
              else if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
              ) {
                const delta =
                  (event.key === "ArrowRight" ? 1 : -1) *
                  (locale === "fa" ? -1 : 1);
                next = (tab + delta + c.tabs.length) % c.tabs.length;
              } else return;
              event.preventDefault();
              setTab(next);
              tabs.current[next]?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {c.tabs.map((label, index) => (
        <div
          key={label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={tab !== index}
          tabIndex={0}
          className="p-4 sm:p-7"
        >
          {index === 0 && (
            <>
              <p className="max-w-3xl text-sm text-muted">{c.intro}</p>
              <div className="relative my-6" dir="ltr">
                <svg
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 300"
                  preserveAspectRatio="none"
                >
                  {architectureEdges.map(([a, b]) => {
                    const start = point(
                      architectureNodes.findIndex((n) => n.id === a),
                    );
                    const end = point(
                      architectureNodes.findIndex((n) => n.id === b),
                    );
                    return (
                      <line
                        key={`${a}-${b}`}
                        x1={start.x}
                        y1={start.y}
                        x2={end.x}
                        y2={end.y}
                        vectorEffect="non-scaling-stroke"
                        stroke="currentColor"
                        strokeWidth={
                          a === selected.id || b === selected.id ? 2 : 1
                        }
                        className={
                          a === selected.id || b === selected.id
                            ? "text-accent"
                            : "text-border"
                        }
                      />
                    );
                  })}
                </svg>
                <div className="relative grid grid-cols-2 gap-x-6 gap-y-10 py-4 sm:gap-x-16">
                  {architectureNodes.map((n, i) => (
                    <button
                      key={n.id}
                      type="button"
                      aria-pressed={node === i}
                      aria-controls={`${id}-node`}
                      onClick={() => setNode(i)}
                      dir={locale === "fa" ? "rtl" : "ltr"}
                      className={cn(
                        "min-h-20 rounded-control border bg-bg px-3 py-4 text-sm font-medium transition-colors",
                        node === i
                          ? "border-accent ring-1 ring-accent"
                          : neighbors.includes(n.id)
                            ? "border-accent/60"
                            : "border-border text-muted",
                      )}
                    >
                      {c.nodes[i]?.title ?? n.id}
                    </button>
                  ))}
                </div>
              </div>
              <section
                id={`${id}-node`}
                aria-live="polite"
                aria-atomic="true"
                className="rounded-card border border-border bg-bg p-5"
              >
                <h3 className="font-semibold">{selectedNode.title}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {(["responsibility", "dependencies", "purpose"] as const).map(
                    (key) => (
                      <div key={key}>
                        <dt className="font-medium">{c[key]}</dt>
                        <dd className="mt-1 text-muted">{selectedNode[key]}</dd>
                      </div>
                    ),
                  )}
                  <div>
                    <dt className="font-medium">{c.connections}</dt>
                    <dd className="mt-1 text-muted">
                      {architectureNodes
                        .flatMap((n, i) =>
                          neighbors.includes(n.id)
                            ? [c.nodes[i]?.title ?? n.id]
                            : [],
                        )
                        .join(" · ")}
                    </dd>
                  </div>
                </dl>
                <p
                  dir="ltr"
                  className="mt-4 text-start font-mono text-xs break-all text-muted"
                >
                  {selected.source}
                </p>
              </section>
            </>
          )}
          {index === 1 && (
            <ol className="space-y-6">
              {c.decisions.map((decision, i) => (
                <li
                  key={decision.title}
                  className="rounded-card border border-border bg-bg p-5"
                >
                  <p
                    lang="en"
                    dir="ltr"
                    className="font-mono text-xs text-accent"
                  >
                    ADR / 0{i + 1}
                  </p>
                  <h3 className="mt-2 font-semibold">{decision.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    {(
                      [
                        "context",
                        "approach",
                        "reasoning",
                        "benefits",
                        "tradeoffs",
                      ] as const
                    ).map((key) => (
                      <div key={key}>
                        <dt className="font-medium">{c[key]}</dt>
                        <dd className="mt-1 text-muted">{decision[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
          )}
          {index === 2 && (
            <>
              <p className="mb-5 text-sm text-muted">{c.flowIntro}</p>
              <div className="grid gap-6 sm:grid-cols-2">
                <ol className="space-y-2 border-s border-border ps-4">
                  {c.steps.map((item, i) => (
                    <li key={item.title}>
                      <button
                        type="button"
                        aria-pressed={step === i}
                        aria-controls={`${id}-step`}
                        onClick={() => setStep(i)}
                        className={cn(
                          "min-h-11 w-full rounded-control border px-4 py-3 text-start text-sm",
                          step === i
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-border bg-bg text-muted hover:text-text",
                        )}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
                </ol>
                <section
                  id={`${id}-step`}
                  aria-live="polite"
                  aria-atomic="true"
                  className="self-start rounded-card border border-border bg-bg p-5"
                >
                  <h3 className="font-semibold">{selectedStep.title}</h3>
                  <p className="mt-3 text-sm text-muted">{selectedStep.body}</p>
                  <p
                    dir="ltr"
                    className="mt-4 text-start font-mono text-xs break-all text-muted"
                  >
                    {cartFlowSources[step]}
                  </p>
                </section>
              </div>
            </>
          )}
        </div>
      ))}
      <p className="border-t border-border px-5 py-4 text-xs text-muted">
        {c.evidence}
      </p>
    </div>
  );
}
