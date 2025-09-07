import { Component } from '@angular/core';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-factura',
  standalone: true,
  imports: [],
  templateUrl: './factura.component.html',
  styleUrl: './factura.component.css'
})
export class FacturaComponent {

    constructor(private servicioClientes: ClientesService) { }
  
    clientes: any[] = [];
  ngOnInit() {
    this.servicioClientes.getClientes().subscribe(data => {
      this.clientes = Object.keys(data).map(key => ({
        id: key, ...data[key]
      }));
    });
  }
}