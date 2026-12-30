const bursts = [1, 2, 3, 4].map((n) => `/audio/firework-${n}.mp3`);
const crackle = "/audio/firework-crackle.mp3";
const thump = "/audio/firework-launch.mp3";
const music = "/audio/countdown-music.mp3";
const round = 160 / 3; // seconds in one round of the music; the file runs half a second longer so the join is never heard
const between = (a: number, b: number) => a + Math.random() * (b - a);

export type CountdownSound = ReturnType<typeof createCountdownSound>;

/** Quiet music and recorded fireworks. Browsers may hold the sound back until the visitor's first tap; `changed` says when it starts and stops. */
export function createCountdownSound(changed: (on: boolean) => void) {
  const audio = new AudioContext();
  const out = audio.createGain();
  const limit = audio.createDynamicsCompressor(); // keeps the finale from distorting
  out.gain.value = 0;
  out.connect(limit).connect(audio.destination);

  const clips = new Map<string, AudioBuffer>();
  const load = async (file: string) => {
    const reply = await fetch(file);
    if (!reply.ok) return;
    clips.set(file, await audio.decodeAudioData(await reply.arrayBuffer()));
  };

  const play = (file: string, loud: number, pan: number, wait = 0) => {
    const clip = clips.get(file);
    if (!clip || audio.state !== "running") return; // nothing is added while muted, or it would all be heard at once later
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    const place = audio.createStereoPanner();
    source.buffer = clip;
    source.playbackRate.value = between(0.86, 1.1); // no two sound quite the same
    gain.gain.value = loud;
    place.pan.value = pan;
    source.connect(gain).connect(place).connect(out);
    source.start(audio.currentTime + wait);
  };

  const startMusic = () => {
    const clip = clips.get(music);
    if (!clip) return;
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    source.buffer = clip;
    source.loop = true;
    source.loopStart = 0.2;
    source.loopEnd = 0.2 + round;
    gain.gain.value = 0.32;
    source.connect(gain).connect(out);
    source.start();
  };

  let wanted = true;
  let loaded = false;
  audio.onstatechange = () => {
    const on = audio.state === "running";
    changed(on);
    if (!on || loaded) return;
    loaded = true; // files are fetched only once sound is really playing
    out.gain.linearRampToValueAtTime(1.4, audio.currentTime + 1.5);
    [...bursts, crackle, thump].forEach((file) => load(file).catch(() => {}));
    load(music).then(startMusic, () => {});
  };
  const follow = () => {
    if (audio.state === "closed") return;
    if (wanted && !document.hidden) audio.resume().catch(() => {});
    else audio.suspend().catch(() => {});
  };
  document.addEventListener("visibilitychange", follow); // silent in a background tab
  follow();

  return {
    launch: (pan: number) => play(thump, 0.16, pan),
    burst(pan: number) {
      play(bursts[Math.floor(Math.random() * bursts.length)], between(0.3, 0.65), pan, between(0.04, 0.16)); // sound follows light
      if (Math.random() < 0.4) play(crackle, between(0.15, 0.3), pan, between(0.35, 0.6));
    },
    want(on: boolean) {
      wanted = on;
      follow();
    },
    close() {
      document.removeEventListener("visibilitychange", follow);
      audio.onstatechange = null;
      audio.close().catch(() => {});
    },
  };
}
