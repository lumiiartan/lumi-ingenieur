import Link from "next/link";
import { cities, site } from "@/lib/catalog";
import { distanceKm } from "@/lib/geo";

const office = { lat: site.geo.lat, lng: site.geo.lng };
const KM_PER_DEG_LAT = 111.2;
const kmPerDegLng = KM_PER_DEG_LAT * Math.cos((office.lat * Math.PI) / 180);

// Map window: 80 km around the office, 10 px per km.
const SCALE = 5;
const RANGE = 72;
const SIZE = RANGE * 2 * SCALE;

function project(lat: number, lng: number) {
  const x = (lng - office.lng) * kmPerDegLng;
  const y = (lat - office.lat) * KM_PER_DEG_LAT;
  return { x: SIZE / 2 + x * SCALE, y: SIZE / 2 - y * SCALE };
}

// Label placement per city, to keep names clear of each other.
const labelSide: Record<string, "left" | "right" | "above" | "below"> = {
  frankfurt: "above",
  offenbach: "below",
  hanau: "right",
  aschaffenburg: "right",
  darmstadt: "right",
  mannheim: "right",
  wiesbaden: "above",
  mainz: "left",
};

/** Radius map around the office in Langen: rings every 20 km, cities at their true bearing and distance. */
export function AreaMap({ current }: { current?: string }) {
  const rings = [20, 40, 60];
  return (
    <figure className="area-map">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-labelledby="area-map-title">
        <title id="area-map-title">Karte: Büro in Langen und Einsatzorte im Umkreis</title>
        <defs>
          <radialGradient id="area-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#01285F" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#01285F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2} fill="url(#area-fade)" />
        <g className="area-grid">
          {Array.from({ length: 7 }, (_, index) => {
            const offset = (index + 1) * (SIZE / 8);
            return (
              <g key={index}>
                <path d={`M${offset} 0V${SIZE}`} />
                <path d={`M0 ${offset}H${SIZE}`} />
              </g>
            );
          })}
        </g>
        <g className="area-rings">
          {rings.map((km, index) => (
            <g key={km} style={{ ["--i" as string]: index }}>
              <circle cx={SIZE / 2} cy={SIZE / 2} r={km * SCALE} pathLength={1} />
              <text x={SIZE / 2 + 6} y={SIZE / 2 - km * SCALE - 6} className="area-ring-label num">
                {km} km
              </text>
            </g>
          ))}
        </g>
        <path className="area-axis" d={`M${SIZE / 2} 0V${SIZE}M0 ${SIZE / 2}H${SIZE}`} />
        <text x={SIZE / 2 + 6} y={16} className="area-ring-label">
          N
        </text>
        {cities
          .filter((city) => city.slug !== "langen")
          .map((city) => {
            const point = project(city.lat, city.lng);
            const km = Math.round(distanceKm(office, city));
            const side = labelSide[city.slug] ?? "right";
            const dx = side === "left" ? -12 : side === "right" ? 12 : 0;
            const dy = side === "above" ? -14 : side === "below" ? 24 : 5;
            const anchor = side === "left" ? "end" : side === "right" ? "start" : "middle";
            return (
              <Link
                key={city.slug}
                href={`/einsatzgebiet/${city.slug}/`}
                className={`area-city ${current === city.slug ? "is-current" : ""}`}
                aria-label={`${city.name}, ${km} km vom Büro`}
              >
                <circle cx={point.x} cy={point.y} r={18} className="area-city-hit" />
                <circle cx={point.x} cy={point.y} r={5} className="area-city-dot" />
                <text x={point.x + dx} y={point.y + dy} textAnchor={anchor} className="area-city-label">
                  {city.name.replace(" am Main", "")}
                  <tspan className="area-city-km num" dx="6">
                    {km} km
                  </tspan>
                </text>
              </Link>
            );
          })}
        <g className="area-office">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={14} className="area-office-pulse" />
          <circle cx={SIZE / 2} cy={SIZE / 2} r={6.5} fill="#FA4616" />
          <text x={SIZE / 2 + 14} y={SIZE / 2 + 26} className="area-office-label">
            Langen, Büro
          </text>
        </g>
      </svg>
      <figcaption className="small">
        Ringe im Abstand von 20 km um das Büro. Weitere Orte bis etwa 200 km um Frankfurt nach Absprache.
      </figcaption>
    </figure>
  );
}
