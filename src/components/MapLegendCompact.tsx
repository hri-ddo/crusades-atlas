import type {
  CrusadeRoute,
  MapConfig,
  TerritorySide,
} from '../types/crusades'
import { getRoutesForYear, isRouteActive } from '../types/crusades'

export interface MapLegendCompactProps {
  sideColors: MapConfig['sideColors']
  routes: CrusadeRoute[]
  routesVisible: boolean
  currentYear: number
}

const TERRITORY_LABELS: {
  side: TerritorySide
  label: string
}[] = [
  { side: 'christian', label: 'Latin' },
  { side: 'byzantine', label: 'Byzantine' },
  { side: 'muslim', label: 'Muslim' },
]

export default function MapLegendCompact({
  sideColors,
  routes,
  routesVisible,
  currentYear,
}: MapLegendCompactProps) {
  const visibleRoutes = getRoutesForYear(routes, currentYear)

  return (
    <aside className="atlas-legend-compact" aria-label="Map legend">
      <p className="atlas-legend-compact-title">Map key</p>

      <div className="atlas-legend-territories">
        {TERRITORY_LABELS.map(({ side, label }) => (
          <span key={side} className="atlas-legend-compact-item">
            <span
              className="atlas-legend-territory-swatch"
              style={{ backgroundColor: sideColors[side] }}
              aria-hidden="true"
            />
            {label}
          </span>
        ))}
      </div>

      {routesVisible && visibleRoutes.length > 0 && (
        <div className="atlas-legend-routes" aria-label="Crusade routes">
          {visibleRoutes.map((route) => {
            const active = isRouteActive(route, currentYear)
            return (
              <span
                key={route.id}
                className={`atlas-legend-compact-item ${
                  active ? 'is-current' : 'is-completed'
                }`}
                title={`${route.name}: ${route.branches.length} route${
                  route.branches.length === 1 ? '' : 's'
                }`}
              >
                <span
                  className="atlas-legend-route-swatch"
                  style={{ borderColor: route.color }}
                  aria-hidden="true"
                />
                {route.name.replace(' Crusade', '')}
              </span>
            )
          })}
        </div>
      )}
      {routesVisible && visibleRoutes.length === 0 && (
        <p className="atlas-legend-empty">No route yet</p>
      )}
    </aside>
  )
}
