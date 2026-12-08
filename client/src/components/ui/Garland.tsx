import { COLOR_ORDER } from '@umbrastra/shared';

/**
 * A garland of fairy lights, for the Christmas season: a wire in swags, and
 * bulbs in the colours of the five constellations, in their order. Still
 * (nothing blinks), decorative, hidden from assistive technologies.
 *
 * Drawn once in a wide frame (4000 x 48) that the stylesheet crops to the
 * width of the page, so the bulbs keep their shape at every size.
 */
const PERIOD = 200;
const SWAGS = 20;
const SAG = 26;

/** A point of the swag starting at x0, for t from 0 to 1 (quadratic curve). */
function swagPoint(x0: number, t: number): { x: number; y: number } {
  return { x: x0 + PERIOD * t, y: 4 + 2 * t * (1 - t) * SAG };
}

const WIRE = Array.from(
  { length: SWAGS },
  (_, i) => `M${String(i * PERIOD)} 4 Q${String(i * PERIOD + PERIOD / 2)} ${String(4 + SAG)} ${String((i + 1) * PERIOD)} 4`,
).join(' ');

const BULBS = Array.from({ length: SWAGS }, (_, swag) =>
  [0.25, 0.5, 0.75].map((t, k) => ({
    ...swagPoint(swag * PERIOD, t),
    color: COLOR_ORDER[(swag * 3 + k) % COLOR_ORDER.length]!,
  })),
).flat();

export function Garland({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      className={`garland ${className}`.trim()}
      viewBox="0 0 4000 48"
      preserveAspectRatio="xMinYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <path d={WIRE} className="garland__wire" />
      {BULBS.map(({ x, y, color }) => (
        <g key={`${x.toFixed(0)}-${y.toFixed(0)}`} data-color={color} className="garland__bulb">
          <circle cx={x} cy={y + 10} r={10} className="garland__glow" />
          <rect x={x - 2.2} y={y - 0.5} width={4.4} height={4} rx={1} className="garland__cap" />
          <ellipse cx={x} cy={y + 9.5} rx={4.4} ry={6.4} className="garland__glass" />
        </g>
      ))}
    </svg>
  );
}
