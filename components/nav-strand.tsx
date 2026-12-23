'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'motion/react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

/*
 * Reading progress, drawn as a strand of DNA.
 *
 * Two green lines start at the top and bottom edges of the header. They cross in
 * the gap after the logo and again in every gap between section names, one
 * passing over the other each time, so each name sits inside its own loop. The
 * strand grows left to right with the scroll, led by two nodes that circle each
 * other, and the lines turn on themselves as it goes.
 *
 * It finds its way by looking for `data-strand` in the header:
 *   start   what the lines run around first (the logo)
 *   label   each section name
 *   end     what they run around last (the button, or Menu on phones)
 */

type Box = { left: number; right: number; top: number; bottom: number };

/** The stretch between two crossings. */
type Loop = {
  from: number;
  to: number;
  /** Height the two lines are centred on, and how far they swing from it. */
  middle: number;
  reach: number;
  /** Distance from a crossing to the full swing, and how early it gets there. */
  half: number;
  ease: number;
  text?: Box;
};

type Shape = {
  width: number;
  height: number;
  loops: Loop[];
  /** How far either side of a crossing one line is in front of the other. */
  zone: number;
};

/** Room below the header for the lower node, which straddles its edge. */
const OVERHANG = 8;
/** Furthest the first and last crossings sit from the names they frame. */
const BESIDE = 26;
/** Distance between base pairs. */
const RUNG = 11;
/** Gentlest crossing. Tight gaps beside tall names need a steeper one. */
const SLOPE = 1.15;
/** Full turns the lines make on themselves over the whole page. */
const TURNS = 9;

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function measure(header: HTMLElement): Shape | null {
  const frame = header.getBoundingClientRect();
  const find = (role: string) =>
    [...header.querySelectorAll(`[data-strand="${role}"]`)]
      .filter((el) => el.getClientRects().length > 0)
      .map((el): Box => {
        const range = document.createRange();
        range.selectNodeContents(el);
        // A name is as big as its words; everything else is as big as its box.
        const r = (role === 'label' ? range : el).getBoundingClientRect();
        return {
          left: r.left - frame.left,
          right: r.right - frame.left,
          top: r.top - frame.top,
          bottom: r.bottom - frame.top,
        };
      });

  const [start] = find('start');
  const [end] = find('end');
  const labels = find('label');
  if (!start || !end) return null;

  // Where the lines cross: mid-gap between names. The gaps at either end can be
  // much wider, so there they cross beside the name, to keep its loop even.
  const stops = [start, ...labels, end];
  let crossings = stops.slice(1).map((next, i) => {
    const prev = stops[i];
    const middle = (prev.right + next.left) / 2;
    if (i === 0) return Math.max(middle, next.left - BESIDE);
    if (i === labels.length) return Math.min(middle, prev.right + BESIDE);
    return middle;
  });
  if (labels.length === 0) {
    const pad = 18;
    const room = end.left - start.right - 2 * pad;
    const count = Math.max(1, Math.round(room / 34));
    crossings = Array.from(
      { length: count + 1 },
      (_, i) => start.right + pad + (room * i) / count,
    );
  }

  const spans = crossings.slice(1).map((to, i) => {
    const from = crossings[i];
    const text = labels[i];
    const tall = text ? (text.bottom - text.top) / 2 : 0;
    const middle = text ? text.top + tall : frame.height / 2;
    const reach = text ? Math.min(tall + 20, middle - 6) : 13;
    return { from, to, middle, reach, tall, half: (to - from) / 2, text };
  });

  // Every crossing gets the same slope, so the lines run through without a kink:
  // the gentlest one that still clears the corners of every name.
  const clears = (slope: number) =>
    spans.every(({ from, to, reach, tall, half, text }) => {
      if (!text) return true;
      const beside = Math.min(text.left - from, to - text.right);
      const open = 1 - (1 - beside / half) ** ((slope * half) / reach);
      return reach * open > tall;
    });
  let slope = SLOPE;
  while (slope < 3 && !clears(slope)) slope += 0.05;

  const loop = (l: Omit<Loop, 'ease'>): Loop => {
    // Wide loops open early, then level off. Narrow ones are a plain wave, a
    // little lower, because they have no room to open further.
    const ease = (slope * l.half) / l.reach;
    if (ease >= 2) return { ...l, ease };
    const reach = Math.min(l.reach, (slope * l.half * 2) / Math.PI);
    return { ...l, reach, ease: 0 };
  };

  const inner = spans.map(({ from, to, middle, reach, half, text }) =>
    loop({ from, to, middle, reach, half, text }),
  );

  // Around the logo and the button the lines follow the edges of the bar.
  const top = 4.5;
  const bottom = frame.height - 0.5;
  const edge = (from: number, to: number) =>
    loop({
      from,
      to,
      middle: (top + bottom) / 2,
      reach: (bottom - top) / 2,
      half: 105,
    });

  return {
    width: frame.width,
    height: frame.height,
    zone: Math.min(36, ...inner.map((l) => l.half)),
    loops: [
      edge(0, crossings[0]),
      ...inner,
      edge(crossings[crossings.length - 1], frame.width),
    ],
  };
}

