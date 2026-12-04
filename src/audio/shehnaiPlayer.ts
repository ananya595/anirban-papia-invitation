/**
 * Background Shehnai music controller backed by the user-supplied
 * traditional Bengali wedding Shehnai track (/shehnai-bgm.mp3).
 * Starts cleanly on the user's envelope-open gesture with a smooth fade-in.
 */
class ShehnaiAudioController {
  private audio: HTMLAudioElement | null = null;
  private fadeInterval: number | null = null;
  private isMuted = false;
  private hasStarted = false;
  private readonly targetVolume = 0.55;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const base = import.meta.env.BASE_URL || './';
      const normalizedBase = base.endsWith('/') ? base : `${base}/`;
      const el = new Audio(`${normalizedBase}shehnai-bgm.mp3`);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeInterval !== null) {
      window.clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
  }

  private fadeTo(target: number, durationMs = 1400): void {
    const audio = this.audio;
    if (!audio) return;
    this.clearFade();

    const startVol = audio.volume;
    const diff = target - startVol;
    if (Math.abs(diff) < 0.01) {
      audio.volume = target;
      return;
    }

    const steps = 28;
    const stepMs = Math.max(20, Math.floor(durationMs / steps));
    let currentStep = 0;

    this.fadeInterval = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + diff * progress));
      if (progress >= 1) {
        this.clearFade();
      }
    }, stepMs);
  }

  public start(): void {
    const audio = this.ensureAudio();
    if (!audio) return;

    this.isMuted = false;
    audio.muted = false;

    if (!this.hasStarted) {
      audio.currentTime = 0;
      audio.volume = 0.02;
      this.hasStarted = true;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore if browser blocks playback unexpectedly
      });
    }

    this.fadeTo(this.targetVolume, 1800);
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    const audio = this.audio;
    if (!audio) return;

    if (muted) {
      this.clearFade();
      audio.muted = true;
    } else {
      audio.muted = false;
      if (audio.paused && this.hasStarted) {
        void audio.play().catch(() => {});
      }
      this.fadeTo(this.targetVolume, 500);
    }
  }

  public toggleMute(): boolean {
    if (!this.hasStarted) {
      this.start();
      return false;
    }
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public handleVisibilityChange(hidden: boolean): void {
    const audio = this.audio;
    if (!audio || !this.hasStarted) return;

    if (hidden) {
      if (!audio.paused) {
        audio.pause();
      }
    } else if (!this.isMuted && audio.paused) {
      void audio.play().catch(() => {});
    }
  }

  public stop(): void {
    this.clearFade();
    this.hasStarted = false;
    this.isMuted = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio.volume = 0;
    }
  }
}

export const shehnaiPlayer = new ShehnaiAudioController();
