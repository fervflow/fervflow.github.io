let timer: number | undefined;

/** Small, dependency-free feedback pill. */
export function showToast(message: string): void {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("is-visible");
  window.clearTimeout(timer);
  timer = window.setTimeout(() => el.classList.remove("is-visible"), 2200);
}
