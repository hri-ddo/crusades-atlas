import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, useDragControls } from 'framer-motion'
import {
  ScrollText,
  Swords,
  HelpCircle,
  X,
  ChevronUp,
} from '../icons'
import confetti from 'canvas-confetti'
import { submitQuizAnswer } from '../api/client'
import type { CrusadeLocation, QuizAnswerResponse } from '../types/crusades'

type TabId = 'story' | 'leaders' | 'quiz'

export interface BottomSheetProps {
  location: CrusadeLocation | null
  open: boolean
  expanded: boolean
  onExpandedChange: (expanded: boolean) => void
  onClose: () => void
}

const TABS: { id: TabId; label: string; Icon: typeof ScrollText }[] = [
  { id: 'story', label: 'Story', Icon: ScrollText },
  { id: 'leaders', label: 'Leaders', Icon: Swords },
  { id: 'quiz', label: 'Quiz', Icon: HelpCircle },
]

function getSnapY(expanded: boolean, vh: number) {
  return expanded ? vh * 0.15 : vh * 0.8
}

export default function BottomSheet({
  location,
  open,
  expanded,
  onExpandedChange,
  onClose,
}: BottomSheetProps) {
  const [tab, setTab] = useState<TabId>('story')
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [quizResult, setQuizResult] = useState<QuizAnswerResponse | null>(null)
  const [shake, setShake] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [vh, setVh] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 800,
  )
  const dragControls = useDragControls()

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setTab('story')
    setSelectedAnswer(null)
    setQuizResult(null)
    setShake(false)
  }, [location?.id])

  const y = useMemo(() => getSnapY(expanded, vh), [expanded, vh])

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
      const threshold = 60
      const goingDown = info.offset.y > threshold || info.velocity.y > 400
      const goingUp = info.offset.y < -threshold || info.velocity.y < -400

      if (goingDown) {
        if (expanded) onExpandedChange(false)
        else onClose()
      } else if (goingUp) {
        onExpandedChange(true)
      }
    },
    [expanded, onExpandedChange, onClose],
  )

  const answerQuiz = async (index: number) => {
    if (!location || selectedAnswer !== null || submitting) return
    setSubmitting(true)
    setSelectedAnswer(index)
    try {
      const result = await submitQuizAnswer(location.id, index)
      setQuizResult(result)

      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(result.correct ? [12, 40, 12] : 10)
      }

      if (result.correct) {
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches
        if (!reducedMotion) {
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.75 },
            colors: ['#8a6a32', '#c8a55a', '#3b82f6', '#f5ead1'],
          })
        }
      } else {
        setShake(true)
        window.setTimeout(() => setShake(false), 400)
      }
    } catch {
      setSelectedAnswer(null)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && location && (
        <motion.div
          key={location.id}
          className="atlas-sheet fixed inset-x-0 bottom-0 z-40 flex flex-col rounded-t-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.55)]"
          style={{ height: vh, touchAction: 'none' }}
          initial={{ y: vh }}
          animate={{ y }}
          exit={{ y: vh }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          drag="y"
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={{ top: vh * 0.15, bottom: vh * 0.8 }}
          dragElastic={0.08}
          onDragEnd={handleDragEnd}
        >
          <div
            className="flex flex-col items-center pt-2 pb-1 shrink-0 cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => dragControls.start(e)}
          >
            <div className="h-1.5 w-12 rounded-full bg-[#8d7954]/60" />
            <button
              type="button"
              className="mt-1 flex min-h-11 min-w-11 items-center justify-center text-[#756342]"
              onClick={() => onExpandedChange(!expanded)}
              aria-label={expanded ? 'Collapse sheet' : 'Expand sheet'}
            >
              <ChevronUp
                className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          <div className="flex items-start justify-between gap-3 px-4 pb-2 shrink-0">
            <div className="min-w-0">
              <p className="atlas-sheet-kicker text-xs font-bold uppercase tracking-wider">
                {location.yearsLabel}
              </p>
              <h2 className="atlas-sheet-title atlas-title truncate text-xl font-bold">
                {location.name}
              </h2>
              <p className="atlas-sheet-subtitle truncate text-sm">
                {location.shortLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#4c402d] hover:bg-black/10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex gap-1 px-3 pb-2 shrink-0">
            {TABS.map(({ id, label, Icon }) => {
              const active = tab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id)
                    if (!expanded) onExpandedChange(true)
                  }}
                  className={`atlas-tab flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-sm font-medium transition-colors ${
                    active ? 'is-active' : ''
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>

          <div
            className="flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
            style={{ touchAction: 'pan-y' }}
          >
            {tab === 'story' && (
              <div className="space-y-4 py-2 text-[#403521]">
                <section className="rounded-xl border border-[#9d814d]/25 bg-[#fffaf0]/60 p-4">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a6a32]">
                    The chapter in brief
                  </p>
                  <p className="text-[15px] font-medium leading-relaxed">
                    {location.overview}
                  </p>
                </section>

                <section>
                  <h3 className="atlas-title mb-2 text-base font-bold">Chronicle</h3>
                  <ol className="space-y-2 border-l border-[#9d814d]/35 pl-4">
                    {location.story.map((point, i) => (
                      <li
                        key={i}
                        className="relative rounded-lg bg-[#e8dcc0]/42 p-3 text-sm leading-relaxed"
                      >
                        <span className="absolute -left-[1.38rem] top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#7b612f] text-[10px] font-bold text-[#fff8e8]">
                          {i + 1}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="grid gap-2">
                  {[
                    ['Background', location.background],
                    ['Key event', location.keyEvent],
                    ['Immediate result', location.immediateResult],
                    ['Why it matters', location.significance],
                  ].map(([heading, text]) => (
                    <details
                      key={heading}
                      className="group rounded-xl border border-[#9d814d]/20 bg-[#fffaf0]/45 px-3 py-2"
                    >
                      <summary className="cursor-pointer list-none text-sm font-bold text-[#624d28]">
                        {heading}
                        <span className="float-right text-[#9a8051] group-open:rotate-45">+</span>
                      </summary>
                      <p className="pt-2 text-sm leading-relaxed text-[#51442f]">{text}</p>
                    </details>
                  ))}
                </section>

                <aside className="rounded-xl border-l-4 border-[#9a7636] bg-[#d9c79f]/55 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#765b2d]">
                    Remember this
                  </p>
                  <p className="mt-1 text-sm leading-relaxed">{location.memorableFact}</p>
                </aside>

                <p className="pb-2 text-center text-[10px] italic text-[#887654]">
                  Simplified educational summary; dates and control could vary by source.
                </p>
              </div>
            )}

            {tab === 'leaders' && (
              <div className="grid grid-cols-2 gap-3 py-2">
                {([location.leaders.christian, location.leaders.muslim] as const).map(
                  (leader) => (
                    <div
                      key={leader.side}
                      className={`rounded-xl border p-3 ${
                        leader.side === 'christian'
                          ? 'border-blue-700/30 bg-blue-100/45'
                          : 'border-amber-700/30 bg-amber-100/45'
                      }`}
                    >
                      <p
                        className={`mb-1 text-[10px] font-bold uppercase tracking-wide ${
                          leader.side === 'christian'
                            ? 'text-blue-800'
                            : 'text-amber-800'
                        }`}
                      >
                        {leader.side === 'christian' ? 'Christian' : 'Muslim'}
                      </p>
                      <p className="text-sm font-semibold text-[#332a1d] leading-tight">
                        {leader.name}
                      </p>
                      <p className="mt-1 text-xs text-[#746343] leading-snug">
                        {leader.title}
                      </p>
                    </div>
                  ),
                )}
              </div>
            )}

            {tab === 'quiz' && (
              <div className={`space-y-3 py-2 ${shake ? 'quiz-shake' : ''}`}>
                <p className="text-[15px] font-semibold leading-snug text-[#332a1d]">
                  {location.quiz.question}
                </p>
                <div className="space-y-2">
                  {location.quiz.options.map((option, index) => {
                    const answered = quizResult !== null
                    const isSelected = selectedAnswer === index
                    const isCorrect = quizResult?.correctIndex === index
                    let style =
                      'border-[#9d814d]/25 bg-[#fffaf0]/55 text-[#403521] active:scale-[0.98]'
                    if (answered && isCorrect) {
                      style =
                        'border-emerald-400/60 bg-emerald-500/25 text-emerald-100'
                    } else if (answered && isSelected && !isCorrect) {
                      style = 'border-rose-400/60 bg-rose-500/25 text-rose-100'
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={answered || submitting}
                        onClick={() => {
                          void answerQuiz(index)
                        }}
                        className={`flex min-h-11 w-full items-center rounded-xl border px-3 py-3 text-left text-sm font-medium transition-colors ${style}`}
                      >
                        <span className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/20 text-xs font-bold">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                      </button>
                    )
                  })}
                </div>
                {quizResult && (
                    <p className="rounded-xl bg-[#d9c79f]/45 p-3 text-sm text-[#4d402c] leading-snug">
                    {quizResult.explain}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
