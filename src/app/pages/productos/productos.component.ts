import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GaleryComponent } from '../../components/galery/galery.component';
import { FormProductosComponent } from "../../components/form-productos/form-productos.component";

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, GaleryComponent, FormProductosComponent],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent {}
