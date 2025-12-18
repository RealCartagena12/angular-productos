import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-emoji',
  imports: [CommonModule, FormsModule],
  templateUrl: './emoji.html',
  styleUrl: './emoji.css',
})
export class Emoji {
  emoji = signal('😴');

  contador = signal(0);

  despertar() {
    this.emoji.update(actual => 
      actual === '😴' ? '😎' : '😴');
    this.contador.update((value) => value + 1);
  }
}
