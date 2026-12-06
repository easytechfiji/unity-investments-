import type { Season } from '@od/shared';

// Seasonal touches (update 03, part 1). The API decides the season in Fiji time and
// the layout renders these on the server, so there is no flash when the page loads.
// The wording was confirmed by the owner. Everything here is decorative and hidden
// from screen readers, except the greeting itself. Movement stops for visitors who
// ask for reduced motion (globals.css).

const GREETING: Record<Season, string> = {
  christmas: 'Merry Christmas and a happy New Year from Unity Investment',
  'new-year': 'Happy New Year 2027 from Unity Investment',
};

/** A five pointed star, drawn either side of the greeting. */
function Star() {
  return (
    <svg className="season-star" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z" />
    </svg>
  );
}

const FLAKES = 14;

/** The greeting strip above the header, with a little falling snow. */
export function SeasonStrip({ season }: { season: Season | null }) {
  if (!season) return null;
  return (
    <div className="season-strip">
      <div className="season-snow" aria-hidden="true">
        {Array.from({ length: FLAKES }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <p className="wrap">
        <Star />
        <span>{GREETING[season]}</span>
        <Star />
      </p>
    </div>
  );
}

const BULB_COLOURS = ['#c8102e', '#e0a100', '#1d7a3a', '#13649a'];
// Enough bulbs, 30 px apart, for a 2700 px wide screen. The SVG clips the rest.
const BULBS = 90;

/**
 * A string of lights. Each bulb is its own shape so they can twinkle in turn.
 * Used along the bottom of the header and the top of the footer.
 */
export function SeasonLights({ season }: { season: Season | null }) {
  if (!season) return null;
  return (
    <svg className="season-lights" aria-hidden="true" focusable="false" height="20" width="100%">
      <path
        d={`M0 3 ${Array.from({ length: BULBS }, (_, i) => `Q${i * 30 + 15} 9 ${i * 30 + 30} 3`).join(' ')}`}
        fill="none"
        stroke="#3b3b3b"
      />
      {Array.from({ length: BULBS }, (_, index) => (
        <g key={index} transform={`translate(${index * 30 + 15} 6)`}>
          <rect x="-2" y="0" width="4" height="3" fill="#3b3b3b" />
          <ellipse
            className="season-bulb"
            cx="0"
            cy="9"
            rx="4"
            ry="6"
            fill={BULB_COLOURS[index % BULB_COLOURS.length]}
          />
        </g>
      ))}
    </svg>
  );
}
