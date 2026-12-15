const MAX_PARTICLES = 110;
const COLORS = ["#c9a24a", "#e5c76b", "#f3dc94"];

export function bindGoldTrail(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const motion = window.matchMedia(
    "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const controller = new AbortController();
  const { signal } = controller;
  const particles = [];
  let pointer;
  let frame = 0;
  let lastFrame = 0;
  let scrollTop = window.scrollY;
  let lastScrollBurst = 0;

  function clear() {
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  }

  function resize() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function reset() {
    pointer = undefined;
    particles.length = 0;
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    clear();
  }

  function draw(now) {
    const elapsed = Math.min(32, lastFrame ? now - lastFrame : 16);
    lastFrame = now;
    frame = 0;
    clear();
    for (let i = particles.length - 1; i >= 0; i--) {
      const particle = particles[i];
      const life = 1 - (now - particle.birth) / particle.duration;
      if (life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      particle.x += particle.vx * elapsed;
      particle.y += particle.vy * elapsed;
      context.globalAlpha = particle.opacity * life * life;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    if (particles.length) frame = requestAnimationFrame(draw);
  }

  function sparkle(x, y, verticalDrift = 0) {
    const spread = Math.random() * Math.PI * 2;
    const distance = 2 + Math.random() * 7;
    particles.push({
      x: x + Math.cos(spread) * distance,
      y: y + Math.sin(spread) * distance,
      vx: Math.cos(spread) * 0.017,
      vy: Math.sin(spread) * 0.017 + verticalDrift,
      radius: 0.55 + Math.random() * 1.45,
      opacity: 0.3 + Math.random() * 0.37,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      birth: performance.now(),
      duration: 440 + Math.random() * 410,
    });
    if (particles.length > MAX_PARTICLES) particles.shift();
    if (!frame) {
      lastFrame = 0;
      frame = requestAnimationFrame(draw);
    }
  }

  function onPointerMove(event) {
    if (!motion.matches || event.pointerType === "touch") return;
    const x = event.clientX;
    const y = event.clientY;
    const previous = pointer ?? { x, y };
    const distance = Math.hypot(x - previous.x, y - previous.y);
    const steps = Math.min(8, Math.max(1, Math.ceil(distance / 12)));
    for (let i = 1; i <= steps; i++) {
      sparkle(
        previous.x + ((x - previous.x) * i) / steps,
        previous.y + ((y - previous.y) * i) / steps,
      );
    }
    pointer = { x, y };
  }

  function onScroll() {
    const delta = window.scrollY - scrollTop;
    scrollTop = window.scrollY;
    if (!motion.matches || !pointer || !delta) return;
    for (const particle of particles) {
      particle.y -= Math.max(-7, Math.min(7, delta * 0.13));
    }
    const now = performance.now();
    if (now - lastScrollBurst < 33) return;
    lastScrollBurst = now;
    for (let i = 0; i < 3; i++) {
      sparkle(pointer.x, pointer.y, -Math.sign(delta) * 0.028);
    }
  }

  resize();
  window.addEventListener("resize", resize, { signal });
  window.addEventListener("pointermove", onPointerMove, {
    passive: true,
    signal,
  });
  window.addEventListener("scroll", onScroll, { passive: true, signal });
  window.addEventListener("blur", reset, { signal });
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      pointer = undefined;
    },
    { signal },
  );
  motion.addEventListener("change", reset, { signal });

  return () => {
    controller.abort();
    reset();
  };
}
