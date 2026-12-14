// Shared helpers for the How Nature Works explainers.

export const COLORS = {
  gold: "#f2cc6b", amber: "#f5b23a", coral: "#ee8a6a", aqua: "#a8dadc", mint: "#9fdcc0",
  cream: "#f4efe4", ink: "#11282d", soft: "rgba(255,255,255,0.55)", faint: "rgba(255,255,255,0.12)",
};

export const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// A crisp canvas that follows its box. onResize(w, h) runs whenever the size changes.
export function canvas(el, onResize) {
  const ctx = el.getContext("2d");
  const state = { ctx, w: 0, h: 0 };
  const fit = () => {
    const r = el.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!r.width) return;
    el.width = Math.round(r.width * dpr);
    el.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.w = r.width; state.h = r.height;
    onResize && onResize(state.w, state.h);
  };
  new ResizeObserver(fit).observe(el);
  fit();
  return state;
}

// requestAnimationFrame loop that only runs while `el` is on screen and the tab is visible.
export function loop(el, frame) {
  let on = false, raf = 0, last = 0;
  const tick = (t) => {
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
    last = t;
    frame(dt, t / 1000);
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!on) { on = true; last = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { on = false; cancelAnimationFrame(raf); };
  let seen = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen && !document.hidden ? start() : stop(); }).observe(el);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : seen && start()));
  return { start, stop };
}

// Basic / Mid / Pro: show the [data-show] blocks for the chosen level.
export function mathsLevels(root) {
  const btns = [...root.querySelectorAll("[data-level]")];
  const set = (lvl) => {
    btns.forEach((b) => { b.classList.toggle("is-on", b.dataset.level === lvl); b.setAttribute("aria-pressed", String(b.dataset.level === lvl)); });
    root.querySelectorAll("[data-show]").forEach((el) => { el.hidden = !el.dataset.show.split(" ").includes(lvl); });
  };
  btns.forEach((b) => b.addEventListener("click", () => set(b.dataset.level)));
  set("basic");
}

// Sliders paired with number boxes. Returns { get(name), set(values), onChange(fn) }.
export function controls(root) {
  const vars = [...root.querySelectorAll(".var[data-var]")];
  const fns = [];
  const defaults = {};
  const paint = (range) => { const p = ((range.value - range.min) / (range.max - range.min)) * 100; range.style.setProperty("--p", `${p}%`); };
  for (const v of vars) {
    const range = v.querySelector('input[type="range"]');
    const num = v.querySelector(".num");
    defaults[v.dataset.var] = Number(range.value);
    paint(range);
    range.addEventListener("input", () => { num.value = range.value; paint(range); fns.forEach((f) => f(v.dataset.var)); });
    num.addEventListener("change", () => {
      const x = Math.min(Number(range.max), Math.max(Number(range.min), Number(num.value) || Number(range.min)));
      range.value = String(x); num.value = range.value; paint(range); fns.forEach((f) => f(v.dataset.var));
    });
  }
  const api = {
    get: (name) => Number(root.querySelector(`.var[data-var="${name}"] input[type="range"]`).value),
    set(values) {
      for (const [k, x] of Object.entries(values)) {
        const v = root.querySelector(`.var[data-var="${k}"]`);
        if (!v) continue;
        const range = v.querySelector('input[type="range"]');
        range.value = String(x); v.querySelector(".num").value = range.value; paint(range);
      }
      fns.forEach((f) => f("*"));
    },
    onChange: (f) => fns.push(f),
    reset: () => api.set(defaults),
  };
  root.querySelector("[data-reset]")?.addEventListener("click", () => {
    api.reset();
    root.querySelectorAll(".presets .hnw-chip").forEach((c, i) => c.classList.toggle("is-on", i === 0));
  });
  root.querySelectorAll(".presets .hnw-chip[data-preset]").forEach((chip) => chip.addEventListener("click", () => {
    root.querySelectorAll(".presets .hnw-chip").forEach((c) => c.classList.toggle("is-on", c === chip));
    api.set(JSON.parse(chip.dataset.preset));
  }));
  return api;
}

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const fmt = (n, d = 0) => Number(n).toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });

// Seeded random, so a replay looks the same each time.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
