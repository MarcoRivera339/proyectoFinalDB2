import { Component } from '@angular/core';
import { ClientesService } from '../../services/clientes.service';
import { CartItem } from '../../interfaces/cart-item';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { FacturaService } from '../../services/factura.service';

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './factura.component.html',
  styleUrl: './factura.component.css'
})
export class FacturaComponent {

  items: CartItem[] = [];
  clientes: any[] = [];

  constructor(
    private servicioClientes: ClientesService,
    private cart: CartService,
    private facturaServicio: FacturaService
  ) { }

  ngOnInit() {
    // Obtener clientes para el select
    this.servicioClientes.getClientes().subscribe(data => {
      this.clientes = Object.keys(data).map(key => ({
        id: key, ...data[key]
      }));
    });

    // Cargar productos que ya estén en el carrito
    this.items = this.cart.getItems();
  }

  agregarProductoFactura(producto: any) {
    const item: CartItem = {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    };

    this.cart.add(item);
    this.items = this.cart.getItems();
  }

  eliminarDelCarrito(id: string) {
    this.cart.remove(id);
    this.items = this.cart.getItems();
  }

  getSubtotal(): number {
    return this.cart.getSubtotal();
  }

  getIVA(tasa = 0.15): number {
    return this.cart.getIVA(tasa);
  }

  getTotal(tasa = 0.15): number {
    return this.cart.getTotal(tasa);
  }

  get subtotal(): number {
    return this.getSubtotal();
  }

  get iva(): number {
    return this.getIVA(0.15);
  }

  get total(): number {
    return this.getTotal(0.15);
  }

  guardarFactura = (formulario: any) => {
    this.facturaServicio.postFactura(formulario.value).subscribe(() => {
      window.location.reload();
    })
  }
}