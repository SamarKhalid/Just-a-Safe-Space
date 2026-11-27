// Retro 8-bit / 16-bit chiptune Web Audio API synthesizer (zero external MP3 files)

let audioCtx: AudioContext | null = null
let masterBus: GainNode | null = null

function getAudio(): { ctx: AudioContext; out: AudioNode } | null {
  if (typeof window === 'undefined') return null
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null

  if (!audioCtx) {
    audioCtx = new Ctx()
    const compressor = audioCtx.createDynamicsCompressor()
    compressor.threshold.setValueAtTime(-16, audioCtx.currentTime)
    compressor.knee.setValueAtTime(14, audioCtx.currentTime)
    compressor.ratio.setValueAtTime(6, audioCtx.currentTime)
    compressor.attack.setValueAtTime(0.002, audioCtx.currentTime)
    compressor.release.setValueAtTime(0.15, audioCtx.currentTime)

    masterBus = audioCtx.createGain()
    masterBus.gain.setValueAtTime(0.85, audioCtx.currentTime)

    masterBus.connect(compressor)
    compressor.connect(audioCtx.destination)
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }

  return masterBus ? { ctx: audioCtx, out: masterBus } : null
}

function playChipNote(
  freq: number,
  duration: number,
  options: {
    type?: OscillatorType
    gain?: number
    delay?: number
    slideToFreq?: number
  } = {}
) {
  const audio = getAudio()
  if (!audio) return
  const { ctx, out } = audio

  const now = ctx.currentTime + (options.delay ?? 0)
  const osc = ctx.createOscillator()
  const gainNode = ctx.createGain()

  // Authentic NES square / triangle / saw chiptune waveforms
  osc.type = options.type ?? 'square'
  osc.frequency.setValueAtTime(freq, now)
  if (options.slideToFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, options.slideToFreq), now + duration)
  }

  const peak = options.gain ?? 0.16
  gainNode.gain.setValueAtTime(0.0001, now)
  gainNode.gain.linearRampToValueAtTime(peak, now + 0.008)
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gainNode)
  gainNode.connect(out)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

function playChipNoise(duration: number, delay = 0, gain = 0.18, filterFreq = 1600) {
  const audio = getAudio()
  if (!audio) return
  const { ctx, out } = audio

  const now = ctx.currentTime + delay
  // Stepped 8-bit lo-fi noise buffer
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration))
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let held = 0
  for (let i = 0; i < sampleCount; i++) {
    if (i % 6 === 0) held = Math.random() * 2 - 1
    data[i] = held * (1 - i / sampleCount)
  }

  const noise = ctx.createBufferSource()
  noise.buffer = buffer

  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(filterFreq, now)
  filter.Q.setValueAtTime(0.9, now)

  const gainNode = ctx.createGain()
  gainNode.gain.setValueAtTime(gain, now)
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration)

  noise.connect(filter)
  filter.connect(gainNode)
  gainNode.connect(out)
  noise.start(now)
}

// Crisp NES menu bloop when pressing any retro button
export function playTapSound(enabled: boolean, isDeep = false) {
  if (!enabled) return
  playChipNote(isDeep ? 440 : 587.33, 0.06, {
    type: 'square',
    gain: 0.14,
    slideToFreq: isDeep ? 659.25 : 880,
  })
}

// Classic Mario-inspired funny reaction SFX on Screen 1 choices
export function playChoiceSound(enabled: boolean, choiceId: 'cat' | 'random') {
  if (!enabled) return
  if (choiceId === 'cat') {
    // 1-UP style happy cat meow arpeggio!
    playChipNote(659.25, 0.075, { type: 'square', gain: 0.15, delay: 0 })
    playChipNote(783.99, 0.075, { type: 'square', gain: 0.15, delay: 0.065 })
    playChipNote(1318.5, 0.09, { type: 'square', gain: 0.16, delay: 0.13 })
    playChipNote(1046.5, 0.12, { type: 'square', gain: 0.15, delay: 0.21 })
  } else {
    // Classic Mario Spring/Jump boing square glide!
    playChipNote(261.63, 0.12, { type: 'square', gain: 0.16, slideToFreq: 698.46 })
    playChipNote(392.0, 0.14, { type: 'square', gain: 0.15, delay: 0.11, slideToFreq: 987.77 })
  }
}

