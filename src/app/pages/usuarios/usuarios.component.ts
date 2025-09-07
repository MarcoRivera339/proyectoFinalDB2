import { Component } from '@angular/core';
import { ListaUsuariosComponent } from "../../components/lista-usuarios/lista-usuarios.component";
import { FormUserComponent } from "../../components/form-user/form-user.component";

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [ListaUsuariosComponent, FormUserComponent],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent {

}
