/** Firework sounds made in the browser, so there are no audio files. Browsers allow sound only after a tap, so create this in a click. */
export type FireworkSound = ReturnType<typeof createFireworkSound>;

export function createFireworkSound() {
  const audio = new AudioContext();
  const out = audio.createDynamicsCompressor(); // keeps the finale from distorting when many go off together
  const volume = audio.createGain();
  volume.gain.value = 0.9;
  out.connect(volume).connect(audio.destination);

  const length = audio.sampleRate * 2;
  const noise = audio.createBuffer(1, length, audio.sampleRate);
  const crackle = audio.createBuffer(1, length, audio.sampleRate);
  const hiss = noise.getChannelData(0);
  const pops = crackle.getChannelData(0);
  let pop = 0;
  for (let i = 0; i < length; i++) {
    hiss[i] = Math.random() * 2 - 1;
    if (Math.random() < 45 / audio.sampleRate) pop = 0.4 + Math.random() * 0.6;
    pops[i] = hiss[i] * pop;
    pop *= 0.992;
  }

  /** One layer: a noise through a filter that slides from one pitch to another, rising to `loud` and dying away. */
  const layer = (buffer: AudioBuffer, type: BiquadFilterType, from: number, to: number, at: number, rise: number, lasts: number, loud: number, pan: number) => {
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    const place = audio.createStereoPanner();
    source.buffer = buffer;
    filter.type = type;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + lasts);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(loud, at + rise);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + lasts);
    place.pan.value = pan;
    source.connect(filter).connect(gain).connect(place).connect(out);
    source.start(at, Math.random() * (2 - lasts));
    source.stop(at + lasts);
  };

  return {
    // Nothing is added while muted, or it would all be heard at once when the sound comes back.
    launch(pan: number) {
      if (audio.state !== "running") return;
      layer(noise, "bandpass", 500, 2200, audio.currentTime, 0.5, 0.95, 0.16, pan);
    },
    burst(pan: number) {
      if (audio.state !== "running") return;
      const at = audio.currentTime + 0.05;
      const strength = 0.75 + Math.random() * 0.25;
      layer(noise, "lowpass", 1600, 90, at, 0.008, 1.3, strength, pan);
      const thump = audio.createOscillator();
      const gain = audio.createGain();
      thump.frequency.setValueAtTime(120, at);
      thump.frequency.exponentialRampToValueAtTime(38, at + 0.5);
      gain.gain.setValueAtTime(strength, at);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.6);
      thump.connect(gain).connect(out);
      thump.start(at);
      thump.stop(at + 0.6);
      if (Math.random() < 0.6) layer(crackle, "highpass", 2200, 3500, at + 0.25, 0.15, 1.3, 0.95, pan);
    },
    on: () => audio.resume(),
    off: () => audio.suspend(),
    close: () => audio.close(),
  };
}
