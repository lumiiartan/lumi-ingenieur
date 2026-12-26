export function ServiceMark({ slug, className = "" }: { slug: string; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    vectorEffect: "non-scaling-stroke",
  } as const;

  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      {slug === "hochbau" ? (
        <g {...common}>
          <path d="M28 128V48h36v80M64 72h28v56M92 40h40v88" />
          <path d="M20 128h120" />
          <path d="M40 48V28h12v20" />
        </g>
      ) : null}
      {slug === "tiefbau" ? (
        <g {...common}>
          <path d="M18 58c28 18 48-10 74 8s36 8 50-4" />
          <path d="M18 86c30 16 46-8 76 6s34 10 48-2" />
          <path d="M18 114c26 14 50-6 78 4s32 12 46 0" />
        </g>
      ) : null}
      {slug === "absteckung" ? (
        <g {...common}>
          <path d="M80 22v116M22 80h116" />
          <circle cx="80" cy="80" r="28" />
          <circle cx="80" cy="80" r="4" fill="currentColor" />
          <path d="M48 48l18 18M112 48L94 66M48 112l18-18M112 112L94 94" />
        </g>
      ) : null}
      {slug === "lageplan" ? (
        <g {...common}>
          <rect x="30" y="34" width="100" height="92" />
          <path d="M30 70h100M78 34v92" />
          <path d="M48 52h16v12H48zM96 88h20v22H96z" />
        </g>
      ) : null}
      {slug === "bestandsvermessung" ? (
        <g {...common}>
          <path d="M28 118 80 28l52 90H28z" />
          <path d="M52 118V86h20v32M92 100h18v18" />
          <circle cx="80" cy="64" r="6" />
        </g>
      ) : null}
      {slug === "3d-laserscanning" ? (
        <g {...common}>
          {Array.from({ length: 7 }, (_, row) =>
            Array.from({ length: 7 }, (_, col) => (
              <circle key={`${row}-${col}`} cx={32 + col * 16} cy={32 + row * 16} r="1.6" fill="currentColor" stroke="none" />
            )),
          )}
          <path d="M80 80 132 48" />
        </g>
      ) : null}
      {slug === "grenzanzeigen" ? (
        <g {...common}>
          <path d="M36 124 64 36l32 28 28-20" />
          <path d="M64 36v88M96 64v60" />
          <circle cx="64" cy="36" r="5" />
          <circle cx="96" cy="64" r="5" />
        </g>
      ) : null}
      {slug === "wohnflaechenberechnung" ? (
        <g {...common}>
          <path d="M28 70 80 28l52 42v58H28V70z" />
          <path d="M52 128V92h24v36M92 100h20v28" />
          <path d="M40 78h18M108 64v18" />
        </g>
      ) : null}
    </svg>
  );
}
