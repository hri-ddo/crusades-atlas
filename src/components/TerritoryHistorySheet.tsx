import { X } from '../icons'
import type { TerritoryPolygon } from '../types/crusades'

export interface TerritoryHistorySheetProps {
  territory: TerritoryPolygon | null
  sideColor: string
  onClose: () => void
}

export default function TerritoryHistorySheet({
  territory,
  sideColor,
  onClose,
}: TerritoryHistorySheetProps) {
  if (!territory) return null

  return (
    <section
      className="atlas-territory-sheet absolute inset-x-0 top-[58px] z-40 mx-auto max-h-[min(58dvh,420px)] w-full max-w-lg overflow-hidden rounded-b-2xl shadow-2xl"
      aria-live="polite"
      role="dialog"
      aria-labelledby="territory-history-title"
    >
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: sideColor }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-3 border-b border-[#8f774b]/25 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#886f3d]">
            {territory.periodLabel}
          </p>
          <h2
            id="territory-history-title"
            className="atlas-title mt-0.5 text-xl font-bold text-[#2f271b]"
          >
            {territory.name}
          </h2>
          <p className="text-xs font-semibold text-[#665335]">
            {territory.controller}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#403521]"
          aria-label="Close territory history"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-h-[calc(min(58dvh,420px)-5.5rem)] overflow-y-auto overscroll-contain px-4 py-3 text-[#403521]">
        <p className="rounded-xl border border-[#9d814d]/25 bg-[#fffaf0]/60 p-3 text-sm font-medium leading-relaxed">
          {territory.summary}
        </p>

        <section className="mt-3">
          <h3 className="atlas-title mb-1.5 text-sm font-bold">Background</h3>
          <p className="text-sm leading-relaxed text-[#51442f]">
            {territory.background}
          </p>
        </section>

        <section className="mt-3">
          <h3 className="atlas-title mb-2 text-sm font-bold">Historical chronicle</h3>
          <ol className="space-y-2 border-l border-[#9d814d]/35 pl-4">
            {territory.history.map((point, index) => (
              <li
                key={index}
                className="relative rounded-lg bg-[#e8dcc0]/42 p-3 text-sm leading-relaxed"
              >
                <span className="absolute -left-[1.38rem] top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#7b612f] text-[10px] font-bold text-[#fff8e8]">
                  {index + 1}
                </span>
                {point}
              </li>
            ))}
          </ol>
        </section>

        <aside className="mt-3 rounded-xl border-l-4 border-[#9a7636] bg-[#d9c79f]/55 p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#765b2d]">
            Why it matters
          </p>
          <p className="mt-1 text-sm leading-relaxed">{territory.significance}</p>
        </aside>

        <p className="mt-3 pb-1 text-center text-[10px] italic text-[#887654]">
          Simplified educational summary; borders changed frequently.
        </p>
      </div>
    </section>
  )
}
