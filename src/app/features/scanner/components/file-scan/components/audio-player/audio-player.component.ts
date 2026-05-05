import { Component, input, signal, afterNextRender, inject, DestroyRef, ElementRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  templateUrl: './audio-player.component.html',
  styleUrl: './audio-player.component.css',
})
export class AudioPlayerComponent {
  audioSrc = input.required<string>();
  fileName = input('Audio');

  currentTime = signal('0:00');
  totalTime = signal('0:00');
  isPlaying = signal(false);

  private waveformRef = viewChild<ElementRef>('waveformContainer');
  private wavesurfer: any = null;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.initWaveSurfer();
    });

    destroyRef.onDestroy(() => {
      this.wavesurfer?.destroy();
    });
  }

  private async initWaveSurfer(): Promise<void> {
    const WaveSurfer = (await import('wavesurfer.js')).default;
    const container = this.waveformRef()?.nativeElement;
    if (!container) return;

    this.wavesurfer = WaveSurfer.create({
      container,
      waveColor: 'rgba(59, 130, 246, 0.4)',
      progressColor: '#3B82F6',
      cursorColor: '#3B82F6',
      barWidth: 2,
      barRadius: 3,
      barGap: 2,
      height: 80,
      normalize: true,
      backend: 'WebAudio',
    });

    this.wavesurfer.load(this.audioSrc());

    this.wavesurfer.on('ready', () => {
      this.totalTime.set(this.formatTime(this.wavesurfer.getDuration()));
    });

    this.wavesurfer.on('audioprocess', () => {
      this.currentTime.set(this.formatTime(this.wavesurfer.getCurrentTime()));
    });

    this.wavesurfer.on('finish', () => {
      this.isPlaying.set(false);
    });
  }

  togglePlay(): void {
    if (!this.wavesurfer) return;
    this.wavesurfer.playPause();
    this.isPlaying.set(this.wavesurfer.isPlaying());
  }

  stop(): void {
    if (!this.wavesurfer) return;
    this.wavesurfer.stop();
    this.isPlaying.set(false);
    this.currentTime.set('0:00');
  }

  private formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }
}
