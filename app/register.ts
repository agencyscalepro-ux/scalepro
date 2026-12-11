// Build one short, original sample when the visitor enables sound.
function chime(ctx: AudioContext) {
  const rate = ctx.sampleRate
  const buffer = ctx.createBuffer(1, Math.ceil(rate * .74), rate)
  const samples = buffer.getChannelData(0)

  // A quick metallic latch, then two bell strikes a fifth apart.
  function ring(start: number, hz: number, level: number, decay: number) {
    const offset = Math.round(start * rate)
    const end = Math.min(samples.length - offset, Math.ceil(7 * decay * rate))
    for (let i = 0; i < end; i++) {
      const t = i / rate
      const envelope = Math.min(1, t / .001) * Math.exp(-t / decay)
      samples[offset + i] += level * envelope * Math.sin(2 * Math.PI * hz * t)
    }
  }

  for (let i = 0; i < rate * .038; i++) {
    samples[i] = (Math.random() * 2 - 1) * .19 * Math.exp(-i / (rate * .006))
  }
  ring(0, 425, .28, .012)
  ring(0, 2960, .16, .009)
  ring(.023, 880, .32, .052)
  ring(.023, 2380, .09, .018)
  ring(.146, 1318.51, .36, .084)
  ring(.146, 3520, .085, .028)
  return buffer
}

export function createRegister() {
  let context: AudioContext
  try {
    context = new AudioContext({ latencyHint: 'interactive' })
  } catch {
    return null
  }
  // Resume inside the user gesture. A blocked device must never delay the replay.
  void context.resume().catch(() => {})
  const sample = chime(context)
  let strike: AudioBufferSourceNode | undefined
  return {
    play() {
      if (context.state !== 'running') return
      strike?.stop()
      strike = context.createBufferSource()
      strike.buffer = sample
      strike.connect(context.destination)
      strike.start()
    },
    dispose() {
      if (context.state !== 'closed') void context.close().catch(() => {})
    },
  }
}
