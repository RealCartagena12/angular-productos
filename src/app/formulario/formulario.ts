import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../models/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  
  nombre: string = '';
  precio: number | null = null;

  @Output() crearProducto = new EventEmitter<Product>();

  agregarProducto() {
    if (this.nombre.trim() === '' || this.precio === null) return;

    const nuevoProducto: Product = {
      id: Date.now(),
      name: this.nombre,
      price: this.precio,
    };
    this.crearProducto.emit(nuevoProducto);

    this.nombre = '';
    this.precio = null;
  }
}
