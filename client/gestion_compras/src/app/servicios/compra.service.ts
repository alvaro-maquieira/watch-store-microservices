import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reloj } from '../modelos/reloj';
import { Compra } from '../modelos/compra';

@Injectable({
  providedIn: 'root'
})
export class CompraService {

  url = 'http://localhost:8002/compras/'

  constructor(private http: HttpClient){}

  consultarRelojes(caracteristica: string,busqueda: string): Observable<any>{
    let params = new HttpParams().set('Caracteristica',caracteristica).set('Busqueda',busqueda);
    return this.http.get(this.url+'relojes',{params: params});
  }

  consultarReloj(id: string): Observable<any>{
    return this.http.get(this.url+'relojes/'+id);
  }

  modificarReloj(id: string,reloj: Reloj): Observable<any>{
    return this.http.put(this.url+'relojes/'+id,reloj);
  }

  crearCompra(compra: Compra): Observable<any>{
    return this.http.post(this.url,compra);
  }

  consultarCompras(caracteristica: string,busqueda: string): Observable<any>{
    let params = new HttpParams().set('Caracteristica',caracteristica).set('Busqueda',busqueda);
    return this.http.get(this.url,{params: params});
  }

  consultarCompra(id: string): Observable<any>{
    return this.http.get(this.url+id);
  }

  modificarCompra(id: string,compra: Compra): Observable<any>{
    return this.http.put(this.url+id,compra);
  }

  eliminarCompra(id: string): Observable<any>{
    return this.http.delete(this.url+id);
  }

  consultarRol(id:string): Observable<any>{
    return this.http.get('http://localhost:8004/usuarios/'+id);
  }
}