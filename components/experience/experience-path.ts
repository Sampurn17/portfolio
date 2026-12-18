export const experiencePathSize = { width: 1000, height: 760 };
export const experienceWaypoints = [
  { x: 790, y: 190 },
  { x: 230, y: 570 },
];

const curves = [
  [690, 70, 790, 100, 790, 190],
  [790, 370, 230, 390, 230, 570],
  [230, 665, 360, 715, 520, 760],
];

export const mobileRouteInset = 23;

export function experiencePath(width: number, height: number, mobile = false) {
  if (mobile) {
    const x = width - mobileRouteInset;
    const row = height / experienceWaypoints.length;
    return `M${x + 7} 0 C${x + 7} ${row * .2} ${x} ${row * .3} ${x} ${row * .5}`
      + experienceWaypoints.map((_, index) => {
        const from = row * (index + .5);
        const to = Math.min(height, from + row);
        const bend = x + (index === 1 ? 17 : -30);
        return `C${bend} ${from + (to - from) / 3} ${bend} ${to - (to - from) / 3} ${x} ${to}`;
      }).join("");
  }

  const scaleX = width / experiencePathSize.width;
  const scaleY = height / experiencePathSize.height;
  return `M${650 * scaleX} 0` + curves.map(([x1, y1, x2, y2, x, y]) =>
    `C${x1 * scaleX} ${y1 * scaleY} ${x2 * scaleX} ${y2 * scaleY} ${x * scaleX} ${y * scaleY}`,
  ).join("");
}
