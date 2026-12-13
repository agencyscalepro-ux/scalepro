import { readSession, saveSession } from './session'

export type NoticeKind = 'order' | 'lead'
type Sound = NoticeKind | 'receipt'

let context: AudioContext | undefined
let sample: Promise<AudioBuffer> | undefined
let source: AudioScheduledSourceNode | undefined
let enabled = false
let request = 0
let current: Sound | undefined

function loadSample(ctx: AudioContext) {
  sample ??= fetch('/shopify-cha-ching.mp3').then(response => {
    if (!response.ok) throw new Error('Missing audio')
    return response.arrayBuffer()
  }).then(data => ctx.decodeAudioData(data)).catch(error => {
    sample = undefined
    throw error
  })
  return sample
}

// Creating and resuming the context must happen synchronously inside the tap.
export function enableAudio() {
  enabled = true
  saveSession('audio', '1')
  try {
    context ??= new AudioContext({ latencyHint: 'interactive' })
    void context.resume().catch(() => {})
    void loadSample(context).catch(() => {})
  } catch { /* Sound is optional. */ }
}

export function silence(noticesOnly = false) {
  if (noticesOnly && current === 'receipt') return
  request++
  source?.stop()
  source = undefined
  current = undefined
}

export async function playSound(kind: Sound) {
  if (document.hidden || (!enabled && readSession('audio') !== '1')) return
  silence()
  current = kind
  const id = request
  const start = performance.now()
  try {
    const ctx = context ??= new AudioContext({ latencyHint: 'interactive' })
    if (ctx.state !== 'running') await ctx.resume()
    const buffer = kind === 'lead' ? null : await loadSample(ctx)
    // Drop delayed resumes, failed downloads and requests superseded by a new action.
    if (id !== request || document.hidden || ctx.state !== 'running' || performance.now() - start > 1500) return
    if (buffer) {
      const clip = ctx.createBufferSource()
      clip.buffer = buffer
      clip.connect(ctx.destination)
      source = clip
      clip.start()
    } else {
      const tone = ctx.createOscillator()
      const volume = ctx.createGain()
      const now = ctx.currentTime
      tone.frequency.setValueAtTime(720, now)
      tone.frequency.exponentialRampToValueAtTime(960, now + .09)
      volume.gain.setValueAtTime(0, now)
      volume.gain.linearRampToValueAtTime(.055, now + .012)
      volume.gain.exponentialRampToValueAtTime(.0001, now + .25)
      tone.connect(volume).connect(ctx.destination)
      source = tone
      tone.start()
      tone.stop(now + .26)
    }
    source.onended = () => { if (request === id) source = undefined }
  } catch { /* Continue the visual experience if playback is blocked. */ }
}
