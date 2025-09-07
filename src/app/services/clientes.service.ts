import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private API_CLIENTES = 'http://localhost:8081/clientes';
    
      constructor(private http: HttpClient) { }
  
      // Guardar cliente
      postCliente(cliente: any): Observable<any> {
        return this.http.post(`${this.API_CLIENTES}/guardarCliente`, cliente);
      }
    
      // Listar todos los clientes
      getClientes(): Observable<any> {
        return this.http.get(`${this.API_CLIENTES}`);
      }
    
      // Buscar cliente por ID
      getclienteById(id: string): Observable<any> {
        return this.http.get(`${this.API_CLIENTES}/idCliente/${id}`);
      }
    
      // Buscar cliente por cédula
      getClienteByCedula(cedula: string): Observable<any> {
        return this.http.get(`${this.API_CLIENTES}/cliente/${cedula}`);
      }
    
      // Eliminar cliente
      deleteCliente(id: string): Observable<any> {
        return this.http.delete(`${this.API_CLIENTES}/eliminarCliente/${id}`);
      }
    
      // Actualizar cliente
      putCliente(id: string, cliente: any): Observable<any> {
        return this.http.put(`${this.API_CLIENTES}/editarCliente/${id}`, cliente);
      }
}