/** Where the two lines are at `x`, and how near the viewer the first one is. */
function at(shape: Shape, x: number) {
  const { loops } = shape;
  let i = loops.findIndex((l) => x < l.to);
  if (i < 0) i = loops.length - 1;
  const loop = loops[i];
  const first = i === 0;
  const last = i === loops.length - 1;

  const before = first ? Infinity : x - loop.from;
  const after = last ? Infinity : loop.to - x;
  const away = Math.min(before, after);
  const near = clamp(away / shape.zone);
  const next = loops[before < after ? i - 1 : i + 1] ?? loop;

  const settle = near * near * (3 - 2 * near);
  const middle = mix((loop.middle + next.middle) / 2, loop.middle, settle);
  const open = clamp(away / loop.half);
  const swing =
    loop.reach *
    (loop.ease ? 1 - (1 - open) ** loop.ease : Math.sin((open * Math.PI) / 2));
  const side = i % 2 === 0 ? -1 : 1;
  // Crossing k sits at the end of loop k. The lines take turns to pass in front.
  const crossing = before < after ? i - 1 : i;
  const depth = Math.cos((near * Math.PI) / 2) * (crossing % 2 === 0 ? 1 : -1);

  return { a: middle + side * swing, b: middle - side * swing, depth, loop };
}

type Ink = { ground: string; tones: string[]; rungs: string[]; clear: string };

/** Greens from far to near, mixed from the brand green and the ground. */
function readInk(ctx: CanvasRenderingContext2D): Ink {
  const css = getComputedStyle(ctx.canvas);
  const rgb = (token: string) => {
    ctx.fillStyle = css.getPropertyValue(token).trim();
    const hex = parseInt(String(ctx.fillStyle).slice(1), 16);
    return [hex >> 16, (hex >> 8) & 255, hex & 255];
  };
  const green = rgb('--green');
  const ground = rgb('--surface');
  return {
    ground: `rgb(${ground.join(' ')})`,
    tones: Array.from({ length: 21 }, (_, i) => {
      const share = mix(0.55, 1, i / 20);
      return `rgb(${green.map((c, k) => Math.round(mix(ground[k], c, share))).join(' ')})`;
    }),
    rungs: Array.from(
      { length: 9 },
      (_, i) => `rgb(${green.join(' ')} / ${mix(0.3, 0.75, i / 8).toFixed(2)})`,
    ),
    clear: `rgb(${green.join(' ')} / 0)`,
  };
}

/** Picks from a ramp with a value from -1 to 1. */
const pick = (ramp: string[], value: number) =>
  ramp[Math.round(((clamp(value, -1, 1) + 1) / 2) * (ramp.length - 1))];

