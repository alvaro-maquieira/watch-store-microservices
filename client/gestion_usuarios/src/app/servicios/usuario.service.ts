import { Injectable } from '@angular/core';
import { Usuario } from '../modelos/usuario';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  url = 'http://localhost:8004/usuarios/';
  constructor(private http: HttpClient) { }

  crearUsuario(usuario: Usuario): Observable<any>{
    return this.http.post(this.url,usuario);
  }

  eliminarUsuario(id: string): Observable<any>{
    return this.http.delete(this.url+id);
  }

  consultarRol(id: string): Observable<any>{
    return this.http.get(this.url+id);
  }

  consultarUsuarios(caracteristica: string,busqueda: string): Observable<any>{
    let params = new HttpParams().set('Caracteristica',caracteristica).set('Busqueda',busqueda);
    return this.http.get(this.url,{params: params});;
  }

  modificarUsuario(id: string,usuario: Usuario): Observable<any>{
    return this.http.put(this.url+id,usuario);
  }
}
