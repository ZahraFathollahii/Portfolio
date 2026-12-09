"use client";

import { lazy, useId, useRef, useState } from "react";
import { FiTerminal } from "react-icons/fi";
import { IconButton } from "@/components/ui";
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
        <IconButton
          label={data.labels.open}
          title={data.labels.open}
          icon={FiTerminal}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => setOpen(true)}
          className="size-11 cursor-pointer text-accent hover:bg-accent-soft hover:text-accent"
        />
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
