import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-academy-page',
  standalone: true,
  imports: [PageHeaderComponent],
  templateUrl: './academy-page.component.html',
  styleUrl: './academy-page.component.css',
})
export class AcademyPageComponent {
  cards = [
    {
      icon: 'fa-solid fa-eye',
      title: 'Rostros de IA',
      desc: 'La IA suele fallar en detalles anatómicos finos.',
      indicators: ['Bordes difusos en orejas', 'Falta de reflejos en ojos', 'Fondo con formas extrañas'],
    },
    {
      icon: 'fa-solid fa-microphone',
      title: 'Voces Sintéticas',
      desc: 'El ritmo natural de la voz es difícil de replicar.',
      indicators: ['Falta de respiraciones', 'Tono monótono y frío', 'Pronunciación perfecta'],
    },
    {
      icon: 'fa-solid fa-video',
      title: 'Deepfakes',
      desc: 'Fíjate en la coherencia visual al mover la cabeza.',
      indicators: ['Parpadeo poco natural', 'Desfase entre labios y voz', 'Sombras que no coinciden'],
    },
  ];
}
