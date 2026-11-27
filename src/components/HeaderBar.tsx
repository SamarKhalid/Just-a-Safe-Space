import { ArrowLeft, Volume2, VolumeX } from 'lucide-react'
import { MoodMode, ScreenType } from '../data/gameData'
import { PixelCardLogo } from './PixelIcons'

interface HeaderBarProps {
  screen: ScreenType
  mood: MoodMode
  soundEnabled: boolean
  onToggleSound: () => void
  onOpenPitch: () => void
  onBackToDeck: () => void
}

export function HeaderBar({
  screen,
  mood,
  soundEnabled,
  onToggleSound,
  onOpenPitch,
  onBackToDeck,
}: HeaderBarProps) {
  const isDark = mood === 'deep' || mood === 'pitch'

  return (
    <header className="relative z-20 flex items-center justify-between px-3.5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-1.5 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center border-2 transition-colors duration-500 ${
            isDark
              ? 'border-[#F5A623] bg-[#191E3C] shadow-[2px_2px_0_#050712]'
              : 'border-[#2B1B12] bg-[#FFF9E8] shadow-[2px_2px_0_#2B1B12]'
          }`}
        >
          <PixelCardLogo className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <p
            className={`truncate font-pixel-title text-[9px] sm:text-[10px] leading-tight tracking-tight transition-colors duration-500 ${
              isDark ? 'text-[#FFF4D6]' : 'text-[#2B1B12]'
            }`}
          >
            SAFE SPACE
          </p>
          <p
            className={`truncate font-pixel-body text-[10px] font-bold uppercase tracking-wider transition-colors duration-500 ${
              isDark ? 'text-[#F5A623]' : 'text-[#A63806]'
            }`}
          >
            2OL A MEME EDITION
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {/* 8-Bit SFX Mute Toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute 8-bit sound effects' : 'Enable 8-bit sound effects'}
          title={soundEnabled ? 'SFX ON' : 'SFX MUTED'}
          className={`inline-flex h-8 items-center gap-1 px-2 font-pixel-title text-[8px] cursor-pointer ${
            isDark
              ? 'pixel-btn-dark border-[#F5A623] bg-[#191E3C] text-[#FBD000]'
              : 'pixel-btn border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12]'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 shrink-0 opacity-65" />
          )}
          <span className="hidden sm:inline">{soundEnabled ? 'SFX' : 'OFF'}</span>
        </button>

        {screen !== 'pitch' ? (
          <button
            type="button"
            onClick={onOpenPitch}
            className={`inline-flex h-8 items-center gap-1 px-2.5 font-pixel-title text-[8px] uppercase cursor-pointer ${
              isDark
                ? 'pixel-btn-dark border-[#F5A623] bg-[#252A4D] text-[#FFF4D6]'
                : 'pixel-btn border-[#2B1B12] bg-[#FBD000] text-[#2B1B12]'
            }`}
          >
            <span>WHY?</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToDeck}
            className="pixel-btn-dark inline-flex h-8 items-center gap-1 border-[#F5A623] bg-[#191E3C] px-2.5 font-pixel-title text-[8px] text-[#FFF4D6] uppercase cursor-pointer"
          >
            <ArrowLeft className="h-3 w-3 shrink-0" />
            <span>BACK</span>
          </button>
        )}
      </div>
    </header>
  )
}
