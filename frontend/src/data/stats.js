// Growing headline numbers.
// From the base date: clients and projects go up by 1 every full week,
// years of experience go up by 1 every full year. The rating stays fixed
// and should only be changed by hand when the real average changes.
// This file is also read by scripts/seo-prerender.js at build time, so keep it plain JS.

const BASE_DATE = "2026-12-04T00:00:00+05:30";
const BASE = { clients: 370, projects: 710, years: 9 };
export const RATING = "4.9";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function getStats(now = new Date()) {
  const start = new Date(BASE_DATE);
  const weeks = Math.max(0, Math.floor((now.getTime() - start.getTime()) / WEEK_MS));

  let years = now.getFullYear() - start.getFullYear();
  const anniversary = new Date(start);
  anniversary.setFullYear(start.getFullYear() + years);
  if (now < anniversary) years -= 1;
  years = Math.max(0, years);

  return {
    clients: BASE.clients + weeks,
    projects: BASE.projects + weeks,
    years: BASE.years + years,
    rating: RATING,
  };
}
