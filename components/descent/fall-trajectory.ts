import { poses } from "./fall-artwork";

export type Pose = { x: number; y: number; scale: number; angle: number };
type Beat = Pose & { scroll: number };
type Cue = { start: number; end: number };
export type Flight = {
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
  lightweightArtwork: boolean;
  beats: Beat[];
  impact: Beat;
  approach: Beat;
  floor: number;
  cues: Cue[];
};

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
export const mix = (start: number, end: number, time: number) => start + (end - start) * time;
export const smoothstep = (value: number) => value * value * (3 - 2 * value);

export function artworkAt(cues: Cue[], scroll: number) {
  const from = cues.findIndex(({ end }) => scroll < end);
  if (from < 0) return { from: poses.length - 1, to: poses.length - 1, progress: 0 };
  const { start, end } = cues[from];
  return { from, to: from + 1, progress: smoothstep(clamp((scroll - start) / (end - start))) };
}

// Interpolate neighboring scroll poses with shared tangents so each turn joins smoothly.
export function glide(beats: Beat[], scroll: number): Pose {
  const index = beats.findIndex((beat) => beat.scroll >= scroll);
  if (index <= 0) return beats[index === 0 ? 0 : beats.length - 1];
  const from = beats[index - 1];
  const to = beats[index];
  const before = beats[index - 2] ?? from;
  const after = beats[index + 1] ?? to;
  const length = to.scroll - from.scroll;
  const t = clamp((scroll - from.scroll) / length);
  const smooth = smoothstep(t);

  function interpolate(key: keyof Pose) {
    const startTangent = (to[key] - before[key]) / (to.scroll - before.scroll) * length;
    const endTangent = (after[key] - from[key]) / (after.scroll - from.scroll) * length;
    return mix(from[key], to[key], smooth) + t * (1 - t)
      * ((1 - t) * startTangent - t * endTangent);
  }

  return { x: interpolate("x"), y: interpolate("y"), scale: interpolate("scale"), angle: interpolate("angle") };
}

type FlightLayout = {
  rect: DOMRectReadOnly;
  floor: DOMRectReadOnly;
  sectionTops: { about: number; work: number; experience: number; leadership?: number; achievements?: number; contact: number };
  routeBounds?: { start: number; end: number };
  viewportWidth: number;
  viewportHeight: number;
  documentHeight: number;
  scroll: number;
  coarsePointer: boolean;
};

