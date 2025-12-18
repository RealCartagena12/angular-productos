import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Carrusel } from './carrusel/carrusel';
import { Card } from './card/card';


@Component({
  selector: 'app-root',
  imports: [ CommonModule, Carrusel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
