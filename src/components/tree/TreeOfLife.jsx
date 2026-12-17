import { AREAS, PATHS, AREA_BY_ID } from '../../content/sefirot'

const R = 27
const level = (n) => Math.min(1, (n ?? 0) / 5)

// El Árbol de la Vida dibujado en SVG: cada sefirá brilla según lo que cuidaste en la semana
export default function TreeOfLife({ light, onSelect }) {
  return (
    <svg viewBox="0 0 400 610" className="mx-auto w-full max-w-sm select-none" role="img" aria-label="Tu Árbol">
      <defs>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {PATHS.map(([a, b]) => {
        const A = AREA_BY_ID[a]
        const B = AREA_BY_ID[b]
        const lit = Math.min(level(light[a]), level(light[b]))
        return (
          <line
            key={`${a}-${b}`}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke={lit > 0 ? 'var(--accent)' : 'var(--ink)'}
            strokeOpacity={lit > 0 ? 0.25 + lit * 0.5 : 0.12}
            strokeWidth={lit > 0 ? 1.6 : 1}
            className="transition-all duration-700"
          />
        )
      })}

      {AREAS.map((area) => {
        const n = light[area.id] ?? 0
        const l = level(n)
        return (
          <g key={area.id} onClick={() => onSelect(area.id)} className="cursor-pointer">
            {l > 0 && (
              <circle
                cx={area.x}
                cy={area.y}
                r={R + 6}
                fill="var(--accent)"
                opacity={0.25 + l * 0.5}
                filter="url(#glow)"
                className="animate-[tree-pulse_5s_ease-in-out_infinite]"
                style={{ transformOrigin: `${area.x}px ${area.y}px` }}
              />
            )}
            <circle
              cx={area.x}
              cy={area.y}
              r={R}
              fill={l > 0 ? 'var(--accent)' : 'var(--card)'}
              fillOpacity={l > 0 ? 0.18 + l * 0.55 : 1}
              stroke={l > 0 ? 'var(--accent)' : 'var(--card-line)'}
              strokeWidth="1.2"
              className="transition-all duration-700"
            />
            {n > 0 && (
              <text
                x={area.x}
                y={area.y + 5}
                textAnchor="middle"
                className="font-impact"
                fontSize="15"
                fill={l > 0.6 ? 'var(--on-accent)' : 'var(--ink)'}
              >
                {n}
              </text>
            )}
            <text x={area.x} y={area.y + R + 16} textAnchor="middle" fontSize="11" fill="var(--ink)" opacity="0.85">
              {area.name}
            </text>
            {/* área táctil más grande que el círculo */}
            <circle cx={area.x} cy={area.y + 8} r={R + 14} fill="transparent" />
          </g>
        )
      })}
    </svg>
  )
}