// Convert measured layout into scroll cues. The frame loop uses this snapshot
// until the layout changes, so it does not have to remeasure the page on scroll.
export function createFallTrajectory({
  rect, floor, sectionTops, routeBounds, viewportWidth, viewportHeight, documentHeight, scroll, coarsePointer,
}: FlightLayout): Flight {
  const mobile = viewportWidth <= 700;
  const floorY = floor.top + scroll;
  const floorX = floor.left + floor.width / 2;
  const airWidth = Math.min(mobile ? Math.min(116, viewportWidth * 0.36) : 198, viewportHeight * 0.3);
  const landingWidth = Math.min(mobile ? 124 : 194, viewportHeight * 0.4);
  const airScale = Math.min(0.54, airWidth / rect.width);
  const landingScale = Math.min(0.63, landingWidth / rect.width);
  const impactAt = Math.max(1, documentHeight - viewportHeight - clamp(viewportHeight * 0.1, 58, 98));
  const approachAt = Math.max(
    impactAt - clamp(viewportHeight * 0.32, 150, 295),
    Math.min((routeBounds?.end ?? 0) + 80, impactAt - 115),
  );
  const aboutBeat = sectionTops.about - viewportHeight * 0.42;
  const workBeat = sectionTops.work - viewportHeight * 0.18;
  const experienceBeat = Math.min(sectionTops.experience - viewportHeight * 0.19, (routeBounds?.start ?? Infinity) - 70, approachAt - 170);
  const routeStart = routeBounds?.start ?? experienceBeat;
  const routeEnd = Math.max(routeBounds?.end ?? approachAt, sectionTops.contact - viewportHeight * 0.45);
  const contactBeat = Math.max(sectionTops.contact - viewportHeight * 0.52, (routeBounds?.end ?? -Infinity) + 45);
  const beats: Beat[] = [];

  const add = (at: number, x: number, y: number, scale: number, angle: number) => {
    const previous = beats.at(-1)?.scroll ?? -1;
    beats.push({ scroll: Math.max(previous + 1, at), x, y, scale, angle });
  };

  const seatBottom = rect.bottom + scroll;
  const seatX = rect.left + rect.width / 2;
  add(0, seatX, seatBottom, 1, 0);
  add(42, seatX, seatBottom - 42, 1, 0);
  add(118, seatX + viewportWidth * 0.055, seatBottom - 63, 0.88, -10);

  let weaveStep = 0;
  const addWeave = (at: number, x: number, y: number, scale: number, angle: number) => {
    const prev = beats.at(-1);
    const maxGap = viewportHeight * 0.9;
    const step = viewportHeight * 0.8;
    if (prev && at - prev.scroll > maxGap) {
      const count = Math.floor((at - prev.scroll) / step);
      for (let i = 1; i <= count; i++) {
        const s = mix(prev.scroll, at, i / (count + 1));
        const even = weaveStep % 2 === 0;
        const wx = viewportWidth * (mobile ? (even ? 0.85 : 0.5) : (even ? 0.82 : 0.35));
        const wy = viewportHeight * (0.35 + ((weaveStep % 3) * 0.12));
        const wScale = airScale * (even ? 1.02 : 0.96);
        const wAngle = even ? -12 : 12;
        weaveStep++;
        add(s, wx, wy, wScale, wAngle);
      }
    }
    add(at, x, y, scale, angle);
  };

  addWeave(aboutBeat,
    viewportWidth * (mobile ? 0.87 : 0.81), viewportHeight * (mobile ? 0.57 : 0.69), airScale * 1.12, -13);
  addWeave(workBeat, viewportWidth * 0.89, viewportHeight * (mobile ? 0.34 : 0.42), airScale * 1.05, 10);
  addWeave(experienceBeat,
    viewportWidth * (mobile ? 0.91 : 0.87), viewportHeight * 0.53, airScale * 0.98, -12);
  if (sectionTops.leadership !== undefined) {
    addWeave(Math.min(sectionTops.leadership - viewportHeight * 0.25, approachAt - 120),
      viewportWidth * (mobile ? 0.5 : 0.35), viewportHeight * 0.44, airScale * 1.03, 12);
  }
  if (sectionTops.achievements !== undefined) {
    addWeave(Math.min(sectionTops.achievements - viewportHeight * 0.25, approachAt - 90),
      viewportWidth * (mobile ? 0.85 : 0.82), viewportHeight * 0.5, airScale * 0.99, -12);
  }
  addWeave(Math.min(contactBeat, approachAt - 72),
    viewportWidth * (mobile ? 0.82 : 0.58), viewportHeight * 0.51, airScale * 1.04, 14);
  add(approachAt, floorX + (mobile ? 22 : 38),
    Math.min(viewportHeight * 0.53, floorY - impactAt - 54), landingScale * 0.92, -9);

  const airPoseCount = poses.length - 2;
  const airStart = 120;
  const airEnd = Math.max(airStart + 100, impactAt - 40);
  const cues: Cue[] = [
    { start: 42, end: 116 },
    ...Array.from({ length: airPoseCount - 1 }, (_, i) => {
      const mid = mix(airStart, airEnd, (i + 1) / airPoseCount);
      const half = Math.max(12, (airEnd - airStart) / (airPoseCount * 2.6));
      return { start: mid - half, end: mid + half };
    }),
    { start: impactAt - 9, end: impactAt + 9 },
  ];

  return {
    width: rect.width, height: rect.height, viewportWidth, viewportHeight,
    lightweightArtwork: mobile || coarsePointer,
    beats, floor: floorY, approach: beats[beats.length - 1],
    impact: { scroll: impactAt, x: floorX, y: floorY - impactAt, scale: landingScale, angle: 0 },
    cues,
  };
}
