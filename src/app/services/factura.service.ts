import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FacturaService {

  private API_FACTURAS = 'http://localhost:8081/facturas';

  constructor(private http: HttpClient) { }

  // Guardar factura
  postFactura(factura: any): Observable<any> {
    return this.http.post(`${this.API_FACTURAS}/guardarFactura`, factura);
  }

  // Listar todas las facturas
  getFacturas(): Observable<any> {
    return this.http.get(`${this.API_FACTURAS}`);
  }

  // Buscar factura por ID
  getFacturaById(id: string): Observable<any> {
    return this.http.get(`${this.API_FACTURAS}/${id}`);
  }

  // Eliminar factura
  deleteFactura(id: string): Observable<any> {
    return this.http.delete(`${this.API_FACTURAS}/eliminarFactura/${id}`);
  }

  // Actualizar factura
  putFactura(id: string, factura: any): Observable<any> {
    return this.http.put(`${this.API_FACTURAS}/editarFactura/${id}`, factura);
  }
}