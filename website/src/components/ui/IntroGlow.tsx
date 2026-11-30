import { useEffect, useRef } from "react";

/** A random number between two values. */
const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** One drifting value between about -1 and 1: a blend of a few slow waves with random speeds, weights and starting points. Where the waves
 * pull together it changes faster, where they pull apart it slows, so its pace changes all the time, at random, but always smoothly; and it
 * never repeats. */
function makeDrift(base: number) {
  const count = 2 + Math.floor(Math.random() * 3);
  const raw = Array.from({ length: count }, () => rand(0.2, 1));
  const total = raw.reduce((sum, w) => sum + w, 0);
  const waves = raw.map((weight, i) => ({
    speed: base * rand(0.5, 1.5) * (1 + i * rand(0.4, 0.9)),
    phase: rand(0, Math.PI * 2),
    weight: weight / total,
  }));
  return (t: number) => waves.reduce((sum, w) => sum + w.weight * Math.sin(w.speed * t + w.phase), 0);
}

/** Maps a drift (about -1 to 1) onto a range. */
const between = (d: number, min: number, max: number) => min + ((Math.max(-1, Math.min(1, d)) + 1) / 2) * (max - min);

/** One blob with a character of its own, made up afresh for each blob and each visit, and shared with nothing else: how big it is, how
 * much it grows and shrinks, how far it leans out of round, how much its outline melts, how far it turns, and how fast each of these and its
 * travel go. So the two blobs never resemble each other or move in step. */
function makeBlob() {
  const pace = rand(0.25, 0.6);
  const corners = Array.from({ length: 8 }, () => makeDrift(pace * rand(0.6, 1.4)));
  const melt = rand(8, 18);
  return {
    /** Its resting size, as a share of the area's height (it is round, so it never looks stretched by the wide area). */
    size: rand(0.6, 0.9),
    grow: { min: rand(0.55, 0.8), max: rand(1.1, 1.35), drift: makeDrift(pace * rand(0.5, 1.2)) },
    /** How far it may lean from round to oval and back: only a little, so it reads as a cloud, never as a stretched shape. */
    lean: { amount: rand(0.06, 0.18), drift: makeDrift(pace * rand(0.4, 1)) },
    turn: { amount: rand(30, 120), drift: makeDrift(pace * rand(0.3, 0.8)) },
    /** How it travels: a heading that keeps turning at random (its own turning rhythm and how sharply it may turn), and a speed in pixels a
     * second that rises and falls at random. It moves as fast whichever way it heads, so up, down and slanting runs are as lively as
     * sideways ones. */
    heading: { drift: makeDrift(pace * rand(0.8, 1.8)), sharpness: rand(0.8, 2.2) },
    speed: { base: rand(22, 48), drift: makeDrift(pace * rand(0.5, 1.2)) },
    /** Where it is and which way it is heading; set on the first frame, at a random spot with a random heading. */
    pos: null as { x: number; y: number; angle: number } | null,
    shape: (t: number) => {
      const r = corners.map((c) => (50 + c(t) * melt).toFixed(1));
      return `${r[0]}% ${r[1]}% ${r[2]}% ${r[3]}% / ${r[4]}% ${r[5]}% ${r[6]}% ${r[7]}%`;
    },
  };
}

/** The soft moving glow behind a page's intro (`.intro-glow` in visual-language.css): a cyan blob and a magenta blob of light, each with its
 * own random character (see `makeBlob`). Everything about them keeps changing smoothly and at random: where they go (each wanders in any
 * direction, up, down, sideways or slanting, on its own heading), how big they are, their shape, how they are turned, and how fast all of it happens. Every visit is new. People
 * who prefer less motion get the still glow. The parent must be `relative isolate`. */
export function IntroGlow() {
  const area = useRef<HTMLSpanElement>(null);
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blobs = [a.current, b.current].map((el) => ({ el, ...makeBlob() }));
    let frame = 0;
    const start = performance.now();
    let last = start;
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const box = area.current;
      if (box) {
        const W = box.clientWidth;
        const H = box.clientHeight;
        for (const blob of blobs) {
          if (!blob.el) continue;
          const d = Math.round(H * blob.size);
          if (blob.el.offsetWidth !== d) {
            blob.el.style.width = `${d}px`;
            blob.el.style.height = `${d}px`;
          }
          const grow = between(blob.grow.drift(t), blob.grow.min, blob.grow.max);
          const lean = blob.lean.drift(t) * blob.lean.amount;
          // Its centre travels along its heading at its speed. The heading wanders at random; near the edge of the area (an oval inside it) it
          // curves gently back inwards, so the blob always stays behind the intro without ever bouncing.
          const mx = W / 2;
          const my = H / 2;
          const rx = W * 0.38;
          const ry = H * 0.32;
          if (!blob.pos) blob.pos = { x: mx + rand(-rx, rx) * 0.8, y: my + rand(-ry, ry) * 0.8, angle: rand(0, Math.PI * 2) };
          const pos = blob.pos;
          pos.angle += blob.heading.drift(t) * blob.heading.sharpness * dt;
          const out = Math.hypot((pos.x - mx) / rx, (pos.y - my) / ry);
          if (out > 0.75) {
            const home = Math.atan2(my - pos.y, mx - pos.x);
            const diff = Math.atan2(Math.sin(home - pos.angle), Math.cos(home - pos.angle));
            pos.angle += diff * Math.min(1, (out - 0.75) * 4) * 2.5 * dt;
          }
          const v = blob.speed.base * (0.55 + 0.45 * (blob.speed.drift(t) + 1));
          pos.x += Math.cos(pos.angle) * v * dt;
          pos.y += Math.sin(pos.angle) * v * dt;
          const cx = pos.x;
          const cy = pos.y;
          blob.el.style.transform = `translate(${(cx - d / 2).toFixed(1)}px, ${(cy - d / 2).toFixed(1)}px) rotate(${(blob.turn.drift(t) * blob.turn.amount).toFixed(1)}deg) scale(${(grow * (1 + lean)).toFixed(3)}, ${(grow * (1 - lean)).toFixed(3)})`;
          blob.el.style.borderRadius = blob.shape(t);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <span ref={area} aria-hidden="true" className="intro-glow">
      <span ref={a} className="intro-glow-a" />
      <span ref={b} className="intro-glow-b" />
    </span>
  );
}
