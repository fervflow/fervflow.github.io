import { toggleTheme } from "./theme";

type ProjectEntry = {
  slug: string;
  title: string;
  year: number;
  status: string;
};

type ShellData = {
  prompt: string;
  strings: {
    help: string;
    whoami: string;
    about: string;
    unknown: string;
    openUsage: string;
    openMissing: string;
    noProjects: string;
    theme: string;
    cv: string;
    contact: string;
  };
  projects: ProjectEntry[];
  links: { projects: string; home: string; cv: string };
};

const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "open",
  "cat",
  "cv",
  "contact",
  "theme",
  "clear",
];

const fill = (template: string, vars: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? vars[key]! : match,
  );

export function initShell(): void {
  const dataEl = document.getElementById("shell-data");
  const form = document.querySelector<HTMLFormElement>("[data-shell-form]");
  const input = document.querySelector<HTMLInputElement>("[data-shell-input]");
  const log = document.querySelector<HTMLElement>("[data-shell-log]");
  if (!dataEl || !form || !input || !log) return;

  let data: ShellData;
  try {
    data = JSON.parse(dataEl.textContent ?? "{}") as ShellData;
  } catch {
    return;
  }

  const history: string[] = [];
  let historyIndex = -1;

  const scroll = (): void => {
    log.scrollTop = log.scrollHeight;
  };

  const printCommand = (line: string): void => {
    const row = document.createElement("p");
    row.className = "shell__cmd";

    const prompt = document.createElement("span");
    prompt.className = "shell__prompt";
    prompt.textContent = data.prompt;

    const path = document.createElement("span");
    path.className = "shell__path";
    path.textContent = "~";

    const sigil = document.createElement("span");
    sigil.className = "shell__sigil";
    sigil.textContent = "$";

    const cmd = document.createElement("span");
    cmd.textContent = line;

    row.append(prompt, path, sigil, cmd);
    log.append(row);
    scroll();
  };

  const output = (text: string, kind: "out" | "err" = "out"): void => {
    const pre = document.createElement("pre");
    pre.textContent = text;
    if (kind === "err") pre.classList.add("err");
    log.append(pre);
    scroll();
  };

  const listProjects = (): string => {
    if (!data.projects.length) return data.strings.noProjects;
    return data.projects
      .map(
        (project) =>
          `${project.year}  ${project.slug.padEnd(20)} ${project.title}  (${project.status})`,
      )
      .join("\n");
  };

  const run = (raw: string): void => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    printCommand(trimmed);

    const [command, ...args] = trimmed.split(/\s+/);

    switch (command) {
      case "help":
        output(data.strings.help);
        break;
      case "whoami":
        output(data.strings.whoami);
        break;
      case "ls": {
        const target = args[0];
        if (!target || target === "projects" || target === "~/projects") {
          output(listProjects());
        } else {
          output(fill(data.strings.unknown, { cmd: trimmed }), "err");
        }
        break;
      }
      case "open": {
        if (!args[0]) {
          output(data.strings.openUsage, "err");
          break;
        }
        const project = data.projects.find((p) => p.slug === args[0]);
        if (!project) {
          output(fill(data.strings.openMissing, { slug: args[0] }), "err");
          break;
        }
        window.location.assign(
          `${data.links.projects}${encodeURIComponent(project.slug)}/`,
        );
        break;
      }
      case "cat": {
        const target = args[0] ?? "";
        if (target === "about" || target === "about.md") {
          output(data.strings.about);
        } else {
          output(fill(data.strings.unknown, { cmd: trimmed }), "err");
        }
        break;
      }
      case "cv": {
        if (data.links.cv) window.location.assign(data.links.cv);
        else output(data.strings.cv);
        break;
      }
      case "contact":
        output(data.strings.contact);
        break;
      case "theme": {
        const next = toggleTheme();
        output(fill(data.strings.theme, { theme: next }));
        break;
      }
      case "clear":
        log.replaceChildren();
        break;
      default:
        output(fill(data.strings.unknown, { cmd: command }), "err");
    }
  };

  const complete = (): void => {
    const value = input.value;
    const parts = value.trimStart().split(/\s+/);

    if (parts.length <= 1) {
      const matches = COMMANDS.filter((command) =>
        command.startsWith(parts[0] ?? ""),
      );
      if (matches.length === 1) input.value = `${matches[0]} `;
      else if (matches.length > 1) output(matches.join("  "));
      return;
    }

    if (parts[0] === "open") {
      const partial = parts[parts.length - 1] ?? "";
      const matches = data.projects.filter((project) =>
        project.slug.startsWith(partial),
      );
      if (matches.length === 1) input.value = `open ${matches[0]!.slug}`;
      else if (matches.length > 1)
        output(matches.map((project) => project.slug).join("  "));
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;
    if (!value.trim()) return;
    history.push(value.trim());
    historyIndex = history.length;
    input.value = "";
    run(value);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        input.value = history[historyIndex] ?? "";
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        input.value = history[historyIndex] ?? "";
      } else {
        historyIndex = history.length;
        input.value = "";
      }
    } else if (event.key === "Tab") {
      event.preventDefault();
      complete();
    }
  });

  document.querySelectorAll<HTMLElement>("[data-shell-cmd]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.dataset.shellCmd;
      if (!command) return;
      run(command);
      input.focus();
    });
  });

  log.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) return;
    input.focus();
  });

  scroll();
}
