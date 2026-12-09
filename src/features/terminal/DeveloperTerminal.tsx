"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FiX } from "react-icons/fi";
import { IconButton } from "@/components/ui";
import { completeCommand, executeCommand } from "./commands";
import type { TerminalData, TerminalEntry } from "./types";
import styles from "./Terminal.module.css";

export default function DeveloperTerminal({
  id,
  data,
  onClose,
}: {
  id: string;
  data: TerminalData;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [completion, setCompletion] = useState("");
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const modal = dialog.current;
    modal?.showModal();
    input.current?.focus();
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (modal?.open) modal.close();
    };
  }, []);
  useEffect(() => {
    const region = output.current;
    if (region) region.scrollTop = region.scrollHeight;
  }, [entries, completion]);

  function close() {
    dialog.current?.close();
  }
  function submit() {
    const command = value.trim();
    if (!command) return;
    const result = executeCommand(command, data);
    // Bound a long-lived session's memory while keeping recent history useful.
    setHistory((items) => [...items.slice(-99), command]);
    setPosition(null);
    setDraft("");
    setValue("");
    setCompletion("");
    if (result.action === "exit") {
      close();
      return;
    }
    if (result.action === "clear") {
      setEntries([]);
      setCleared(true);
      return;
    }
    setEntries((items) => [
      ...items.slice(-99),
      { command, lines: result.lines },
    ]);
    input.current?.focus();
  }
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (
      event.nativeEvent.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      if (!history.length) return;
      if (position === null) {
        if (event.key === "ArrowDown") return;
        setDraft(value);
        setPosition(history.length - 1);
        setValue(history[history.length - 1] ?? "");
      } else {
        const next =
          event.key === "ArrowUp" ? Math.max(0, position - 1) : position + 1;
        setPosition(next >= history.length ? null : next);
        setValue(next >= history.length ? draft : (history[next] ?? ""));
      }
      setCompletion("");
    }
    if (event.key === "Tab" && !event.shiftKey && value.trim()) {
      const matches = completeCommand(value);
      if (matches.length) {
        event.preventDefault();
        if (matches.length === 1) {
          setValue(matches[0] ?? "");
          setCompletion("");
        } else setCompletion(matches.join(" · "));
      }
    }
  }

  return (
    <dialog
      id={id}
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-welcome`}
      dir={data.locale === "fa" ? "rtl" : "ltr"}
      onClose={(event) => {
        if (event.currentTarget.open) return;
        closeTimer.current = setTimeout(
          onClose,
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
            ? 0
            : 160,
        );
      }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className={`${styles.window} m-auto w-[calc(100%-1rem)] max-w-3xl overflow-hidden rounded-card border border-border bg-bg p-0 text-text shadow-card backdrop:bg-scrim`}
    >
      <div
        className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2"
        dir="ltr"
      >
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-muted/50" />
          <span className="size-2 rounded-full bg-muted/35" />
          <span className="size-2 rounded-full bg-muted/20" />
        </div>
        <h2
          id={`${id}-title`}
          lang="en"
          className="font-mono text-xs sm:text-sm"
        >
          zahra@portfolio ~
        </h2>
        <IconButton label={data.labels.close} icon={FiX} onClick={close} />
      </div>
      <div
        ref={output}
        role="log"
        aria-label={data.labels.history}
        aria-live="polite"
        aria-relevant="additions"
        tabIndex={0}
        className="h-[min(55dvh,26rem)] overflow-y-auto overscroll-contain p-4 font-mono text-sm leading-7 break-words sm:p-6"
      >
        <p
          id={`${id}-welcome`}
          className={cleared ? "sr-only" : "mb-6 whitespace-pre-line"}
        >
          {data.labels.welcome}
        </p>
        {entries.map((entry, index) => (
          <div key={index} className="mb-5">
            <p dir="ltr" lang="en" className="text-start font-mono">
              <span aria-hidden className="text-accent">
                ❯{" "}
              </span>
              {entry.command}
            </p>
            <div className="mt-1 whitespace-pre-wrap text-muted">
              {entry.lines.map((line, i) => (
                <p key={i} dir="auto">
                  {line.href ? (
                    <a
                      href={line.href}
                      dir="auto"
                      onClick={close}
                      className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                    >
                      {line.text}
                    </a>
                  ) : (
                    <span>{line.text}</span>
                  )}
                </p>
              ))}
            </div>
          </div>
        ))}
        {completion && (
          <p dir="ltr" role="status" className="font-mono text-muted">
            {completion}
          </p>
        )}
      </div>
      <form
        dir="ltr"
        className="flex items-center gap-3 border-t border-border bg-surface px-4 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <label htmlFor={`${id}-input`} className="sr-only">
          {data.labels.input}
        </label>
        <span aria-hidden className="font-mono text-accent">
          ❯
        </span>
        <input
          id={`${id}-input`}
          ref={input}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setPosition(null);
            setCompletion("");
          }}
          onKeyDown={keyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="send"
          maxLength={256}
          className="min-h-11 min-w-0 flex-1 rounded-control bg-transparent px-2 font-mono text-base text-text outline-offset-2"
          lang="en"
        />
        <span aria-hidden className={`${styles.cursor} h-4 w-1.5 bg-accent`} />
        <button
          type="submit"
          className="min-h-11 rounded-control border border-border px-3 text-sm text-muted hover:text-text"
        >
          {data.labels.run}
        </button>
      </form>
    </dialog>
  );
}
