/**
 * Seasons: a festive look for part of the year, on top of the usual one.
 *
 * The season is decided by the date alone, on the player's own device, so
 * nothing needs to be switched on or off: from 1 December to 6 January
 * (Epiphany) the game wears its Christmas look, then returns by itself to
 * its everyday look. Rules, texts and colours of the constellations never
 * change with the season.
 *
 * The season goes on `<html data-season="christmas">` (index.html sets it
 * before the first paint too, with the same dates).
 */

export type Season = 'christmas';

/** The season of a given day, or null for the everyday look. */
export function seasonFor(date: Date): Season | null {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 || (month === 0 && day <= 6)) {
    return 'christmas';
  }
  return null;
}

/** The season now, as set on the page (or computed from today's date). */
export function currentSeason(): Season | null {
  if (typeof document !== 'undefined') {
    return document.documentElement.dataset['season'] === 'christmas' ? 'christmas' : null;
  }
  return seasonFor(new Date());
}

/** Puts the season on `<html>`, or removes it outside any season. */
export function applySeason(season: Season | null): void {
  if (typeof document === 'undefined') {
    return;
  }
  if (season) {
    document.documentElement.dataset['season'] = season;
  } else {
    delete document.documentElement.dataset['season'];
  }
}
