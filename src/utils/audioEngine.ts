class MuseumAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isEnabled = false;
  private baseFreq = 55;

  public get enabled(): boolean {
    return this.isEnabled;
  }

  public toggle(roomFreq = 55): boolean {
    if (this.isEnabled) {
      this.mute();
      return false;
    } else {
      this.unmute(roomFreq);
      return true;
    }
  }

  public unmute(roomFreq = 55): void {
    if (typeof window === 'undefined') return;
    this.baseFreq = roomFreq;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(320, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(1.2, this.ctx.currentTime);

      this.droneOscA = this.ctx.createOscillator();
      this.droneOscA.type = 'sine';
      this.droneOscA.frequency.setValueAtTime(this.baseFreq, this.ctx.currentTime);

      this.droneOscB = this.ctx.createOscillator();
      this.droneOscB.type = 'triangle';
      this.droneOscB.frequency.setValueAtTime(this.baseFreq * 1.498, this.ctx.currentTime);

      const subGainB = this.ctx.createGain();
      subGainB.gain.setValueAtTime(0.28, this.ctx.currentTime);

      this.droneOscA.connect(this.filterNode);
      this.droneOscB.connect(subGainB);
      subGainB.connect(this.filterNode);
      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.droneOscA.start();
      this.droneOscB.start();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.06, now + 0.8);
    }

    this.isEnabled = true;
    this.setRoomTone(roomFreq);
  }

  public mute(): void {
    if (!this.ctx || !this.masterGain) {
      this.isEnabled = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    this.isEnabled = false;
  }

  public setRoomTone(freqHz: number): void {
    this.baseFreq = freqHz;
    if (!this.ctx || !this.droneOscA || !this.droneOscB) return;
    const now = this.ctx.currentTime;
    this.droneOscA.frequency.setTargetAtTime(freqHz, now, 0.7);
    this.droneOscB.frequency.setTargetAtTime(freqHz * 1.498, now, 0.7);
  }

  public playInteractionChime(pitchMultiplier = 1): void {
    if (!this.isEnabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(this.baseFreq * 4 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(this.baseFreq * 6 * pitchMultiplier, now + 0.35);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  public playTransitionSwell(): void {
    if (!this.isEnabled || !this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;
    this.filterNode.frequency.cancelScheduledValues(now);
    this.filterNode.frequency.setValueAtTime(320, now);
    this.filterNode.frequency.exponentialRampToValueAtTime(760, now + 0.45);
    this.filterNode.frequency.exponentialRampToValueAtTime(320, now + 1.4);
  }

  public dispose(): void {
    try {
      this.droneOscA?.stop();
      this.droneOscB?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore audio teardown errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.droneOscA = null;
    this.droneOscB = null;
    this.filterNode = null;
    this.isEnabled = false;
  }
}

export const audioEngine = new MuseumAudioEngine();
