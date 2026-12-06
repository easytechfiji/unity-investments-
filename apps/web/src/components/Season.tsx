import type { Season } from '@od/shared';

// Seasonal touches (update 03, part 1). The API decides the season in Fiji time and
// the layout renders these on the server, so there is no flash when the page loads.
// The wording was confirmed by the owner.

const GREETING: Record<Season, string> = {
  christmas: 'Merry Christmas and a happy New Year from Unity Investment',
  'new-year': 'Happy New Year 2027 from Unity Investment',
};

/** The thin greeting strip above the header. */
export function SeasonStrip({ season }: { season: Season | null }) {
  if (!season) return null;
  return (
    <div className="season-strip">
      <p className="wrap">{GREETING[season]}</p>
    </div>
  );
}

const BULBS = ['#c8102e', '#e0a100', '#1d7a3a', '#13649a'];

/**
 * A string of lights along the bottom of the header. Decorative only, so screen
 * readers skip it. One 120 px tile repeats across the full width.
 */
export function SeasonLights({ season }: { season: Season | null }) {
  if (!season) return null;
  return (
    <svg className="season-lights" aria-hidden="true" focusable="false" height="18" width="100%">
      <defs>
        <pattern id="season-lights-tile" width="120" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 3 Q15 9 30 3 T60 3 T90 3 T120 3" fill="none" stroke="#3b3b3b" />
          {BULBS.map((colour, index) => (
            <g key={colour} transform={`translate(${index * 30 + 15} 6)`}>
              <rect x="-2" y="0" width="4" height="3" fill="#3b3b3b" />
              <ellipse cx="0" cy="8" rx="4" ry="6" fill={colour} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="18" fill="url(#season-lights-tile)" />
    </svg>
  );
}
