import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { ParticleCanvasComponent } from './layout/particle-canvas/particle-canvas.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent, ParticleCanvasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
