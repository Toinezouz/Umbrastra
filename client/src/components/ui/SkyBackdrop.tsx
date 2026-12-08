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

/** Decorated trees standing on the snowy hills: position (% from the left) and height (px). */
const TREES = [
  { x: 2, h: 150 },
  { x: 9, h: 104 },
  { x: 86, h: 112 },
  { x: 93, h: 160 },
];

/** Presents under the trees: position (%), size (px) and wrapping colours. */
const GIFTS = [
  { x: 6.5, s: 34, paper: '#d7263d', ribbon: '#f7c948' },
  { x: 13.5, s: 26, paper: '#1f8a4c', ribbon: '#ffffff' },
  { x: 82, s: 30, paper: '#f7c948', ribbon: '#d7263d' },
  { x: 90.5, s: 24, paper: '#2f6fd6', ribbon: '#ffffff' },
];

/** Baubles hanging on each tree, in the tree's own frame (40 x 60). */
const TREE_BAUBLES = [
  { cx: 17, cy: 19, c: '#d7263d' },
  { cx: 24, cy: 25, c: '#f7c948' },
  { cx: 13, cy: 33, c: '#2f6fd6' },
  { cx: 27, cy: 38, c: '#d7263d' },
  { cx: 19, cy: 44, c: '#f7c948' },
  { cx: 9, cy: 49, c: '#e9e3ff' },
  { cx: 31, cy: 50, c: '#2f6fd6' },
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
 * garland of lights in the five constellation colours, snowflakes, snowy
 * hills with decorated trees and presents, and one short snowfall when the
 * page opens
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
              viewBox="0 0 40 64"
              style={{ left: `${String(x)}%`, height: h, width: (h * 40) / 64 }}
              focusable="false"
            >
              <rect x="17.5" y="55" width="5" height="8" className="sky__trunk" />
              <path d="M20 6 L31 22 H25 L35 38 H28 L39 56 H1 L12 38 H5 L15 22 H9Z" className="sky__pine" />
              <path d="M11 24 Q21 29 29 23 M8 40 Q20 46 33 39" className="sky__tinsel" />
              {TREE_BAUBLES.map(({ cx, cy, c }) => (
                <circle key={`${String(cx)}-${String(cy)}`} cx={cx} cy={cy} r="1.9" fill={c} />
              ))}
              <path
                d="M20 0.5l1.5 3.3 3.6.4-2.7 2.4.8 3.5L20 8.3l-3.2 1.8.8-3.5-2.7-2.4 3.6-.4Z"
                className="sky__topper"
              />
            </svg>
          ))}
          {GIFTS.map(({ x, s, paper, ribbon }) => (
            <svg
              key={String(x)}
              className="sky__gift"
              viewBox="0 0 20 20"
              style={{ left: `${String(x)}%`, width: s, height: s }}
              focusable="false"
            >
              <rect x="1" y="6" width="18" height="14" rx="1" fill={paper} />
              <rect x="0" y="5" width="20" height="4" rx="1" fill={paper} />
              <rect x="8.5" y="5" width="3" height="15" fill={ribbon} />
              <rect x="0" y="6.2" width="20" height="1.6" fill={ribbon} />
              <path d="M10 5 C6 0 3 2 5 4.6 Z M10 5 C14 0 17 2 15 4.6 Z" fill={ribbon} />
            </svg>
          ))}
        </>
      ) : null}
    </div>
  );
}
