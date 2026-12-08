import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { applySeason, currentSeason, seasonFor } from '../../client/src/lib/season.js';
import { CHRISTMAS_THEME_COLORS, applyTheme } from '../../client/src/lib/theme.js';

afterEach(() => {
  applySeason(null);
});

/** Relative luminance of a #rrggbb colour (WCAG formula). */
function luminance(hex: string): number {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((i) => Number.parseInt(value.slice(i, i + 2), 16) / 255);
  const linear = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0]! + 0.7152 * linear[1]! + 0.0722 * linear[2]!;
}

function contrast(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
}

// Read from the repository root, where the tests run.
const CSS = readFileSync('client/src/styles/season.css', 'utf8');

/** A token of the Christmas palette, light or dark. */
function token(name: string, theme: 'light' | 'dark'): string {
  const start =
    theme === 'light'
      ? CSS.indexOf(":root[data-season='christmas'] {")
      : CSS.indexOf(":root[data-theme='dark'][data-season='christmas'] {");
  const block = CSS.slice(start, CSS.indexOf('}', start));
  const match = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`).exec(block);
  if (!match) {
    throw new Error(`token not found: ${name} (${theme})`);
  }
  return match[1]!;
}

describe('The Christmas season', () => {
  it('runs from 1 December to 6 January, and only then', () => {
    expect(seasonFor(new Date(2026, 10, 30))).toBeNull();
    expect(seasonFor(new Date(2026, 11, 1))).toBe('christmas');
    expect(seasonFor(new Date(2026, 11, 25))).toBe('christmas');
    expect(seasonFor(new Date(2026, 11, 31))).toBe('christmas');
    expect(seasonFor(new Date(2027, 0, 6))).toBe('christmas');
    expect(seasonFor(new Date(2027, 0, 7))).toBeNull();
    expect(seasonFor(new Date(2027, 6, 14))).toBeNull();
  });

  it('is set on <html> and read back from it', () => {
    applySeason('christmas');
    expect(document.documentElement.dataset['season']).toBe('christmas');
    expect(currentSeason()).toBe('christmas');
    applySeason(null);
    expect(document.documentElement.dataset['season']).toBeUndefined();
    expect(currentSeason()).toBeNull();
  });

  it('gives the browser bar the colour of the season’s page', () => {
    const meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
    applySeason('christmas');
    for (const theme of ['light', 'dark'] as const) {
      applyTheme(theme);
      expect(meta.getAttribute('content')).toBe(CHRISTMAS_THEME_COLORS[theme]);
      expect(CHRISTMAS_THEME_COLORS[theme].toLowerCase()).toBe(token('--c-cream', theme).toLowerCase());
    }
    meta.remove();
  });

  it('keeps the colours of the constellations', () => {
    // The star chart must still match the table.
    for (const family of ['--t-green', '--t-pink', '--t-blue', '--t-red', '--t-orange']) {
      expect(CSS).not.toContain(`${family}:`);
    }
  });

  describe('stays readable', () => {
    const pairs: [string, string, string, number][] = [
      ['--c-ink', '--c-paper', 'text on a panel', 4.5],
      ['--c-ink', '--c-cream', 'text on the page', 4.5],
      ['--c-ink-soft', '--c-paper', 'secondary text on a panel', 4.5],
      ['--c-ink-soft', '--c-cream', 'secondary text on the page', 4.5],
      ['--c-violet', '--c-paper', 'accent on a panel', 3],
      ['--c-gold', '--c-paper', '"your turn" title', 3],
      ['--btn-primary-ink', '--btn-primary-bg', 'main button', 4.5],
    ];
    for (const theme of ['light', 'dark'] as const) {
      for (const [fg, bg, label, minimum] of pairs) {
        it(`${theme}: ${label}`, () => {
          const ratio = contrast(token(fg, theme), token(bg, theme));
          expect(ratio, `${fg} on ${bg} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(minimum);
        });
      }
    }
  });
});
