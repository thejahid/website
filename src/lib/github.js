/**
 * @typedef {{ date: string, level: number, count: number }} ContributionDay
 * @typedef {{ total: number, days: ContributionDay[] }} ContributionCalendar
 */

/** @param {string} tag @param {string} name */
function attr(tag, name) {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`));
  return match ? match[1] : '';
}

/**
 * @param {string} html
 * @returns {ContributionCalendar}
 */
export function parseContributions(html) {
  /** @type {Map<string, number>} */
  const counts = new Map();
  for (const m of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g)) {
    const id = attr(m[1], 'for');
    const text = m[2].trim();
    const count = text.match(/^([\d,]+)\s+contributions?\b/i);
    if (count) counts.set(id, Number(count[1].replace(/,/g, '')));
    else if (/^No contributions\b/i.test(text)) counts.set(id, 0);
  }

  /** @type {ContributionDay[]} */
  const days = [];
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const tag = m[0];
    const date = attr(tag, 'data-date');
    const level = attr(tag, 'data-level');
    const count = counts.get(attr(tag, 'id'));
    if (!/^[0-4]$/.test(level) || count === undefined) {
      throw new Error('Unexpected GitHub contribution calendar format');
    }
    days.push({ date, level: Number(level), count });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const heading = html.match(/id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/);
  const totalMatch = heading?.[1].replace(/<[^>]*>/g, '').match(/([\d,]+)\s+contributions?/i);
  if (days.length < 350 || !totalMatch) {
    throw new Error('GitHub contribution calendar is incomplete');
  }
  return { total: Number(totalMatch[1].replace(/,/g, '')), days };
}

/** @returns {Promise<ContributionCalendar>} */
export async function fetchContributions() {
  const res = await fetch('https://github.com/users/thejahid/contributions', {
    headers: { 'User-Agent': 'thejahid.com', 'Accept-Language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  return parseContributions(await res.text());
}

/** @param {ContributionDay} day */
export function contributionLabel(day) {
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  const count = day.count === 0 ? 'No contributions' : `${day.count.toLocaleString('en-US')} ${day.count === 1 ? 'contribution' : 'contributions'}`;
  return `${count} on ${date}`;
}

/** @param {ContributionDay[]} days */
export function leadingDays(days) {
  return days.length ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;
}
