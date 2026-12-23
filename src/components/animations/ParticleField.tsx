import { useEffect, useRef } from "react";

type P = [number, number, number];
const N = 4000;
const TAU = Math.PI * 2;
const rnd = (s: number) => (Math.sin(s * 127.1) * 43758.5453) % 1; // stable noise, -1..1
const make = (f: (i: number, t: number) => P) => Array.from({ length: N }, (_, i) => f(i, i / N));

// the neural network: layers of neurons, fully connected to the next layer
const nodes = [4, 6, 6, 3].flatMap((n, l) =>
  Array.from({ length: n }, (_, j) => ({ l, p: [(l - 1.5) * 150, (j - (n - 1) / 2) * 85, rnd(l * 9 + j + 1) * 70] as P }))
);
const edges = nodes.flatMap((a) => nodes.filter((b) => b.l === a.l + 1).map((b) => ({ a, b })));
// while the network is shown, the particles become soft dust around it
const dust = () => make((i) => [rnd(i) * 520, rnd(i + 1) * 420, rnd(i + 2) * 300]);

// an industrial robot arm, drawn once off screen and sampled into points
function robotArm(): P[] {
  const c = document.createElement("canvas");
  c.width = 600; c.height = 440;
  const g = c.getContext("2d")!;
  g.lineCap = "round"; g.lineJoin = "round";
  const bone = (width: number, ...pts: number[]) => {
    g.lineWidth = width; g.beginPath(); g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.stroke();
  };
  const joint = (x: number, y: number, r: number) => {
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.globalCompositeOperation = "destination-out";
    g.beginPath(); g.arc(x, y, r * 0.45, 0, TAU); g.fill();
    g.globalCompositeOperation = "source-over";
  };
  g.fillRect(90, 390, 220, 34);  // base plate
  g.fillRect(140, 345, 120, 45); // pedestal
  bone(46, 200, 340, 150, 170);  // lower arm
  bone(36, 150, 170, 370, 90);   // forearm
  bone(22, 370, 90, 455, 160);   // wrist
  joint(200, 340, 46); joint(150, 170, 42); joint(370, 90, 34); joint(455, 160, 22);
  bone(16, 455, 170, 420, 220, 440, 265); // gripper fingers
  bone(16, 465, 165, 515, 200, 510, 255);

  const data = g.getImageData(0, 0, 600, 440).data;
  const dots: P[] = [];
  for (let y = 0; y < 440; y += 3)
    for (let x = 0; x < 600; x += 3) if (data[(y * 600 + x) * 4 + 3] > 128) dots.push([x - 300, y - 250, 0]);
  return make((i) => {
    const d = dots[Math.floor((i * dots.length) / N)] ?? [0, 0, 0];
    return [d[0], d[1], rnd(i) * 22];
  });
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes: Record<string, P[]> = {
      // dust behind the crisp network
      home: dust(),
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
      contact: robotArm(),
    };
    const pos = make((i) => [rnd(i) * 800, rnd(i + 1) * 800, rnd(i + 2) * 800]);
    const mouse = { x: -999, y: -999 };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener("pointermove", move);
    let frame = 0, net = 0;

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
      const cx = wide ? w * (id === "contact" ? 0.68 : 0.76) : w / 2;
      const cy = id === "contact" ? h * 0.7 : h / 2;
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
        ctx.globalAlpha = (id === "home" ? 0.3 : strong ? 0.9 : 0.28) * Math.max(0.15, Math.min(1, s - 0.35));
        ctx.fillStyle = i % 5 === 0 ? ink : accent;
        const size = 2.4 * s * s;
        ctx.fillRect(X, Y, size, size);
      }

      // crisp network, fading in on the first section only
      net += ((id === "home" ? 1 : 0) - net) * (still ? 1 : 0.06);
      if (net > 0.01) {
        const k = wide ? Math.min(scale, (w * 0.36) / 450) : scale;
        const strength = net * (wide ? 1 : 0.3);
        const spin = still ? 0 : Math.sin(time / 2600) * 0.28;
        const pts = nodes.map(({ l, p }) => {
          const x = p[0] * Math.cos(spin) - p[2] * Math.sin(spin);
          const z = p[0] * Math.sin(spin) + p[2] * Math.cos(spin);
          const f = 700 / (700 + z);
          return { l, x: cx + x * f * k, y: cy + p[1] * f * k, f };
        });
        const wave = still ? -1 : (time / 900) % 4;
        ctx.lineWidth = 1;
        edges.forEach((e, n) => {
          const a = pts[nodes.indexOf(e.a)], b = pts[nodes.indexOf(e.b)];
          ctx.strokeStyle = accent; ctx.globalAlpha = 0.18 * strength;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          const t = wave - a.l;
          if (n % 3 === 0 && t > 0 && t < 1) {
            const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
            const tail = Math.max(0, t - 0.25);
            ctx.globalAlpha = 0.9 * strength; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail); ctx.lineTo(x, y); ctx.stroke();
            ctx.lineWidth = 1;
          }
        });
        pts.forEach((n) => {
          const glow = wave < 0 ? 0 : Math.max(0, 1 - Math.abs(wave - n.l) * 2);
          const r = 11 * k * n.f;
          const circle = (radius: number, color: string, alpha: number) => {
            ctx.fillStyle = color; ctx.globalAlpha = alpha * strength;
            ctx.beginPath(); ctx.arc(n.x, n.y, radius, 0, TAU); ctx.fill();
          };
          circle(r * (2.2 + glow), accent, 0.08 + glow * 0.12);
          circle(r, css.getPropertyValue("--color-paper"), 1);
          circle(r * (0.4 + glow * 0.25), glow > 0.5 ? ink : accent, 1);
          ctx.strokeStyle = accent; ctx.lineWidth = 1.5; ctx.globalAlpha = strength;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, TAU); ctx.stroke();
        });
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", move); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
