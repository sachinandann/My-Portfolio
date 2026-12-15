import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThreeScene } from './components/three-scene/three-scene';

@Component({
  imports: [RouterOutlet, ThreeScene],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-portfolio');
}