// Card flip = crisp 8-bit swoosh + classic Mario Coin Pickup (B5 -> E6)!
export function playCardFlipSound(enabled: boolean, isDeep = false) {
  if (!enabled) return
  playChipNoise(0.11, 0, 0.2, isDeep ? 1100 : 1700)
  if (isDeep) {
    // Starlight coin shimmer (slightly softer low octave)
    playChipNote(783.99, 0.07, { type: 'square', gain: 0.13, delay: 0.03 })
    playChipNote(1046.5, 0.22, { type: 'square', gain: 0.14, delay: 0.09 })
  } else {
    // Classic Mario Coin: B5 -> E6!
    playChipNote(987.77, 0.075, { type: 'square', gain: 0.15, delay: 0.02 })
    playChipNote(1318.51, 0.26, { type: 'square', gain: 0.16, delay: 0.09 })
  }
}

// Tug-of-War vote = upbeat 8-bit coin ding!
export function playPollVoteSound(enabled: boolean) {
  if (!enabled) return
  playChipNote(987.77, 0.07, { type: 'square', gain: 0.16, delay: 0 })
  playChipNote(1318.51, 0.24, { type: 'square', gain: 0.17, delay: 0.065 })
}

// Safe Pass = soothing 8-bit Power-Up / Heart heal chime!
export function playSafePassSound(enabled: boolean) {
  if (!enabled) return
  playChipNote(523.25, 0.09, { type: 'triangle', gain: 0.22, delay: 0 })
  playChipNote(659.25, 0.09, { type: 'triangle', gain: 0.22, delay: 0.07 })
  playChipNote(783.99, 0.11, { type: 'triangle', gain: 0.22, delay: 0.14 })
  playChipNote(1046.5, 0.28, { type: 'square', gain: 0.13, delay: 0.21 })
}

// Elevator Ride = 8-bit warp pipe / blast doors + descending synth steps + classic ding-dong!
export function playElevatorSound(
  enabled: boolean,
  direction: 'down' | 'up',
  targetPhaseIndex: number
) {
  if (!enabled) return

  // 1. Arcade button click
  playChipNote(880, 0.05, { type: 'square', gain: 0.15, slideToFreq: 660 })

  // 2. Blast door close noise + lock thud
  playChipNoise(0.38, 0.04, 0.18, 700)
  playChipNote(130.81, 0.09, { type: 'triangle', gain: 0.25, delay: 0.41, slideToFreq: 65 })

  // 3. 8-bit descending / ascending shaft steps
  const steps = direction === 'down' ? [330, 277.18, 220] : [220, 277.18, 330]
  steps.forEach((f, idx) => {
    playChipNote(f, 0.075, { type: 'square', gain: 0.11, delay: 0.18 + idx * 0.09 })
  })

  // 4. Arrival 8-bit two-tone bell chime right as doors open
  const pairs: Array<[number, number]> = [
    [783.99, 1046.5],
    [659.25, 523.25],
    [587.33, 440.0],
    [523.25, 392.0],
  ]
  const [n1, n2] = pairs[targetPhaseIndex] ?? [659.25, 523.25]
  const first = direction === 'down' ? n1 : n2
  const second = direction === 'down' ? n2 : n1

  playChipNote(first, 0.14, { type: 'square', gain: 0.15, delay: 0.56 })
  playChipNote(second, 0.34, { type: 'square', gain: 0.16, delay: 0.7 })

  // 5. Door open air hiss
  playChipNoise(0.24, 0.62, 0.14, 1100)
}

export function playTimerSound(enabled: boolean, kind: 'start' | 'pause' | 'done') {
  if (!enabled) return
  if (kind === 'start') {
    playChipNote(659.25, 0.08, { type: 'square', gain: 0.14, delay: 0 })
    playChipNote(880, 0.14, { type: 'square', gain: 0.14, delay: 0.07 })
  } else if (kind === 'pause') {
    playChipNote(440, 0.1, { type: 'square', gain: 0.13, slideToFreq: 293.66 })
  } else {
    // Classic 3-note 8-bit timer ring!
    playChipNote(523.25, 0.1, { type: 'square', gain: 0.15, delay: 0 })
    playChipNote(659.25, 0.1, { type: 'square', gain: 0.15, delay: 0.1 })
    playChipNote(1046.5, 0.32, { type: 'square', gain: 0.16, delay: 0.2 })
  }
}

export function playPitchRevealSound(enabled: boolean) {
  if (!enabled) return
  // Door close -> lock -> retro 8-bit Stage Clear mini fanfare!
  playChipNoise(0.38, 0.04, 0.18, 700)
  playChipNote(130.81, 0.09, { type: 'triangle', gain: 0.24, delay: 0.41, slideToFreq: 65 })
  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((freq, idx) => {
    playChipNote(freq, idx === notes.length - 1 ? 0.42 : 0.11, {
      type: 'square',
      gain: 0.15,
      delay: 0.56 + idx * 0.11,
    })
  })
}
