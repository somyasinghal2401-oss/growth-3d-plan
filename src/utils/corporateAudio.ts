// Gentle offline corporate acoustic/ambient score synthesized via Web Audio API
class CorporateAmbientScore {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private chordIndex = 0;
  private running = false;

  private readonly chords: number[][] = [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0],  // G6
  ];

  start() {
    if (this.running || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.075, this.ctx.currentTime + 1.2);
    this.masterGain.connect(this.ctx.destination);

    this.running = true;
    this.playChord();
    this.timerId = window.setInterval(() => this.playChord(), 3600);
  }

  private playChord() {
    if (!this.ctx || !this.masterGain || !this.running) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const notes = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const noteGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now);

      const startAt = now + idx * 0.14;
      noteGain.gain.setValueAtTime(0.0001, startAt);
      noteGain.gain.linearRampToValueAtTime(0.22 / notes.length, startAt + 0.45);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 3.4);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(startAt);
      osc.stop(startAt + 3.5);
    });
  }

  stop() {
    this.running = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const corporateScore = new CorporateAmbientScore();
