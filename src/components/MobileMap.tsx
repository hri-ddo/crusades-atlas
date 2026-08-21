import { useCallback, useEffect, useMemo, useRef } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Polygon,
  Polyline,
  Tooltip,
  useMap,
  useMapEvents,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-gesture-handling'
import 'leaflet-gesture-handling/dist/leaflet-gesture-handling.css'
import {
  getActiveLocations,
  getRoutesForYear,
  getTerritoriesForYear,
  isRouteActive,
  type CrusadeLocation,
  type CrusadeRoute,
  type LatLng,
  type MapConfig,
  type TerritoryCheckpoint,
  type TerritoryPolygon,
} from '../types/crusades'

export interface MobileMapProps {
  currentYear: number
  selectedId: string | null
  routesVisible: boolean
  sheetExpanded: boolean
  locations: CrusadeLocation[]
  routes: CrusadeRoute[]
  territories: TerritoryCheckpoint[]
  mapConfig: MapConfig
  onSelectLocation: (location: CrusadeLocation) => void
  selectedTerritoryId: string | null
  onSelectTerritory: (territory: TerritoryPolygon) => void
  onClearTerritory: () => void
}

function createPinIcon(active: boolean): L.DivIcon {
  const stroke = active ? '#fbbf24' : '#d4a574'
  const fill = active ? '#fef3c7' : '#f8fafc'
  return L.divIcon({
    className: `crusade-pin${active ? ' active' : ''}`,
    html: `<div class="crusade-pin-inner" aria-hidden="true">
      <span class="crusade-pin-pulse"></span>
      <svg class="crusade-pin-svg" width="28" height="36" viewBox="0 0 28 36" focusable="false">
        <path d="M14 1.5C7.65 1.5 2.5 6.65 2.5 13.1c0 8.2 10.1 20.1 11.16 21.32a.5.5 0 0 0 .68 0C15.4 33.2 25.5 21.3 25.5 13.1 25.5 6.65 20.35 1.5 14 1.5z" fill="${stroke}" stroke="#0b1220" stroke-width="1.4"/>
        <circle cx="14" cy="13" r="5.2" fill="${fill}"/>
      </svg>
    </div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 42],
    popupAnchor: [0, -36],
  })
}

function FlyToSelected({
  selectedId,
  locations,
}: {
  selectedId: string | null
  locations: CrusadeLocation[]
}) {
  const map = useMap()

  useEffect(() => {
    if (!selectedId) return
    const loc = locations.find((item) => item.id === selectedId)
    if (!loc) return
    map.flyTo(loc.coords, Math.max(map.getZoom(), 6), {
      duration: 0.85,
    })
  }, [selectedId, locations, map])

  return null
}

function MapInteractionGuard({ sheetExpanded }: { sheetExpanded: boolean }) {
  const map = useMap()

  useEffect(() => {
    const id = window.setTimeout(() => map.invalidateSize(), 60)
    return () => window.clearTimeout(id)
  }, [map])

  useEffect(() => {
    if (sheetExpanded) {
      map.dragging.disable()
      map.touchZoom.disable()
    } else {
      map.dragging.enable()
      map.touchZoom.enable()
    }
  }, [sheetExpanded, map])

  return null
}

function MapClickDeselect({
  onClearTerritory,
  ignoreNextMapClickRef,
}: {
  onClearTerritory: () => void
  ignoreNextMapClickRef: React.MutableRefObject<boolean>
}) {
  useMapEvents({
    click: () => {
      if (ignoreNextMapClickRef.current) {
        ignoreNextMapClickRef.current = false
        return
      }
      onClearTerritory()
    },
  })
  return null
}

function TerritoryShape({
  territory,
  color,
  selected,
  onSelect,
  ignoreNextMapClickRef,
}: {
  territory: TerritoryPolygon
  color: string
  selected: boolean
  onSelect: (territory: TerritoryPolygon) => void
  ignoreNextMapClickRef: React.MutableRefObject<boolean>
}) {
  const polygonRef = useRef<L.Polygon | null>(null)

  const handleSelect = useCallback(() => {
    ignoreNextMapClickRef.current = true
    onSelect(territory)
  }, [ignoreNextMapClickRef, onSelect, territory])

  useEffect(() => {
    const element = polygonRef.current?.getElement()
    if (!element) return

    element.setAttribute('tabindex', '0')
    element.setAttribute('role', 'button')
    element.setAttribute(
      'aria-label',
      `${territory.name}, controlled by ${territory.controller}. Select for details.`,
    )

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        handleSelect()
      }
    }
    element.addEventListener('keydown', handleKeyDown)
    return () => element.removeEventListener('keydown', handleKeyDown)
  }, [territory, handleSelect])

  return (
    <Polygon
      ref={polygonRef}
      positions={territory.positions}
      smoothFactor={0.35}
      eventHandlers={{
        click: (event) => {
          L.DomEvent.stopPropagation(event.originalEvent)
          handleSelect()
        },
        mousedown: (event) => {
          L.DomEvent.stopPropagation(event.originalEvent)
        },
        touchstart: (event) => {
          L.DomEvent.stopPropagation(event.originalEvent)
        },
      }}
      pathOptions={{
        color,
        fillColor: color,
        fillOpacity: selected ? 0.42 : 0.26,
        weight: selected ? 3 : 1.5,
        opacity: selected ? 1 : 0.76,
        className: `territory-path${selected ? ' territory-path-selected' : ''}`,
        interactive: true,
      }}
    />
  )
}

function AnimatedRoutes({
  visible,
  routes,
  currentYear,
}: {
  visible: boolean
  routes: CrusadeRoute[]
  currentYear: number
}) {
  if (!visible) return null

  return (
    <>
      {routes.flatMap((route) => {
        const active = isRouteActive(route, currentYear)
        return route.branches.map((branch) => (
          <Polyline
            key={`${route.id}-${branch.id}`}
            positions={branch.path}
            pathOptions={{
              color: route.color,
              weight: active ? 3 : 2,
              opacity: active ? 0.9 : 0.38,
              dashArray: active ? '8 10' : '5 9',
              lineCap: 'round',
              className: active
                ? 'crusade-route-path'
                : 'crusade-route-completed',
            }}
          >
            <Tooltip sticky>
              {route.name} · {branch.name}
            </Tooltip>
          </Polyline>
        ))
      })}
    </>
  )
}

export default function MobileMap({
  currentYear,
  selectedId,
  routesVisible,
  sheetExpanded,
  locations,
  routes,
  territories,
  mapConfig,
  onSelectLocation,
  selectedTerritoryId,
  onSelectTerritory,
  onClearTerritory,
}: MobileMapProps) {
  const activeLocations = useMemo(
    () => getActiveLocations(locations, currentYear),
    [locations, currentYear],
  )

  const yearTerritories = useMemo(
    () => getTerritoriesForYear(territories, currentYear),
    [territories, currentYear],
  )

  const activeRoutes = useMemo(
    () => getRoutesForYear(routes, currentYear),
    [routes, currentYear],
  )

  const icons = useMemo(() => {
    const iconMap = new Map<string, L.DivIcon>()
    for (const loc of locations) {
      iconMap.set(loc.id, createPinIcon(loc.id === selectedId))
    }
    return iconMap
  }, [locations, selectedId])

  const ignoreNextMapClickRef = useRef(false)

  return (
    <MapContainer
      center={mapConfig.center as LatLng}
      zoom={mapConfig.zoom}
      maxZoom={8}
      minZoom={3}
      className="h-full w-full z-0"
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl
      tapTolerance={15}
      gestureHandling
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; OSM'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={19}
      />

      {yearTerritories.map((poly) => (
        <TerritoryShape
          key={`${currentYear}-${poly.id}`}
          territory={poly}
          color={mapConfig.sideColors[poly.side]}
          selected={selectedTerritoryId === poly.id}
          onSelect={onSelectTerritory}
          ignoreNextMapClickRef={ignoreNextMapClickRef}
        />
      ))}

      <AnimatedRoutes
        visible={routesVisible}
        routes={activeRoutes}
        currentYear={currentYear}
      />

      {activeLocations.map((loc) => (
        <Marker
          key={loc.id}
          position={loc.coords}
          icon={icons.get(loc.id) ?? createPinIcon(loc.id === selectedId)}
          eventHandlers={{
            click: () => onSelectLocation(loc),
          }}
        />
      ))}

      <FlyToSelected selectedId={selectedId} locations={locations} />
      <MapInteractionGuard sheetExpanded={sheetExpanded} />
      <MapClickDeselect
        onClearTerritory={onClearTerritory}
        ignoreNextMapClickRef={ignoreNextMapClickRef}
      />
    </MapContainer>
  )
}
