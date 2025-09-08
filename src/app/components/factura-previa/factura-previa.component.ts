import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';
import { AuthService } from '../../services/auth.service';
import { CartItem } from '../../interfaces/cart-item';
 
@Component({
  selector: 'app-factura-previa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './factura-previa.component.html',
  styleUrls: ['./factura-previa.component.css']
})

export class FacturaPreviaComponent {

  constructor(
    private http: HttpClient,
    private servicioUsuario: UsuariosService,
    private router: Router,
    private ruta: ActivatedRoute,
    private auth: AuthService,
    private cart: CartService) {}
 
  usuarios: any[] = [];

  nombreUsuario: string = '';
  emailUsuario: string | null = null;
  numeroFactura: string = '';
  items: CartItem[] = [];
  subtotal = 0;
  iva = 0;
  total = 0;

  readonly tasaIVA = 0.15;
 
  guardando = false;
 
  ngOnInit() {

    // usuario

    this.emailUsuario = localStorage.getItem('user');

    this.servicioUsuario.getUsuarios().subscribe(data => {

      const lista = Array.isArray(data)

        ? data

        : Object.keys(data).map(key => ({ id: key, ...data[key] }));

      this.usuarios = lista;

      if (this.emailUsuario) {

        const u = lista.find((x: any) => x.email === this.emailUsuario);

        this.nombreUsuario = (u && (u.nombre ?? u.nombres)) || '';

      }

    });
 
    // número de factura
    this.cargarNumeroFactura();
 
    // carrito
    this.cargarCarrito();
  }
 
  private async cargarNumeroFactura() {


  }
 
  private cargarCarrito() {

    this.items = this.cart.getItems();

    this.subtotal = this.cart.getSubtotal();

    this.iva = this.cart.getIVA(this.tasaIVA);

    this.total = this.cart.getTotal(this.tasaIVA);

  }
 
  async guardarFactura() {

  }
 
  private formatearNumero(n: number): string {

    return n.toString().padStart(9, '0');

  }

}