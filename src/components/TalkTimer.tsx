import { useEffect, useState } from 'react'
import { Clock, Pause, Play, RotateCcw } from 'lucide-react'
import { playTimerSound } from '../utils/sound'

interface TalkTimerProps {
  cardId: string
  isDark: boolean
  soundEnabled: boolean
}

const TOTAL_SECONDS = 120

export function TalkTimer({ cardId, isDark, soundEnabled }: TalkTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS)
  const [isRunning, setIsRunning] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    setSecondsLeft(TOTAL_SECONDS)
    setIsRunning(false)
    setHasStarted(false)
  }, [cardId])

  useEffect(() => {
    if (!isRunning) return

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          playTimerSound(soundEnabled, 'done')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isRunning, soundEnabled])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const formatted = `${minutes}:${seconds.toString().padStart(2, '0')}`
  const progress = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100
  const isFinished = secondsLeft === 0

  const handleToggle = () => {
    if (isFinished) {
      setSecondsLeft(TOTAL_SECONDS)
      setIsRunning(true)
      setHasStarted(true)
      playTimerSound(soundEnabled, 'start')
      return
    }
    const nextRunning = !isRunning
    setHasStarted(true)
    setIsRunning(nextRunning)
    playTimerSound(soundEnabled, nextRunning ? 'start' : 'pause')
  }

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation()
    setSecondsLeft(TOTAL_SECONDS)
    setIsRunning(false)
    setHasStarted(false)
    playTimerSound(soundEnabled, 'pause')
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggle}
        title="2-Minute Debate Timer"
        className={`relative overflow-hidden inline-flex items-center gap-1.5 px-3 py-2 font-pixel-title text-[8.5px] cursor-pointer ${
          isDark
            ? 'pixel-btn-dark border-[#F5A623] bg-[#191E3C] text-[#FFF4D6]'
            : isRunning
              ? 'pixel-btn border-[#2B1B12] bg-[#FBD000] text-[#2B1B12]'
              : 'pixel-btn border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12]'
        }`}
      >
        {hasStarted && (
          <span
            className="absolute bottom-0 left-0 h-[3px] bg-[#C84C0C] transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        )}

        {!hasStarted ? (
          <Clock className="h-3.5 w-3.5 shrink-0" />
        ) : isRunning ? (
          <Pause className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <Play className="h-3.5 w-3.5 shrink-0" />
        )}

        <span className="tabular-nums">
          {!hasStarted ? '2:00' : isFinished ? 'TIME UP!' : formatted}
        </span>
      </button>

      {hasStarted && (
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset 2-minute timer"
          className={`inline-flex h-8 w-8 items-center justify-center cursor-pointer ${
            isDark
              ? 'pixel-btn-dark border-[#F5A623] bg-[#191E3C] text-[#FFF4D6]'
              : 'pixel-btn border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12]'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}
