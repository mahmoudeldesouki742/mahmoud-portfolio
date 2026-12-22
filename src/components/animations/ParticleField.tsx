import { useEffect, useRef } from "react";

type P = [number, number, number];
const N = 5000;
const TAU = Math.PI * 2;
const rnd = (s: number) => (Math.sin(s * 127.1) * 43758.5453) % 1; // stable noise, -1..1
const make = (f: (i: number, t: number) => P) => Array.from({ length: N }, (_, i) => f(i, i / N));

// half the points form the neurons, the rest trace the connections between layers
function network(): P[] {
  const nodes = [4, 6, 6, 3].flatMap((n, l) =>
    Array.from({ length: n }, (_, j) => ({ l, p: [(l - 1.5) * 150, (j - (n - 1) / 2) * 85, rnd(l * 9 + j + 1) * 90] as P }))
  );
  const edges = nodes.flatMap((a) => nodes.filter((b) => b.l === a.l + 1).map((b) => [a.p, b.p]));
  return make((i) => {
    if (i % 2 === 0) {
      const [x, y, z] = nodes[(i / 2) % nodes.length].p;
      return [x + rnd(i) * 11, y + rnd(i + 1) * 11, z + rnd(i + 2) * 11];
    }
    const [a, b] = edges[((i - 1) / 2) % edges.length];
    const t = Math.abs(rnd(i + 3));
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  });
}

// "MED" sampled from real letters
function letters(): P[] {
  const c = document.createElement("canvas");
  c.width = 600; c.height = 220;
  const g = c.getContext("2d")!;
  g.font = "800 200px sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("MED", 300, 115);
  const data = g.getImageData(0, 0, 600, 220).data;
  const dots: P[] = [];
  for (let y = 0; y < 220; y += 3)
    for (let x = 0; x < 600; x += 3) if (data[(y * 600 + x) * 4 + 3] > 128) dots.push([x - 300, y - 110, 0]);
  return make((i) => {
    const d = dots[Math.floor((i * dots.length) / N)] ?? [0, 0, 0];
    return [d[0], d[1], rnd(i) * 18];
  });
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes: Record<string, P[]> = {
      // a layered neural network
      home: network(),
      // a torus
      about: make((i, t) => {
        const a = t * TAU, b = i * 2.39996, r = 180 + Math.cos(b) * 70;
        return [Math.cos(a) * r, Math.sin(b) * 70, Math.sin(a) * r];
      }),
      // six clusters, one per skill group
      expertise: make((i) => {
        const k = i % 6, a = (k / 6) * TAU, u = rnd(i) * Math.PI, v = rnd(i + 7) * TAU;
        return [Math.cos(a) * 210 + 60 * Math.sin(u) * Math.cos(v), Math.sin(a) * 210 + 60 * Math.cos(u), 60 * Math.sin(u) * Math.sin(v)];
      }),
      // a 3D bar chart
      projects: make((i) => {
        const col = i % 36, x = col % 6, z = Math.floor(col / 6);
        const h = 70 + Math.abs(rnd(col + 3)) * 280;
        return [(x - 2.5) * 80 + rnd(i) * 18, 180 - Math.abs(rnd(i + 11)) * h, (z - 2.5) * 80 + rnd(i + 5) * 18];
      }),
      // a double helix
      education: make((i, t) => {
        const a = t * TAU * 4 + (i % 2) * Math.PI;
        return [Math.cos(a) * 110, (t - 0.5) * 520, Math.sin(a) * 110];
      }),
      contact: letters(),
    };
    const pos = make((i) => [rnd(i) * 800, rnd(i + 1) * 800, rnd(i + 2) * 800]);
    const mouse = { x: -999, y: -999 };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener("pointermove", move);
    let frame = 0;

    const draw = (time: number) => {
      const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio, 2);
      if (c.width !== w * d || c.height !== h * d) { c.width = w * d; c.height = h * d; }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let id = "home";
      document.querySelectorAll("section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top < h * 0.5) id = s.id;
      });
      const target = shapes[id] ?? shapes.home;
      const wide = w > 1024;
      const cx = wide && id !== "contact" ? w * 0.72 : w / 2;
      const cy = id === "contact" ? h * 0.72 : h / 2;
      const scale = Math.min(w, h) / (id === "contact" ? 720 : 660);
      const ry = id === "contact" || id === "home" ? Math.sin(time / 2000) * 0.3 : time / 5000;
      const strong = id === "contact" || (wide && (id === "home" || id === "about"));
      const css = getComputedStyle(document.documentElement);
      const accent = css.getPropertyValue("--color-accent"), ink = css.getPropertyValue("--color-ink");

      for (let i = 0; i < N; i++) {
        const p = pos[i], t = target[i], ease = still ? 1 : 0.025 + (i % 20) * 0.0022;
        for (let k = 0; k < 3; k++) p[k] += (t[k] - p[k]) * ease;
        const x = p[0] * Math.cos(ry) - p[2] * Math.sin(ry);
        const z = p[0] * Math.sin(ry) + p[2] * Math.cos(ry);
        const s = 700 / (700 + z);
        let X = cx + x * s * scale, Y = cy + p[1] * s * scale;
        const dx = X - mouse.x, dy = Y - mouse.y, dist = Math.hypot(dx, dy);
        if (dist < 110) { const f = (110 - dist) / (dist || 1); X += dx * f * 0.6; Y += dy * f * 0.6; }
        ctx.globalAlpha = (strong ? 0.9 : 0.28) * Math.max(0.15, Math.min(1, s - 0.35));
        ctx.fillStyle = i % 5 === 0 ? ink : accent;
        const size = 2.4 * s * s;
        ctx.fillRect(X, Y, size, size);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", move); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
