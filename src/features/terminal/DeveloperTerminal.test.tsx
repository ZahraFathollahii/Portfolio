import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TerminalTrigger } from "./TerminalTrigger";
import DeveloperTerminal from "./DeveloperTerminal";
import { getTerminalData } from "./getTerminalData";
import { completeCommand, executeCommand } from "./commands";

beforeEach(() => {
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    },
  });
});

async function openTerminal(locale: "en" | "fa" = "en") {
  const data = await getTerminalData(locale);
  const user = userEvent.setup();
  render(<TerminalTrigger data={data} />);
  const trigger = screen.getByRole("button", { name: data.labels.open });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(trigger.textContent).toBe("");
  expect(trigger).toHaveAttribute("title", data.labels.open);
  await user.click(trigger);
  const input = await screen.findByRole("textbox", { name: data.labels.input });
  await waitFor(() => expect(input).toHaveFocus());
  return { data, user, input, trigger };
}

async function run(
  user: ReturnType<typeof userEvent.setup>,
  input: HTMLElement,
  command: string,
) {
  await user.type(input, command);
  await user.keyboard("{Enter}");
}

describe("developer terminal", () => {
  it("opens from the footer trigger, welcomes visitors, and restores focus on Escape", async () => {
    const { user, trigger } = await openTerminal();
    expect(screen.getByText(/Welcome, curious developer/)).toBeVisible();
    // jsdom has no native Escape-to-cancel behavior; dispatch the browser's cancel event.
    await user.keyboard("{Escape}");
    fireEvent(
      screen.getByRole("dialog"),
      new Event("cancel", { cancelable: true }),
    );
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("executes normalized commands, renders links, and safely displays unknown input", async () => {
    const { user, input, data } = await openTerminal();
    await run(user, input, "  WhOaMi  ");
    expect(screen.getByRole("log")).toHaveTextContent("Zahra Fathollahi");
    await run(user, input, "github");
    expect(screen.getByRole("link", { name: /github.com/ })).toHaveAttribute(
      "href",
      data.outputs.github[0]?.href,
    );
    await run(user, input, "<img src=x onerror=alert(1)>");
    expect(screen.getByText(data.labels.unknown)).toBeVisible();
    expect(screen.getByRole("log").querySelector("img")).toBeNull();
  });

  it("recalls history and restores an unfinished draft, completes commands and permits Shift+Tab", async () => {
    const { user, input } = await openTerminal();
    await run(user, input, "coffee");
    await run(user, input, "skills");
    await user.type(input, "draft");
    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("skills");
    await user.keyboard("{ArrowUp}");
    expect(input).toHaveValue("coffee");
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(input).toHaveValue("draft");
    await user.clear(input);
    await user.type(input, "gano");
    await user.tab();
    expect(input).toHaveValue("ganotic");
    expect(input).toHaveFocus();
    await user.tab({ shift: true });
    expect(input).not.toHaveFocus();
    await user.click(input);
    await user.clear(input);
    await user.type(input, "c");
    await user.tab();
    expect(screen.getByRole("status")).toHaveTextContent(
      "contact · coffee · clear",
    );
  });

  it("clears visible output and closes through exit", async () => {
    const { user, input, trigger } = await openTerminal();
    await run(user, input, "coffee");
    await run(user, input, "clear");
    expect(screen.queryByText(/Caffeine dependency/)).toBeNull();
    expect(within(screen.getByRole("log")).queryByText("❯ coffee")).toBeNull();
    await run(user, input, "exit");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("localizes Persian output while retaining LTR command input and supports the close button", async () => {
    const { user, input, data, trigger } = await openTerminal("fa");
    expect(screen.getByRole("dialog")).toHaveAttribute("dir", "rtl");
    expect(input.closest("form")).toHaveAttribute("dir", "ltr");
    await run(user, input, "help");
    expect(screen.getByRole("log")).toHaveTextContent(
      data.labels.commands.whoami,
    );
    await user.click(screen.getByRole("button", { name: data.labels.close }));
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("scrolls output to the latest command", async () => {
    const data = await getTerminalData("en");
    render(<DeveloperTerminal id="terminal" data={data} onClose={vi.fn()} />);
    const log = screen.getByRole("log");
    Object.defineProperty(log, "scrollHeight", {
      configurable: true,
      value: 1000,
    });
    const user = userEvent.setup();
    await run(user, screen.getByRole("textbox"), "help");
    expect(log.scrollTop).toBe(1000);
  });
});

describe("simulated command registry", () => {
  it("uses existing portfolio content and exposes every specified command", async () => {
    const data = await getTerminalData("en");
    for (const command of Object.keys(data.labels.commands)) {
      const result = executeCommand(command.toUpperCase(), data);
      if (result.action === "output")
        expect(result.lines[0]?.text).not.toBe(data.labels.unknown);
    }
    expect(executeCommand(" ganotic ", data)).toMatchObject({
      action: "output",
      lines: expect.arrayContaining([
        expect.objectContaining({
          href: "/en/projects/ganotic/#under-the-hood",
        }),
      ]),
    });
    expect(executeCommand("constructor", data)).toEqual({
      action: "output",
      lines: [{ text: data.labels.unknown }],
    });
    expect(completeCommand("  GI")).toEqual(["github"]);
  });
});
