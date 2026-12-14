export function paintHero(section) {
  const canvas = section.querySelector("canvas");
  const cursor = section.querySelector('[data-testid="hero-cursor"]');
  const context = canvas.getContext("2d");
  const controller = new AbortController();
  const { signal } = controller;
  let seed = 179;

  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const points = Array.from({ length: 54 }, () => ({
    x: random(),
    y: random(),
    radius: 0.45 + random() * 1.65,
    alpha: 0.12 + random() * 0.55,
  }));

  function draw() {
    if (!context) return;
    const width = section.clientWidth;
    const height = section.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
    for (const point of points.slice(0, width < 768 ? 25 : 54)) {
      context.beginPath();
      context.arc(
        width * point.x,
        height * point.y,
        point.radius,
        0,
        Math.PI * 2,
      );
      context.fillStyle = `rgba(229, 199, 107, ${point.alpha})`;
      context.fill();
    }
  }

  const resize = new ResizeObserver(draw);
  resize.observe(section);
  draw();
  if (window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) {
    section.addEventListener(
      "pointermove",
      (event) => {
        const rectangle = section.getBoundingClientRect();
        const link = event.target.closest("a, button");
        cursor.style.transform = `translate3d(${event.clientX - rectangle.x}px, ${event.clientY - rectangle.y}px, 0) translate(-50%, -50%)`;
        cursor.style.opacity = "1";
        cursor.style.width = cursor.style.height = link ? "48px" : "32px";
      },
      { signal },
    );
    section.addEventListener(
      "pointerleave",
      () => {
        cursor.style.opacity = "0";
      },
      { signal },
    );
  }

  return () => {
    resize.disconnect();
    controller.abort();
  };
}
