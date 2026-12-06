// The seasonal theme (update 03, part 1). The owner picks a setting in admin
// Settings; the API turns it into the season to show today, using the date in Fiji.

export const SEASON_SETTINGS = ['auto', 'christmas', 'new-year', 'off'] as const;
export type SeasonSetting = (typeof SEASON_SETTINGS)[number];

/** What the storefront draws. Null means no theme. */
export type Season = 'christmas' | 'new-year';

const FIJI_TIME_ZONE = 'Pacific/Fiji';

/** Month (1 to 12) and day of the month in Fiji at the given moment. */
export function fijiMonthDay(now: Date): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-NZ', {
    timeZone: FIJI_TIME_ZONE,
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const value = (type: 'month' | 'day') =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { month: value('month'), day: value('day') };
}

/**
 * The season to show. "auto" means Christmas for all of December and New Year
 * from 1 to 10 January, in Fiji time; nothing the rest of the year.
 */
export function resolveSeason(setting: SeasonSetting, now: Date = new Date()): Season | null {
  if (setting === 'off') return null;
  if (setting !== 'auto') return setting;
  const { month, day } = fijiMonthDay(now);
  if (month === 12) return 'christmas';
  if (month === 1 && day <= 10) return 'new-year';
  return null;
}
