import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../interfaces/cliente';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-editar-usuario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './editar-usuario.component.html',
  styleUrl: './editar-usuario.component.css'
})
export class EditarUsuarioComponent {

    constructor(private ruta: ActivatedRoute, private clienteServicio: ClientesService, private router: Router) { }
  
    
    cliente: Cliente = {id:'', cedula:'', nombre: '', direccion: '', telefono:'' }
  
  
    ngOnInit(): void {
      this.ruta.params.subscribe(params => {
        this.cliente.id = params["id"];
        this.clienteServicio.getclienteById(this.cliente.id).subscribe(cliente => {
          this.cliente = cliente;
        })
      })
    }
  
  editarCliente(formulario: any): void {
    const confirmacion = window.confirm('¿Está seguro de guardar los cambios?');
  
    if (confirmacion) {
      const usuarioActualizado = { ...formulario.value, id: this.cliente.id };
      this.clienteServicio.putCliente(this.cliente.id, usuarioActualizado).subscribe({
        next: () => {
          alert('Usuario actualizado correctamente.');
          this.router.navigate(['usuarios']);
        },
        error: (err) => {
          console.error('Error al actualizar usuario', err);
          alert('No se pudo actualizar el usuario. Revisa la consola.');
        }
      });
    } else {
      alert('Edición cancelada.');
    }
  }
}
