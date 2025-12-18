import { Component } from '@angular/core';
import { Child } from '../child/child';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  imports: [Child, FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
  standalone: true,
})
export class Parent {

  hijo1: string = 'Hijo1';
  hijo2: string = 'Hijo2';
  hijo3: string = 'Hijo3';
  
}
