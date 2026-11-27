import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, ExternalLink, Mail, RotateCcw } from 'lucide-react'
import { PITCH_CONFIG } from '../data/gameData'
import { copyToClipboard } from '../utils/share'
import { playTapSound } from '../utils/sound'
import { PixelCharacterSprite, PixelCoinIcon } from './PixelIcons'

interface PitchScreenProps {
  playedCount: number
  elevatorDirection: number
  soundEnabled: boolean
  onReplay: () => void
}

export function PitchScreen({
  playedCount,
  elevatorDirection,
  soundEnabled,
  onReplay,
}: PitchScreenProps) {
  const [replyTriggered, setReplyTriggered] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)

  const playedSentence =
    playedCount === 0
      ? 'You sampled card 01!'
      : `You played ${playedCount} ${playedCount === 1 ? 'card' : 'cards'}!`

  const fullDialogue = `${playedSentence} I’m Samar Khaled (@just.a.safe.space1). Imagine this 100-card physical box paired with Warm-Up debates & After Midnight talk mode—built for ${PITCH_CONFIG.brandName}.`

  const [typedLength, setTypedLength] = useState(0)
  const isTypingDone = typedLength >= fullDialogue.length

  useEffect(() => {
    setTypedLength(0)
    const interval = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= fullDialogue.length) {
          window.clearInterval(interval)
          return prev
        }
        return prev + 2
      })
    }, 26)

    return () => window.clearInterval(interval)
  }, [fullDialogue])

  const handleReplyClick = async () => {
    playTapSound(soundEnabled, true)
    await copyToClipboard(PITCH_CONFIG.contactEmail)
    setReplyTriggered(true)

    const mailtoHref = `mailto:${encodeURIComponent(
      PITCH_CONFIG.contactEmail
    )}?subject=${encodeURIComponent(PITCH_CONFIG.emailSubject)}&body=${encodeURIComponent(
      PITCH_CONFIG.emailBody
    )}`

    window.location.href = mailtoHref
  }

  const handleCopyEmail = async () => {
    playTapSound(soundEnabled, true)
    const ok = await copyToClipboard(PITCH_CONFIG.contactEmail)
    if (ok) {
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    }
  }

  return (
    <motion.section
      key="pitch-screen"
      custom={elevatorDirection}
      initial={{ opacity: 0, y: elevatorDirection >= 0 ? 44 : -44, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: elevatorDirection >= 0 ? -44 : 44, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col justify-between px-3.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-0.5 min-h-0"
    >
      {/* Retro RPG Victory Card + Pixel Avatar Dialogue */}
      <div className="flex flex-1 flex-col items-center justify-center min-h-0 py-1 perspective-stage">
        <motion.div
          initial={{ rotateY: 180, scale: 0.94 }}
          animate={{ rotateY: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[356px] preserve-3d"
        >
          {/* Front Collector Face */}
          <div className="backface-hidden relative w-full overflow-hidden border-[3px] border-[#F5A623] bg-[#151934] p-4 sm:p-5 text-[#FFF4D6] shadow-[5px_5px_0_#050712]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 pixel-scanlines" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border-2 border-dashed border-[#F5A623]/35" />

            {/* Top Collector Ribbon */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 border-2 border-[#0F1226] bg-[#FBD000] px-2 py-0.5 font-pixel-title text-[7.5px] text-[#0F1226] uppercase">
                <PixelCoinIcon className="h-3 w-3 shrink-0" />
                <span>STAGE CLEAR</span>
              </span>
              <span className="font-pixel-title text-[7.5px] text-[#F5A623] uppercase">
                BOX + APP
              </span>
            </div>

            {/* Header */}
            <h1 className="relative z-10 mt-2.5 font-pixel-title text-[10.5px] sm:text-[11.5px] leading-[1.45] text-[#FBD000]">
              {PITCH_CONFIG.header}
            </h1>

            {/* Retro RPG Character Sprite + Typewriter Dialogue Box */}
            <div
              onClick={() => setTypedLength(fullDialogue.length)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setTypedLength(fullDialogue.length)
                }
              }}
              title="Tap to show full text"
              className="relative z-10 mt-2.5 border-[3px] border-[#FFF8E7] bg-[#090C1C] p-2.5 shadow-[3px_3px_0_#04060F] cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                <div className="shrink-0 border-2 border-[#F5A623] bg-[#191E3C] p-1">
                  <PixelCharacterSprite className="h-12 w-12 sm:h-14 sm:w-14" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-pixel-title text-[7.5px] text-[#F5A623] mb-1">
                    SAMAR KHALED:
                  </p>
                  <p className="font-pixel-body text-[11.5px] sm:text-[12.5px] leading-[1.35] text-[#FFF4D6] min-h-[66px]">
                    {fullDialogue.slice(0, typedLength)}
                    {!isTypingDone && (
                      <span className="inline-block w-2 h-3 ml-0.5 bg-[#FBD000] animate-pulse align-middle" />
                    )}
                  </p>
                </div>
              </div>

              {isTypingDone && (
                <span className="absolute bottom-1.5 right-2 font-pixel-title text-[8px] text-[#FBD000] animate-bounce">
                  ▼
                </span>
              )}
            </div>

            {/* Creator Contact Strip (TikTok + Email Copy) */}
            <div className="relative z-10 mt-2.5 border-2 border-[#3C467A] bg-[#0F1226] px-2.5 py-2 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-pixel-title text-[7.5px] text-[#F5A623]">TIKTOK:</span>
                <a
                  href={PITCH_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-pixel-body text-[11px] font-bold text-[#FFF4D6] underline hover:text-[#FBD000]"
                >
                  <span>{PITCH_CONFIG.tiktokHandle}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-pixel-body text-[10.5px] text-[#C2CAE8]">
                  {PITCH_CONFIG.contactEmail}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 font-pixel-title text-[7.5px] text-[#FBD000] hover:text-white cursor-pointer shrink-0"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3 w-3 text-[#69DB7C]" />
                      <span className="text-[#69DB7C]">OK!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Collector Edition Print Stamp */}
            <div className="relative z-10 mt-2.5 flex items-center justify-between pt-1.5 border-t-2 border-[#F5A623]/30">
              <span className="font-pixel-body text-[9px] font-bold text-[#F5A623] uppercase">
                {PITCH_CONFIG.editionStamp}
              </span>
              <span className="font-pixel-title text-[7px] text-[#98A3CC] uppercase">{PITCH_CONFIG.brandName}</span>
            </div>
          </div>

          {/* Card Back */}
          <div
            aria-hidden="true"
            style={{ transform: 'rotateY(180deg)' }}
            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center overflow-hidden border-[3px] border-[#F5A623] bg-[#0B0E20] p-6 text-[#FBD000]"
          >
            <div className="pointer-events-none absolute inset-0 pixel-scanlines" />
            <PixelCoinIcon className="h-12 w-12 mb-3" />
            <p className="font-pixel-title text-[10px] text-center leading-relaxed text-[#FFF4D6]">
              100-CARD BOX + APP
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gold CTA & Replay */}
      <div className="mx-auto w-full max-w-[356px] shrink-0 space-y-2 pt-1">
        <button
          type="button"
          onClick={handleReplyClick}
          className="pixel-btn-dark flex w-full items-center justify-center gap-2 border-[#FFF4D6] bg-[#FBD000] px-3 py-3 font-pixel-title text-[8.5px] sm:text-[9px] leading-tight text-[#0F1226] uppercase cursor-pointer"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" />
          <span>Let’s Build This Together — Reply to Samar</span>
        </button>

        {replyTriggered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between gap-2 border-2 border-[#69DB7C] bg-[#0B0E20] px-2.5 py-1.5 font-pixel-body text-[10.5px] text-[#B2F2BB]"
          >
            <span className="inline-flex items-center gap-1 truncate">
              <Check className="h-3 w-3 shrink-0" />
              <span className="truncate">Copied {PITCH_CONFIG.contactEmail}!</span>
            </span>
            <a
              href={PITCH_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FBD000] underline shrink-0"
            >
              TikTok ►
            </a>
          </motion.div>
        )}

        <div className="flex items-center justify-center gap-4 pt-0.5">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 font-pixel-body text-[11px] font-bold text-[#C2CAE8] hover:text-[#FBD000] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>PLAY AGAIN (1F)</span>
          </button>

          <a
            href={PITCH_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-pixel-body text-[11px] font-bold text-[#F5A623] hover:text-[#FBD000]"
          >
            <span>{PITCH_CONFIG.tiktokHandle}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.section>
  )
}
