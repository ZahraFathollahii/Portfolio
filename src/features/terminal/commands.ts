import type { TerminalData, TerminalLine } from "./types";

export const commands = [
  "help",
  "whoami",
  "skills",
  "projects",
  "ganotic",
  "experience",
  "github",
  "linkedin",
  "contact",
  "coffee",
  "bug",
  "sudo",
  "hire",
  "clear",
  "exit",
] as const;
export type TerminalCommand = (typeof commands)[number];
export type CommandResult =
  | { action: "output"; lines: TerminalLine[] }
  | { action: "clear" }
  | { action: "exit" };
export const normalizeCommand = (value: string) => value.trim().toLowerCase();
export const completeCommand = (value: string) =>
  commands.filter((command) => command.startsWith(normalizeCommand(value)));

/** A closed command registry: data in, display-only results out. No shell or network access. */
export function executeCommand(
  value: string,
  data: TerminalData,
): CommandResult {
  const command = normalizeCommand(value);
  if (command === "clear" || command === "exit") return { action: command };
  if (command === "help")
    return {
      action: "output",
      lines: commands.map((name) => ({
        text: `${name.padEnd(12)} ${data.labels.commands[name]}`,
      })),
    };
  if (
    command === "coffee" ||
    command === "bug" ||
    command === "sudo" ||
    command === "hire"
  )
    return { action: "output", lines: [{ text: data.labels[command] }] };
  if (Object.hasOwn(data.outputs, command))
    return {
      action: "output",
      lines: data.outputs[command as keyof TerminalData["outputs"]],
    };
  return { action: "output", lines: [{ text: data.labels.unknown }] };
}
