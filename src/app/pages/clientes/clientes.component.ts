import { Component } from '@angular/core';
import { ListaClientesComponent } from "../../components/lista-clientes/lista-clientes.component";
import { FormUserComponent } from "../../components/form-user/form-user.component";

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [ListaClientesComponent, FormUserComponent],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {

}
