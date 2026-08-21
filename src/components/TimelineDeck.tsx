import { useEffect, useRef } from 'react'
import { Play, Pause } from '../icons'
import type { CrusadeRoute, MapConfig } from '../types/crusades'
import MapLegendCompact from './MapLegendCompact'

export interface TimelineDeckProps {
  currentYear: number
  yearMin: number
  yearMax: number
  isPlaying: boolean
  sideColors: MapConfig['sideColors']
  routes: CrusadeRoute[]
  routesVisible: boolean
  onYearChange: (year: number) => void
  onPlayingChange: (playing: boolean) => void
}

export default function TimelineDeck({
  currentYear,
  yearMin,
  yearMax,
  isPlaying,
  sideColors,
  routes,
  routesVisible,
  onYearChange,
  onPlayingChange,
}: TimelineDeckProps) {
  const yearRef = useRef(currentYear)
  yearRef.current = currentYear

  useEffect(() => {
    if (!isPlaying) return

    const id = window.setInterval(() => {
      const next = yearRef.current >= yearMax ? yearMin : yearRef.current + 1
      onYearChange(next)
    }, 120)

    return () => window.clearInterval(id)
  }, [isPlaying, onYearChange, yearMin, yearMax])

  return (
    <div className="atlas-timeline rounded-2xl px-3 py-2 shadow-xl">
      <div className="atlas-timeline-header">
        <div className="atlas-timeline-primary">
          <p className="atlas-timeline-label">Move through time</p>
          <p className="atlas-timeline-year atlas-title tabular-nums">
            {currentYear}
          </p>
        </div>
        <MapLegendCompact
          sideColors={sideColors}
          routes={routes}
          routesVisible={routesVisible}
          currentYear={currentYear}
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPlayingChange(!isPlaying)}
          className="atlas-play flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full shadow-md active:scale-95"
          aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="h-5 w-5 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex min-h-11 flex-1 items-center">
          <input
            type="range"
            className="timeline-range"
            min={yearMin}
            max={yearMax}
            step={1}
            value={currentYear}
            onChange={(e) => {
              onPlayingChange(false)
              onYearChange(Number(e.target.value))
            }}
            aria-label="Crusades year"
          />
        </div>
      </div>

      <div className="mt-0.5 flex justify-between px-0.5 text-[10px] font-medium text-[#806c48]">
        <span>{yearMin} · Call</span>
        <span>Fall of Acre · {yearMax}</span>
      </div>
    </div>
  )
}
