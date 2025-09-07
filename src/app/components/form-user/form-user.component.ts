import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../interfaces/cliente';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-form-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-user.component.html',
  styleUrl: './form-user.component.css'
})
export class FormUserComponent {

  constructor(private clientesServicio: ClientesService) { }

  cliente: Cliente = {
    id: '',
    cedula: '',
    nombre: '',
    direccion: '',
    telefono: ''
  };

  guardar = (formulario: any) => {
    this.clientesServicio.postCliente(formulario.value).subscribe(() => {
      window.location.reload();
    })
  }
}
