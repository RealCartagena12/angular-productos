import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-card',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input() product: Product | undefined;
   @Output() deleteProduct= new EventEmitter<number>();

  borrarProduct(id:number | undefined){
    if(id!==undefined){
    this.deleteProduct.emit(id);
  }
  }

  @Output() onLike= new EventEmitter<void>();

  liked= signal(false);

  like(){
    if(!this.liked()){
    this.onLike.emit();
    this.liked.set(true);
  }
  }
}
