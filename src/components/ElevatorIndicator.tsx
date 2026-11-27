import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { ELEVATOR_PHASES, MoodMode, PhaseId } from '../data/gameData'
import { PixelCoinIcon } from './PixelIcons'

interface ElevatorIndicatorProps {
  currentPhaseId: PhaseId
  mood: MoodMode
  elevatorDirection: number
  isDoorsClosed: boolean
  onSelectPhase: (phaseId: PhaseId) => void
}

export function ElevatorIndicator({
  currentPhaseId,
  mood,
  elevatorDirection,
  isDoorsClosed,
  onSelectPhase,
}: ElevatorIndicatorProps) {
  const isDark = mood === 'deep' || mood === 'pitch'
  const currentPhase =
    ELEVATOR_PHASES.find((p) => p.id === currentPhaseId) ?? ELEVATOR_PHASES[0]

  return (
    <div className="relative z-20 px-3.5 pb-1.5 shrink-0">
      {/* NES / Mario HUD Elevator Floor Panel */}
      <div
        className={`border-[3px] p-1.5 transition-colors duration-500 ${
          isDark
            ? 'border-[#F5A623] bg-[#0B0E20] shadow-[4px_4px_0_#050712]'
            : 'border-[#2B1B12] bg-[#EAD6B6] shadow-[4px_4px_0_#2B1B12]'
        }`}
      >
        {/* Digital Retro Floor LED Bar */}
        <div
          className={`flex items-center justify-between gap-2 border-2 px-2 py-1 mb-1.5 ${
            isDark
              ? 'border-[#333B6B] bg-[#060814]'
              : 'border-[#2B1B12] bg-[#1B120D]'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <motion.span
              animate={{
                y: isDoorsClosed ? (elevatorDirection >= 0 ? [0, 2, 0] : [0, -2, 0]) : 0,
              }}
              transition={{ repeat: isDoorsClosed ? Infinity : 0, duration: 0.35 }}
              className="flex h-4 w-4 shrink-0 items-center justify-center bg-[#FBD000] text-[#1B120D]"
            >
              {elevatorDirection >= 0 ? (
                <ChevronDown className="h-3.5 w-3.5 stroke-[3]" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5 stroke-[3]" />
              )}
            </motion.span>

            <span className="font-pixel-title text-[8.5px] text-[#FBD000] shrink-0">
              {currentPhase.floor}
            </span>
            <span className="truncate font-pixel-body text-[11px] font-bold text-[#FFF4D6]">
              {currentPhase.fullTitle}
            </span>
          </div>

          <span className="shrink-0 inline-flex items-center gap-1 font-pixel-title text-[7.5px] text-[#F5A623] uppercase">
            <PixelCoinIcon className="h-3 w-3" />
            <span>{currentPhase.depthTag}</span>
          </span>
        </div>

        {/* 4 Retro Floor Buttons */}
        <div
          className="grid grid-cols-4 gap-1.5"
          role="tablist"
          aria-label="Elevator floors — game phases"
        >
          {ELEVATOR_PHASES.map((phase) => {
            const isActive = phase.id === currentPhaseId
            const isVisited = phase.index < currentPhase.index

            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectPhase(phase.id)}
                className={`relative flex flex-col items-center justify-center border-2 py-1 px-0.5 text-center transition-all duration-100 active:translate-y-0.5 cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'border-[#FFF4D6] bg-[#F5A623] text-[#0F1226] shadow-[2px_2px_0_#000]'
                      : 'border-[#2B1B12] bg-[#C84C0C] text-[#FFF9E8] shadow-[2px_2px_0_#2B1B12]'
                    : isDark
                      ? isVisited
                        ? 'border-[#414B82] bg-[#181D3B] text-[#E6E9F8] hover:border-[#F5A623]'
                        : 'border-[#2C3359] bg-[#12162E] text-[#8E98BD] hover:text-white'
                      : isVisited
                        ? 'border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12] hover:bg-[#FFF0CC]'
                        : 'border-[#7E5A40] bg-[#DFC5A0] text-[#5B4131] hover:bg-[#FFF9E8]'
                }`}
              >
                <span className="font-pixel-title text-[8px] leading-tight">
                  {phase.floor}
                </span>
                <span className="mt-0.5 truncate max-w-full font-pixel-body text-[9px] font-bold leading-none">
                  {phase.shortTitle}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
