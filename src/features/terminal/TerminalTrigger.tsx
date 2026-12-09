"use client";

import { lazy, useId, useRef, useState } from "react";
import { FiArrowUpRight, FiTerminal } from "react-icons/fi";
import { InteractiveBoundary } from "@/components/ui/InteractiveBoundary";
import type { TerminalData } from "./types";

const DeveloperTerminal = lazy(() => import("./DeveloperTerminal"));

export function TerminalTrigger({ data }: { data: TerminalData }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLSpanElement>(null);
  const id = useId();
  function close() {
    setOpen(false);
    trigger.current?.querySelector("button")?.focus();
  }
  return (
    <>
      <span ref={trigger} className="inline-flex">
        <button
          type="button"
          aria-label={data.labels.open}
          title={data.labels.open}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen(true)}
          className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-control border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
        >
          <FiTerminal aria-hidden className="size-4 shrink-0 text-accent" />
          <span>{data.labels.trigger}</span>
          <FiArrowUpRight
            aria-hidden
            className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100"
          />
        </button>
      </span>
      {open && (
        <InteractiveBoundary
          loading={data.labels.loading}
          error={data.labels.error}
          reload={data.labels.reload}
        >
          <DeveloperTerminal id={id} data={data} onClose={close} />
        </InteractiveBoundary>
      )}
    </>
  );
}
