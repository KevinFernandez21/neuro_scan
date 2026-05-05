import { Component, signal } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

interface ChallengeItem {
  type: 'image' | 'audio' | 'video';
  src: string;
  answer: 'REAL' | 'IA';
  reason: string;
}

type GameState = 'intro' | 'playing' | 'result';

@Component({
  selector: 'app-challenge-page',
  standalone: true,
  imports: [PageHeaderComponent],
  templateUrl: './challenge-page.component.html',
  styleUrl: './challenge-page.component.css',
})
export class ChallengePageComponent {
  gameState = signal<GameState>('intro');
  currentIndex = signal(0);
  score = signal(0);
  totalItems = signal(0);
  canAnswer = signal(true);
  feedbackTitle = signal('');
  feedbackReason = signal('');
  showFeedback = signal(false);

  private challengeData: ChallengeItem[] = [
    { type: 'image', src: '', answer: 'IA', reason: 'Imagen generada con patrones de difusión detectables.' },
    { type: 'image', src: '', answer: 'REAL', reason: 'Fotografía original con metadatos EXIF válidos.' },
    { type: 'audio', src: '', answer: 'IA', reason: 'Voz sintetizada con prosodia artificial.' },
    { type: 'image', src: '', answer: 'REAL', reason: 'Imagen capturada por cámara con ruido natural.' },
    { type: 'audio', src: '', answer: 'IA', reason: 'Audio generado por TTS con SNR anormalmente alto.' },
  ];

  startChallenge(): void {
    this.currentIndex.set(0);
    this.score.set(0);
    this.totalItems.set(this.challengeData.length);
    this.canAnswer.set(true);
    this.showFeedback.set(false);
    this.gameState.set('playing');
  }

  answerChallenge(answer: 'REAL' | 'IA'): void {
    if (!this.canAnswer()) return;
    this.canAnswer.set(false);

    const current = this.challengeData[this.currentIndex()];
    const correct = answer === current.answer;

    if (correct) {
      this.score.update(s => s + 1);
      this.feedbackTitle.set('¡Correcto!');
    } else {
      this.feedbackTitle.set('Incorrecto');
    }
    this.feedbackReason.set(current.reason);
    this.showFeedback.set(true);
  }

  nextChallenge(): void {
    this.showFeedback.set(false);
    this.canAnswer.set(true);

    if (this.currentIndex() + 1 >= this.challengeData.length) {
      this.gameState.set('result');
    } else {
      this.currentIndex.update(i => i + 1);
    }
  }

  resetChallenge(): void {
    this.gameState.set('intro');
  }
}
