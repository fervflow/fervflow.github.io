import { toggleTheme } from "./theme";
import { showToast } from "./toast";

const isEditable = (target: EventTarget | null): boolean => {
  const el = target as HTMLElement | null;
  if (!el) return false;
  if (el.isContentEditable) return true;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
};

const normalize = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

let dialog: HTMLDialogElement | null = null;
let input: HTMLInputElement | null = null;
let list: HTMLElement | null = null;
let empty: HTMLElement | null = null;
let visible: HTMLElement[] = [];
let active = -1;
let copiedLabel = "copied";
let ready = false;

function options(): HTMLElement[] {
  return list
    ? Array.from(list.querySelectorAll<HTMLElement>('[role="option"]'))
    : [];
}

function setActive(index: number): void {
  active = index;
  options().forEach((option) => {
    option.classList.remove("is-active");
    option.setAttribute("aria-selected", "false");
  });

  if (!input) return;
  const option = visible[index];
  if (!option) {
    input.removeAttribute("aria-activedescendant");
    return;
  }
  option.classList.add("is-active");
  option.setAttribute("aria-selected", "true");
  input.setAttribute("aria-activedescendant", option.id);
  option.scrollIntoView({ block: "nearest" });
}

function filter(query: string): void {
  if (!list) return;
  const needle = normalize(query);
  visible = [];

  options().forEach((option) => {
    const haystack = normalize(
      `${option.dataset.keywords ?? ""} ${option.textContent ?? ""}`,
    );
    const match = needle === "" || haystack.includes(needle);
    option.hidden = !match;
    if (match) visible.push(option);
  });

  // A heading is only useful if something under it survived the filter.
  list.querySelectorAll<HTMLElement>(".palette__group").forEach((heading) => {
    let node = heading.nextElementSibling as HTMLElement | null;
    let hasMatch = false;
    while (node && !node.classList.contains("palette__group")) {
      if (node.classList.contains("palette__item") && !node.hidden) {
        hasMatch = true;
        break;
      }
      node = node.nextElementSibling as HTMLElement | null;
    }
    heading.hidden = !hasMatch;
  });

  if (empty) empty.hidden = visible.length > 0;
  setActive(visible.length > 0 ? 0 : -1);
}

function move(delta: number): void {
  if (!visible.length) return;
  setActive((active + delta + visible.length) % visible.length);
}

function activate(option: HTMLElement): void {
  const { href: target, action, email } = option.dataset;

  if (target) {
    window.location.assign(target);
    return;
  }

  if (action === "copy" && email) {
    const done = () => {
      showToast(copiedLabel);
      dialog?.close();
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(done, () => {
        window.location.href = `mailto:${email}`;
      });
    } else {
      window.location.href = `mailto:${email}`;
    }
    return;
  }

  if (action === "theme") {
    toggleTheme();
    dialog?.close();
    return;
  }

  if (action === "top") {
    dialog?.close();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function openPalette(): void {
  if (!ready) initPalette();
  if (!dialog) return;
  if (!dialog.open) dialog.showModal();
  input?.setAttribute("aria-expanded", "true");
  if (input) input.value = "";
  filter("");
  input?.focus();
}

export function initPalette(): void {
  if (ready) return;
  dialog = document.getElementById("palette") as HTMLDialogElement | null;
  if (!dialog) return;

  input = dialog.querySelector<HTMLInputElement>(".palette__input");
  list = dialog.querySelector<HTMLElement>(".palette__list");
  empty = dialog.querySelector<HTMLElement>(".palette__empty");
  if (!input || !list) return;

  copiedLabel = dialog.dataset.copied ?? copiedLabel;
  ready = true;

  input.addEventListener("input", () => filter(input!.value));

  input.addEventListener("keydown", (event) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Home":
        event.preventDefault();
        setActive(visible.length ? 0 : -1);
        break;
      case "End":
        event.preventDefault();
        setActive(visible.length - 1);
        break;
      case "Enter": {
        event.preventDefault();
        const option = visible[active];
        if (option) activate(option);
        break;
      }
    }
  });

  list.addEventListener("click", (event) => {
    const option = (event.target as HTMLElement).closest<HTMLElement>(
      ".palette__item",
    );
    if (option) activate(option);
  });

  list.addEventListener("mousemove", (event) => {
    const option = (event.target as HTMLElement).closest<HTMLElement>(
      ".palette__item",
    );
    if (!option) return;
    const index = visible.indexOf(option);
    if (index !== -1 && index !== active) setActive(index);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog?.close();
  });

  dialog.addEventListener("close", () => {
    input?.setAttribute("aria-expanded", "false");
    options().forEach((option) => option.classList.remove("is-active"));
  });

  document.querySelectorAll<HTMLElement>("[data-palette-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (dialog?.open) dialog.close();
      else openPalette();
    });
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog?.open) dialog.close();
      else openPalette();
      return;
    }
    if (event.key === "/" && !dialog?.open && !isEditable(event.target)) {
      event.preventDefault();
      openPalette();
    }
  });

  filter("");
}
