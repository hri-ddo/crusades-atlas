import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { BookOpen, Info, LockKeyhole, Map, Route, X } from './icons'
import type { CrusadeLocation, TerritoryPolygon } from './types/crusades'
import BottomSheet from './components/BottomSheet'
import TerritoryHistorySheet from './components/TerritoryHistorySheet'
import TimelineDeck from './components/TimelineDeck'
import { useJourney } from './hooks/useJourney'

const MobileMap = lazy(() => import('./components/MobileMap'))

export default function App() {
  const { data, loading, error } = useJourney()
  const [currentYear, setCurrentYear] = useState(1095)
  const [isPlaying, setIsPlaying] = useState(false)
  const [routesVisible, setRoutesVisible] = useState(true)
  const [selected, setSelected] = useState<CrusadeLocation | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [sheetExpanded, setSheetExpanded] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [selectedTerritory, setSelectedTerritory] =
    useState<TerritoryPolygon | null>(null)

  useEffect(() => {
    if (data) setCurrentYear(data.map.yearMin)
  }, [data])

  const openLocation = useCallback((loc: CrusadeLocation) => {
    setSelectedTerritory(null)
    setSelected(loc)
    setSheetOpen(true)
    setSheetExpanded(true)
  }, [])

  const closeSheet = useCallback(() => {
    setSheetOpen(false)
    setSheetExpanded(false)
  }, [])

  const onYearChange = useCallback((year: number) => {
    setCurrentYear(year)
    setSelectedTerritory(null)
  }, [])

  const selectTerritory = useCallback((territory: TerritoryPolygon) => {
    setSelectedTerritory(territory)
    setSheetOpen(false)
    setSheetExpanded(false)
  }, [])

  useEffect(() => {
    if (!selectedTerritory) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedTerritory(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedTerritory])

  const currentChapter = useMemo(() => {
    if (!data) return null
    return (
      [...data.locations]
        .reverse()
        .find((location) => location.appearsYear <= currentYear) ?? null
    )
  }, [currentYear, data])

  if (loading) {
    return (
      <div className="flex h-[100dvh] w-full items-center justify-center bg-[#0b1220] text-slate-400">
        Loading the Crusades journey…
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex h-[100dvh] w-full flex-col items-center justify-center gap-3 bg-[#0b1220] px-6 text-center">
        <p className="text-lg font-semibold text-slate-100">API unavailable</p>
        <p className="max-w-sm text-sm text-slate-400">
          Start FastAPI on port 8000, then reload. From `backend/`:
          `uvicorn app.main:app --reload --port 8000`
        </p>
      </div>
    )
  }

  return (
    <div className="atlas-app relative h-[100dvh] w-full overflow-hidden bg-[#10120f]">
      <header
        className="atlas-header absolute inset-x-0 top-0 z-30"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="flex h-[50px] items-center justify-between gap-2 px-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="atlas-seal flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
              <Map className="h-4 w-4" />
            </span>
            <div className="min-w-0">
            <h1 className="atlas-title truncate text-base font-bold tracking-tight">
              The Crusades
            </h1>
            <p className="truncate text-[10px] text-[#b9aa87]">
              A historical atlas · {data.map.yearMin}–{data.map.yearMax}
            </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="atlas-year inline-flex min-h-9 items-center rounded-full px-3 text-xs font-semibold tabular-nums">
              {currentYear}
            </span>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="atlas-icon-button flex min-h-11 min-w-11 items-center justify-center rounded-full"
              aria-label="How to use"
            >
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#0b1220] text-slate-400">
              Loading map…
            </div>
          }
        >
          <MobileMap
            currentYear={currentYear}
            selectedId={selected?.id ?? null}
            routesVisible={routesVisible}
            sheetExpanded={sheetExpanded && sheetOpen}
            locations={data.locations}
            routes={data.routes}
            territories={data.territories}
            mapConfig={data.map}
            onSelectLocation={openLocation}
            selectedTerritoryId={selectedTerritory?.id ?? null}
            onSelectTerritory={selectTerritory}
            onClearTerritory={() => setSelectedTerritory(null)}
          />
        </Suspense>
      </div>

      <button
        type="button"
        onClick={() => setRoutesVisible((value) => !value)}
        className={`atlas-route-toggle absolute right-3 top-[62px] z-20 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold shadow-lg ${
          routesVisible ? 'is-active' : ''
        }`}
        aria-pressed={routesVisible}
      >
        <Route className="h-4 w-4" />
        {routesVisible ? 'Routes shown' : 'Show routes'}
      </button>

      <TerritoryHistorySheet
        territory={selectedTerritory}
        sideColor={
          selectedTerritory
            ? data.map.sideColors[selectedTerritory.side]
            : '#9a7636'
        }
        onClose={() => setSelectedTerritory(null)}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 px-3"
        style={{
          paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))',
        }}
      >
        <div className="pointer-events-auto flex items-end justify-between gap-3 px-1">
          <div>
            <p className="atlas-chapter-heading text-[10px] font-bold uppercase tracking-[0.16em]">
              Journey chapters
            </p>
            <p className="atlas-chapter-hint text-[10px]">
              Choose a place to open its history
            </p>
          </div>
          <BookOpen className="atlas-chapter-icon h-5 w-5" />
        </div>

        <div className="pointer-events-auto chip-scroll flex gap-2 overflow-x-auto scroll-smooth pb-0.5" role="list" aria-label="Historical chapters">
          {data.locations.map((loc) => {
            const active = selected?.id === loc.id && sheetOpen
            const visible = loc.appearsYear <= currentYear
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  if (visible) openLocation(loc)
                  else onYearChange(loc.appearsYear)
                }}
                className={`atlas-chapter-chip shrink-0 whitespace-nowrap rounded-xl px-3 min-h-11 text-left shadow-md transition-colors ${
                  active
                    ? 'is-selected'
                    : visible
                      ? 'is-available'
                      : 'is-future'
                }`}
                aria-label={
                  visible
                    ? `Open ${loc.name} history, ${loc.yearsLabel}`
                    : `Advance timeline to ${loc.appearsYear} for ${loc.name}`
                }
              >
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider opacity-75">
                  {!visible && <LockKeyhole className="h-3 w-3" />}
                  {loc.yearsLabel}
                </span>
                <span className="block text-xs font-semibold">{loc.name}</span>
              </button>
            )
          })}
        </div>

        {currentChapter && (
          <div className="atlas-chapter-preview pointer-events-auto rounded-xl px-3 py-2">
            <p className="atlas-chapter-preview-title text-[10px] font-bold uppercase tracking-wider">
              At this point · {currentChapter.name}
            </p>
            <p className="atlas-chapter-preview-body line-clamp-2 text-xs leading-snug">
              {currentChapter.overview}
            </p>
          </div>
        )}

        <div className="pointer-events-auto">
          <TimelineDeck
            currentYear={currentYear}
            yearMin={data.map.yearMin}
            yearMax={data.map.yearMax}
            isPlaying={isPlaying}
            sideColors={data.map.sideColors}
            routes={data.routes}
            routesVisible={routesVisible}
            onYearChange={onYearChange}
            onPlayingChange={setIsPlaying}
          />
        </div>
      </div>

      <BottomSheet
        location={selected}
        open={sheetOpen}
        expanded={sheetExpanded}
        onExpandedChange={setSheetExpanded}
        onClose={closeSheet}
      />

      {helpOpen && (
        <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/65 p-4 sm:items-center">
          <div className="atlas-help w-full max-w-md rounded-2xl p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="atlas-title text-xl font-semibold">How to read the atlas</h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-black/5"
                aria-label="Close help"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ol className="space-y-3 text-sm leading-snug">
              <li>
                <span className="atlas-help-accent">1. Territories — </span>
                Tap any colored region to identify its ruler and historical setting.
              </li>
              <li>
                <span className="atlas-help-accent">2. Map — </span>
                Use two fingers to pan or pinch-zoom. One finger scrolls the page
                without getting trapped.
              </li>
              <li>
                <span className="atlas-help-accent">3. Chapters — </span>
                Swipe the place cards. A lock means tap once to advance to that
                year; tap again to open the full lesson.
              </li>
              <li>
                <span className="atlas-help-accent">4. Timeline — </span>
                Drag the slider or hit Play to watch markers and territories
                change from {data.map.yearMin} to {data.map.yearMax}.
              </li>
              <li>
                <span className="atlas-help-accent">5. Routes — </span>
                Dotted lines show major armies and fleets of the 1st through 9th
                Crusades. Completed routes remain visible; the current campaign
                is brighter and animated.
              </li>
              <li>
                <span className="atlas-help-accent">6. Learn — </span>
                Open a location sheet, switch to Quiz, and tap an answer for
                instant feedback.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="atlas-primary-btn mt-5 flex min-h-11 w-full items-center justify-center rounded-xl font-semibold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
