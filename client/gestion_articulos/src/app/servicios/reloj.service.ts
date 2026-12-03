import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reloj } from '../modelos/reloj';

@Injectable({
  providedIn: 'root'
})
export class RelojService {
  url = 'http://localhost:8000/relojes/';
  constructor(private http: HttpClient) { }

  consultarRelojes(caracteristica: string,busqueda: string): Observable<any>{
    let params = new HttpParams().set('Caracteristica',caracteristica).set('Busqueda',busqueda);
    return this.http.get(this.url,{params: params});
  }

  consultarReloj(id: String): Observable<any>{
    return this.http.get(this.url+id);
  }

  crearReloj(reloj: Reloj): Observable<any>{
    return this.http.post(this.url,reloj);
  }

  modificarReloj(id: String, reloj: Reloj): Observable<any>{
    return this.http.put(this.url+id,reloj);
  }

  eliminarReloj(id: String): Observable<any>{
    return this.http.delete(this.url+id);
  }

  consultarRol(id: string): Observable<any>{
    return this.http.get('http://localhost:8004/usuarios/'+id);
  }
}
