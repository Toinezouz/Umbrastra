import { currentSeason } from '../../lib/season.js';
import { Garland } from './Garland.js';

/** Where the snowflakes rest, in % of the page: near the edges, away from the content. */
const FLAKES = [
  { x: 5, y: 18, s: 18 },
  { x: 12, y: 46, s: 12 },
  { x: 7, y: 70, s: 15 },
  { x: 18, y: 30, s: 9 },
  { x: 24, y: 62, s: 11 },
  { x: 92, y: 22, s: 16 },
  { x: 86, y: 44, s: 11 },
  { x: 95, y: 60, s: 13 },
  { x: 80, y: 28, s: 9 },
  { x: 76, y: 68, s: 12 },
  { x: 30, y: 12, s: 10 },
  { x: 68, y: 14, s: 10 },
];

/** Pine trees standing on the snowy hills: position (% from the left) and height (px). */
const TREES = [
  { x: 4, h: 62 },
  { x: 8.5, h: 44 },
  { x: 13, h: 34 },
  { x: 84, h: 38 },
  { x: 89.5, h: 58 },
  { x: 94.5, h: 46 },
];

/**
 * The sky behind every screen: a still night.
 *
 * One soft glow near the horizon and a sparse field of faint stars, nothing
 * else and nothing that moves. It is there to give the page depth, never to
 * be looked at: the table is what matters. Decorative, hidden from assistive
 * technologies. Styles: `.sky` in base.css.
 *
 * During the Christmas season (see lib/season.ts) the same night gets a
 * garland of lights in the five constellation colours, a few snowflakes,
 * snowy hills with pine trees, and one short snowfall when the page opens
 * (styles: season.css). Still everything else.
 */
export function SkyBackdrop(): JSX.Element {
  const christmas = currentSeason() === 'christmas';
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__stars" />
      {christmas ? (
        <>
          <div className="sky__snowfall" />
          <Garland className="sky__garland" />
          {FLAKES.map(({ x, y, s }) => (
            <svg
              key={`${String(x)}-${String(y)}`}
              className="sky__flake"
              viewBox="0 0 24 24"
              style={{ left: `${String(x)}%`, top: `${String(y)}%`, width: s, height: s }}
              focusable="false"
            >
              <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9.5 3.8 12 6.2l2.5-2.4M9.5 20.2 12 17.8l2.5 2.4" />
            </svg>
          ))}
          <svg className="sky__hills" viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
            <path className="sky__hill sky__hill--back" d="M0 70 C240 30 420 40 640 66 S1060 34 1440 58 V120 H0Z" />
            <path className="sky__hill sky__hill--front" d="M0 92 C300 62 520 70 760 90 S1180 70 1440 84 V120 H0Z" />
          </svg>
          {TREES.map(({ x, h }) => (
            <svg
              key={String(x)}
              className="sky__tree"
              viewBox="0 0 40 60"
              style={{ left: `${String(x)}%`, height: h, width: (h * 2) / 3 }}
              focusable="false"
            >
              <path d="M20 2 L31 20 H25 L35 36 H27 L38 54 H2 L13 36 H5 L15 20 H9Z M18 54h4v6h-4Z" />
            </svg>
          ))}
        </>
      ) : null}
    </div>
  );
}
