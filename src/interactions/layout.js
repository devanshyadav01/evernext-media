export function bindLayout(path, signal) {
  const header = document.querySelector('[data-testid="site-header"]');
  const toggle = header.querySelector('[data-testid="mobile-menu-toggle"]');
  const menu = header.querySelector("#mobile-menu");
  const icon = toggle.querySelector("svg");
  const original = icon.innerHTML;
  const close = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  const progress = document.querySelector('[class*="z-[70]"]');

  header.querySelectorAll("nav a").forEach((link) => {
    if (link.getAttribute("href") === path && path !== "/")
      link.setAttribute("aria-current", "page");
  });
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    icon.innerHTML = open ? close : original;
  }
  toggle.addEventListener("click", () => setMenu(menu.hidden), { signal });
  menu.addEventListener(
    "click",
    (event) => {
      if (event.target.closest("a")) setMenu(false);
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    },
    { signal },
  );

  function scroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
    if (progress) {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - innerHeight,
      );
      progress.style.opacity = window.scrollY > 15 ? "1" : "0";
      progress.style.transform = `scaleX(${Math.min(1, window.scrollY / total)})`;
    }
  }
  window.addEventListener("scroll", scroll, { passive: true, signal });
  scroll();
}
