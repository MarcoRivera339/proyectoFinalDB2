import { Component } from '@angular/core';
import { FacturaPreviaComponent } from "../../components/factura-previa/factura-previa.component";
import { FacturaComponent } from "../../components/factura/factura.component";

@Component({
  selector: 'app-facturas',
  standalone: true,
  imports: [FacturaComponent, FacturaComponent],
  templateUrl: './facturas.component.html',
  styleUrl: './facturas.component.css'
})
export class FacturasComponent {

}
