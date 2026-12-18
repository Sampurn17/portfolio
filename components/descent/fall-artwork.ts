import { portrait } from "../../content/portfolio";

export const canvasWidth = 520;
export const canvasHeight = Math.round(canvasWidth * portrait.height / portrait.width);
export const canvasPad = 46;
// Head and hand positions are normalized to each sprite. The yo-yo uses the same hand coordinates.
const release = { name: "release", src: "/images/sampurn-release.png", head: 0.46, hand: [0.125, 0.433], string: 56, swing: -9 } as const;
const spaceGlide = { name: "glide", src: "/images/sampurn-space-glide-gasp.png", head: 0.29, hand: [0.038, 0.580], string: 66, swing: 15 } as const;
export const poses = [
  { name: "seated", src: "", head: 0.47, hand: [0.0742, 0.3703], string: 46, swing: 0 },
  release,
  spaceGlide,
  { name: "roll", src: "/images/sampurn-roll.png", head: 0.67, hand: [0.107, 0.398], string: 73, swing: -14 },
  { ...spaceGlide, src: "/images/sampurn-glide-bracing.png", hand: [0.055, 0.625], swing: 5 },
  { ...release, swing: -16 },
  { name: "bank", src: "/images/sampurn-bank.png", head: 0.42, hand: [0.048, 0.46], string: 61, swing: -16 },
  { name: "tumble", src: "/images/sampurn-tumble.png", head: 0.75, hand: [0.90, 0.50], string: 50, swing: 15 },
  { ...spaceGlide, src: "/images/sampurn-glide-shout.png", swing: 9 },
  { name: "bank", src: "/images/sampurn-bank.png", head: 0.42, hand: [0.048, 0.46], string: 61, swing: 12 },
  { name: "roll", src: "/images/sampurn-roll.png", head: 0.67, hand: [0.107, 0.398], string: 73, swing: -10 },
  { name: "tumble", src: "/images/sampurn-tumble.png", head: 0.75, hand: [0.90, 0.50], string: 50, swing: -12 },
  { ...spaceGlide, src: "/images/sampurn-glide-shout.png", swing: 7 },
  { name: "landing", src: "/images/sampurn-landing.png", head: 0.53, hand: [0.052, 0.35], string: 45, swing: -25 },
] as const;
export const expressionScale = { seated: 0, release: 0.10, glide: 0, roll: 0.13, bank: 0.15, tumble: 0.07, landing: 0 };
type ArtPlacement = { image: HTMLImageElement; offsetY: number; headShift: number };
export const baselineOffset = (index: number) => poses[index].name === "landing" ? 0.064 : 0;

const clampUnit = (value: number) => Math.max(0, Math.min(1, value));

// Let the upper body lead the legs during a pose change. A soft band keeps
// the two silhouettes from appearing as two people across the entire frame.
export function poseBlend(progress: number, height: number, bandWidth: number) {
  const mixture = clampUnit((progress - height * (1 - bandWidth)) / bandWidth);
  return mixture * mixture * (3 - 2 * mixture);
}

// Let the upper torso flex while the shoes hold their positions.
export function bendAt(height: number, amount: number) {
  const weight = clampUnit((0.68 - height) / 0.58);
  return amount * weight * weight * (3 - 2 * weight);
}

// Trace only the person at the seated handoff, where the original illustration
// includes chair pixels behind the shoulders, hands, and between the legs.
export const seatedCutout = "M0 0H1728V2304H0Z";

export function paintPortrait(
  context: CanvasRenderingContext2D,
  from: ArtPlacement,
  to: ArtPlacement,
  silhouette: Path2D,
  cutSeated: boolean,
  progress: number,
  bend: number,
  bandWidth: number,
) {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvasWidth + 2 * canvasPad, canvasHeight);

  function paint({ image, offsetY, headShift }: ArtPlacement, incoming: boolean) {
    context.save();
    if (cutSeated && !incoming) {
      context.setTransform(canvasWidth / portrait.width, 0, 0, canvasHeight / portrait.height, canvasPad, 0);
      context.clip(silhouette);
    }
    const shiftY = offsetY * canvasHeight;
    const flex = headShift + (cutSeated && !incoming ? 0 : bend);
    const scale = Math.min(canvasWidth / image.naturalWidth, canvasHeight / image.naturalHeight);
    const drawW = image.naturalWidth * scale;
    const drawH = image.naturalHeight * scale;
    const drawX = canvasPad + (canvasWidth - drawW) / 2;
    const drawBaseY = shiftY + (canvasHeight - drawH) / 2;

    if (progress === 0 && flex === 0) {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.drawImage(image, drawX, drawBaseY, drawW, drawH);
      context.restore();
      return;
    }

    context.globalCompositeOperation = incoming ? "lighter" : "source-over";
    const ratio = image.naturalHeight / drawH;
    // Horizontal bands let the silhouette bend and blend without stretching the whole sprite.
    const band = progress === 0 ? 28 : 10;
    for (let top = 0; top < drawH; top += band) {
      const height = Math.min(band, drawH - top);
      const row = (drawBaseY + top) / canvasHeight;
      const blend = poseBlend(progress, (drawBaseY + top + height / 2) / canvasHeight, bandWidth);
      const alpha = incoming ? blend : 1 - blend;
      if (alpha < 0.004) continue;
      const sourceTop = top * ratio;
      const drawTop = drawBaseY + top;
      context.globalAlpha = alpha;
      const shift = bendAt(row, flex);
      const shear = (bendAt((drawBaseY + top + height) / canvasHeight, flex) - shift) / height;
      context.setTransform(1, 0, shear, 1, drawX + shift - shear * drawTop, 0);
      context.drawImage(image, 0, sourceTop, image.naturalWidth, height * ratio, 0, drawTop, drawW, height);
    }
    context.restore();
  }

  paint(from, false);
  if (progress > 0) paint(to, true);
}
