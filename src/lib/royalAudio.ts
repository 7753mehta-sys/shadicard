/**
 * शाही भारतीय ध्वनि इंजन (Pure Frontend Web Audio API)
 * - कोई बाहरी MP3 न होने पर शांत तानपूरा ड्रोन + मंगल राग (यमन/भूपाली) शहनाई धुन बजाता है
 * - मंदिर की घंटी (Temple Bell) की मधुर झंकार उत्पन्न करता है
 * - weddingData.ts में यदि कस्टम MP3 URL दिया गया है तो उसे प्राथमिकता देता है
 */

const SA_HZ = 220; // A3 warm royal pitch

// Raag Bhupali / Kalyan pentatonic frequencies (Sa Re Ga Pa Dha Sa' Re')
const SCALE: Record<string, number> = {
  saLow: SA_HZ * 0.5,
  paLow: SA_HZ * 0.75,
  sa: SA_HZ,
  re: SA_HZ * (9 / 8),
  ga: SA_HZ * (5 / 4),
  pa: SA_HZ * (3 / 2),
  dha: SA_HZ * (5 / 3),
  saHigh: SA_HZ * 2,
  reHigh: SA_HZ * (9 / 4),
};

const MELODY_PHRASES: Array<Array<{ note: keyof typeof SCALE; dur: number }>> = [
  [
    { note: "ga", dur: 1.5 },
    { note: "re", dur: 0.7 },
    { note: "sa", dur: 1.4 },
    { note: "paLow", dur: 1.1 },
    { note: "sa", dur: 2.0 },
  ],
  [
    { note: "sa", dur: 0.9 },
    { note: "re", dur: 0.9 },
    { note: "ga", dur: 1.6 },
    { note: "pa", dur: 1.8 },
    { note: "ga", dur: 1.0 },
    { note: "re", dur: 1.6 },
  ],
  [
    { note: "ga", dur: 1.1 },
    { note: "pa", dur: 1.3 },
    { note: "dha", dur: 1.5 },
    { note: "saHigh", dur: 2.3 },
    { note: "dha", dur: 1.1 },
    { note: "pa", dur: 1.8 },
  ],
  [
    { note: "pa", dur: 1.1 },
    { note: "ga", dur: 1.2 },
    { note: "re", dur: 1.0 },
    { note: "sa", dur: 2.6 },
  ],
];

class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private melodyTimer: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private phraseIndex = 0;
  private droneOscs: OscillatorNode[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(customUrl?: string): void {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (customUrl && customUrl.trim().length > 0) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = 0.4;
      }
      this.customAudio.play().catch(() => {
        this.startSynthesized();
      });
      return;
    }

    this.startSynthesized();
  }

  private startSynthesized(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopDrone();

    // Soft warm tanpura drone (Sa + Pa + subtle low Sa)
    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.droneGain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 2.2);

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 620;
    this.droneGain.connect(droneFilter);
    droneFilter.connect(this.masterGain);

    const droneFreqs: Array<{ freq: number; type: OscillatorType; gain: number }> = [
      { freq: SCALE.saLow, type: "sine", gain: 0.45 },
      { freq: SCALE.sa, type: "triangle", gain: 0.22 },
      { freq: SCALE.paLow, type: "sine", gain: 0.25 },
      { freq: SCALE.sa * 1.003, type: "sine", gain: 0.14 },
    ];

    this.droneOscs = droneFreqs.map(({ freq, type, gain }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = gain;
      osc.connect(g);
      g.connect(this.droneGain!);
      osc.start();
      return osc;
    });

    this.scheduleNextPhrase();
  }

  private scheduleNextPhrase(): void {
    if (!this.isPlaying) return;
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    this.phraseIndex += 1;

    let offset = 0.4;
    for (const step of phrase) {
      this.playShehnaiNote(SCALE[step.note], ctx.currentTime + offset, step.dur);
      offset += step.dur * 0.96;
    }

    const pauseMs = Math.round((offset + 1.8) * 1000);
    this.melodyTimer = window.setTimeout(() => {
      this.scheduleNextPhrase();
    }, pauseMs);
  }

  private playShehnaiNote(freq: number, startTime: number, dur: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    // Gentle nasal double-reed emulation softened via resonant bandpass/lowpass
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sawtooth";
    osc1.frequency.setValueAtTime(freq * 0.992, startTime);
    osc1.frequency.exponentialRampToValueAtTime(freq, startTime + 0.14);
    osc2.frequency.setValueAtTime(freq * 0.995, startTime);
    osc2.frequency.exponentialRampToValueAtTime(freq * 1.001, startTime + 0.16);

    // Subtle expressive vibrato (gamak)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.2;
    lfoGain.gain.setValueAtTime(0, startTime);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.006, startTime + Math.min(0.4, dur * 0.4));
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq * 2.1;
    filter.Q.value = 1.6;

    const warmLowpass = ctx.createBiquadFilter();
    warmLowpass.type = "lowpass";
    warmLowpass.frequency.value = 1650;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.11, startTime + 0.24);
    noteGain.gain.setValueAtTime(0.09, startTime + Math.max(0.28, dur * 0.65));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur + 0.35);

    const osc2Mix = ctx.createGain();
    osc2Mix.gain.value = 0.26;

    osc1.connect(filter);
    osc2.connect(osc2Mix);
    osc2Mix.connect(filter);
    filter.connect(warmLowpass);
    warmLowpass.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    lfo.start(startTime);

    const stopAt = startTime + dur + 0.42;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    lfo.stop(stopAt);
  }

  public playTempleBell(customUrl?: string): void {
    if (customUrl && customUrl.trim().length > 0) {
      const bell = new Audio(customUrl);
      bell.volume = 0.45;
      bell.play().catch(() => {});
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const baseFreq = 528; // Auspicious shimmering brass bell fundamental
    const partials = [
      { ratio: 1, gain: 0.16, decay: 3.6 },
      { ratio: 2.01, gain: 0.09, decay: 2.7 },
      { ratio: 2.76, gain: 0.06, decay: 2.0 },
      { ratio: 4.07, gain: 0.04, decay: 1.4 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * p.ratio, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.08);
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.stopDrone();
  }

  private stopDrone(): void {
    if (this.droneGain && this.ctx) {
      try {
        this.droneGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.droneGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
      } catch {
        // ignore
      }
    }
    const oldOscs = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      for (const osc of oldOscs) {
        try {
          osc.stop();
        } catch {
          // ignore
        }
      }
    }, 650);
  }

  public get playing(): boolean {
    return this.isPlaying;
  }
}

export const royalAudio = new RoyalAudioEngine();