function draw(
  ctx: CanvasRenderingContext2D,
  shape: Shape,
  ink: Ink,
  progress: number,
) {
  const { width, height, loops } = shape;
  ctx.clearRect(0, 0, width, height + OVERHANG);
  const tip = progress * width;
  if (tip < 1) return;

  // The lines are ribbons that turn on themselves: broad and bright face-on,
  // fine and pale edge-on. Scrolling sends that turn along the strand.
  const turn = progress * TURNS * Math.PI * 2;
  const facing = (x: number) => Math.cos(x / 21 - turn);

  // Base pairs, behind everything. Each opens just after the tip has passed, and
  // fades out before it reaches the words.
  const firstCross = loops[0].to;
  const lastCross = loops[loops.length - 1].from;
  ctx.lineWidth = 1.75;
  ctx.lineCap = 'butt';
  for (let x = firstCross + RUNG / 2; x < Math.min(lastCross, tip); x += RUNG) {
    const p = at(shape, x);
    const high = Math.min(p.a, p.b);
    const low = Math.max(p.a, p.b);
    if (low - high < 10) continue;
    const text = p.loop.text;
    const beside = text && x > text.left - 5 && x < text.right + 5;
    const open = clamp((tip - x) / 40);
    const tone = pick(ink.rungs, facing(x));
    for (const [start, stop] of [
      [high, beside ? text.top : (high + low) / 2],
      [low, beside ? text.bottom : (high + low) / 2],
    ]) {
      const end = mix(start, stop, open);
      if (Math.abs(end - start) < 1) continue;
      if (beside) {
        const fade = ctx.createLinearGradient(0, start, 0, stop);
        fade.addColorStop(0.25, tone);
        fade.addColorStop(1, ink.clear);
        ctx.strokeStyle = fade;
      } else {
        ctx.strokeStyle = tone;
      }
      ctx.beginPath();
      ctx.moveTo(x, start);
      ctx.lineTo(x, end);
      ctx.stroke();
    }
  }

  /** Fills one stretch of a line as a single smooth ribbon. */
  const ribbon = (
    line: 'a' | 'b',
    from: number,
    to: number,
    extra = 0,
    flat?: string,
  ) => {
    if (to - from < 0.5) return;
    const steps = Math.max(2, Math.ceil((to - from) / 2.5));
    const upper: [number, number][] = [];
    const lower: [number, number][] = [];
    const tone = ctx.createLinearGradient(from, 0, to, 0);
    for (let i = 0; i <= steps; i++) {
      const x = mix(from, to, i / steps);
      const here = at(shape, x);
      const slope = at(shape, x + 0.5)[line] - at(shape, x - 0.5)[line];
      const depth = line === 'a' ? here.depth : -here.depth;
      const half = (3.3 + depth * 0.7 + facing(x) * 0.8 + extra) / 2;
      const length = Math.hypot(1, slope);
      const nx = (-slope / length) * half;
      const ny = (1 / length) * half;
      upper.push([x - nx, here[line] - ny]);
      lower.push([x + nx, here[line] + ny]);
      if (!flat && i % 4 === 0) {
        tone.addColorStop(
          i / steps,
          pick(ink.tones, depth * 0.55 + facing(x) * 0.45 + 0.25),
        );
      }
    }
    ctx.fillStyle = flat ?? tone;
    ctx.beginPath();
    for (const [x, y] of upper) ctx.lineTo(x, y);
    for (const [x, y] of lower.reverse()) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
  };

  // One crossing at a time: the far line, a sliver of ground, the near line.
  for (let k = 0; k < loops.length - 1; k++) {
    const cross = loops[k].to;
    const from = k === 0 ? 0 : (loops[k].from + cross) / 2;
    const until =
      k === loops.length - 2 ? width : (cross + loops[k + 1].to) / 2 + 0.5;
    if (from >= tip) break;
    const to = Math.min(until, tip);
    const near = k % 2 === 0 ? 'a' : 'b';
    ribbon(near === 'a' ? 'b' : 'a', from, to);
    ribbon(
      near,
      Math.max(from, cross - 10),
      Math.min(to, cross + 10),
      4.5,
      ink.ground,
    );
    ribbon(near, from, to);
  }

  // The two leading nodes, circling each other: the far one first.
  const p = at(shape, tip);
  const nodes = [
    { y: p.a, depth: p.depth },
    { y: p.b, depth: -p.depth },
  ].sort((m, n) => m.depth - n.depth);
  for (const { y, depth } of nodes) {
    ctx.beginPath();
    ctx.arc(tip, y, 4.6 + depth * 1.3, 0, Math.PI * 2);
    if (depth > 0.15) {
      ctx.strokeStyle = ink.ground;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.fillStyle = pick(ink.tones, depth * 0.8 + 0.5);
    ctx.fill();
  }
}

export function NavStrand({ visible }: { visible: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const canvas = ref.current;
    const header = canvas?.closest('header');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !header || !ctx) return;

    let shape: Shape | null = null;
    let ink: Ink | null = null;
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (shape && ink) draw(ctx, shape, ink, smooth.get());
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const layout = () => {
      shape = measure(header);
      if (!shape) return;
      ink = readInk(ctx);
      const scale = window.devicePixelRatio || 1;
      canvas.width = Math.round(shape.width * scale);
      canvas.height = Math.round((shape.height + OVERHANG) * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      queue();
    };

    layout();
    // Names change width when the font arrives, and place when the bar resizes.
    let live = true;
    document.fonts.ready.then(() => live && layout());
    const resize = new ResizeObserver(layout);
    resize.observe(header);
    const stop = smooth.on('change', queue);
    return () => {
      live = false;
      resize.disconnect();
      stop();
      cancelAnimationFrame(frame);
    };
  }, [smooth, reduce]);

  if (reduce) return null;

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-theme="day"
      style={{ height: `calc(100% + 1px + ${OVERHANG}px)` }}
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 w-full transition-opacity duration-300',
        visible ? 'opacity-100' : 'opacity-0',
      )}
    />
  );
}
