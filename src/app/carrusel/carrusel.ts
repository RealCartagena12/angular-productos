import { Component, signal } from '@angular/core';
import { Product, products } from '../models/product.model';
import { Card } from '../card/card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Formulario } from '../formulario/formulario';
import { Emoji } from '../emoji/emoji';

@Component({
  selector: 'app-carrusel',
  standalone: true,
  imports: [CommonModule, Card, FormsModule, Formulario, Emoji],
  templateUrl: './carrusel.html',
  styleUrl: './carrusel.css',
})
export class Carrusel {


  productos: Product[] = products;
  
  agregarProducto(producto: Product) {
    this.productos.push(producto);
  }


  handleDeleteProduct(id: number) {
    this.productos = this.productos.filter(product => product.id !== id);
  }


    totaldeLikes = signal(0);

    handleLike() {
      this.totaldeLikes.update(likes => likes + 1);
    }
}
