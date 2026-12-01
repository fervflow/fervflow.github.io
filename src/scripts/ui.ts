import { initPalette } from "./palette";
import { initTheme } from "./theme";

const isEditable = (target: EventTarget | null): boolean => {
  const el = target as HTMLElement | null;
  if (!el) return false;
  if (el.isContentEditable) return true;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
};

function initClock(): void {
  const clocks = document.querySelectorAll<HTMLElement>("[data-clock]");
  if (!clocks.length) return;

  const tick = (): void => {
    const now = new Date();
    for (const clock of clocks) {
      const locale = clock.dataset.locale ?? "en-GB";
      clock.textContent = new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      clock.setAttribute("datetime", now.toISOString());
    }
  };

  tick();
  window.setInterval(tick, 30_000);
}

/** `g` then `h|p|a|c` — the same hints the palette shows. */
function initQuickNav(): void {
  const targets: Record<string, string | undefined> = {
    h: document.body.dataset.home,
    p: document.body.dataset.projects,
    a: document.body.dataset.about,
    c: document.body.dataset.contact,
  };

  let armedAt = 0;

  document.addEventListener("keydown", (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      isEditable(event.target)
    ) {
      return;
    }

    if (event.key === "g") {
      armedAt = Date.now();
      return;
    }

    if (Date.now() - armedAt > 1200) return;
    const target = targets[event.key.toLowerCase()];
    armedAt = 0;
    if (!target) return;
    event.preventDefault();
    window.location.assign(target);
  });
}

initTheme();
initPalette();
initClock();
initQuickNav();
