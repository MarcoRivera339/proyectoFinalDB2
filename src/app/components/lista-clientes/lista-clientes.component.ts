import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-lista-clientes',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lista-clientes.component.html',
  styleUrl: './lista-clientes.component.css'
})
export class ListaClientesComponent {

  constructor(private servicioClientes: ClientesService) { }

  clientes: any[] = [];

  ngOnInit() {
    this.servicioClientes.getClientes().subscribe(data => {
      this.clientes = Object.keys(data).map(key => ({
        id: key, ...data[key]
      }));
    });
  }

  eliminarCliente(id: string): void {
    const confirmar = window.confirm('¿Estás seguro de que deseas eliminar este cliente?');

    if (!confirmar) {
      return;
    }

    this.servicioClientes.deleteCliente(id).subscribe({
      next: () => {
        this.clientes = this.clientes.filter(cliente => cliente.id !== id);
        alert('Cliente eliminado correctamente.');
      },
      error: (error) => {
        console.error('No se puede eliminar el cliente', error);
        alert('Error: no se pudo eliminar el cliente.');
      }
    });
  }
}