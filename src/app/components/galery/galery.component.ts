import { Component } from '@angular/core';
import { ProductosService } from '../../services/productos.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../../interfaces/producto';
import { CartItem } from '../../interfaces/cart-item';

@Component({
  selector: 'app-galery',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './galery.component.html',
  styleUrls: ['./galery.component.css']
})

export class GaleryComponent {

  productos: Producto[] = [];

  constructor(
    private http: HttpClient,
    private servicioProductos: ProductosService,
    private cart: CartService,
  ) { }

  ngOnInit() {
    this.servicioProductos.getProductos().subscribe(data => {
      this.productos = Object.keys(data).map(key => ({
        id: key, ...data[key]
      }));
    });
  }

  eliminarProducto(id: string): void {
    const confirmar = window.confirm('¿Estás seguro de que deseas eliminar este producto?');

    if (!confirmar) {
      return; // Si cancela, no hace nada
    }

    this.servicioProductos.deleteProducto(id).subscribe({
      next: () => {
        this.productos = this.productos.filter(producto => producto.id !== id);
        alert('Producto eliminado correctamente.');
      },
      error: (error) => {
        console.error('No se puede eliminar el producto', error);
        alert('Error: no se pudo eliminar el producto.');
      }
    });
  }

  agregarProductoFactura(id: string): void {

    const producto = this.productos.find(p => p.id === id);
    if (!producto) {
      alert('Producto no encontrado');
      return;
    }

    const item: CartItem = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    };

    this.cart.add(item);
    alert(`${producto.nombre} se ha agregado al carrito`);
  }
}

