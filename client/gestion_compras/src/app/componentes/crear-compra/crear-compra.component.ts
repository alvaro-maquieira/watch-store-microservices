import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Compra } from '../../modelos/compra';
import { ToastrService } from 'ngx-toastr';
import { CompraService } from '../../servicios/compra.service';
import { Reloj } from '../../modelos/reloj';

@Component({
  selector: 'app-crear-compra',
  standalone: true,
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './crear-compra.component.html',
  styleUrl: './crear-compra.component.css'
})
export class CrearCompraComponent {
  compraForm: FormGroup;
  titulo = 'Crear Compra';
  id: string;
  url: string[] = [];
  mostrar1 = false;
  rol='';
  clienteID=''

  constructor(private fb: FormBuilder,private router: Router,private toastr: ToastrService,private acRouter: ActivatedRoute,private compraServicio: CompraService){
    this.compraForm = this.fb.group({
      ID_Cliente: [''],
      Cantidad: ['',Validators.required],
      Nombre_comprador: ['',Validators.required],
      Direccion_envio: ['',Validators.required]
    })
    this.id=this.acRouter.snapshot.paramMap.get('id')!;
  }

  ngOnInit(){
    this.url = this.router.url.split('/');
    this.compraServicio.consultarCompra(this.id).subscribe({
      next: data =>{
        if(data!==null){
          this.clienteID=data.ID_Cliente;
          this.titulo='Editar Compra'
          if(this.url[1]==='eliminar-compra') this.titulo='Eliminar Compra'
          this.compraForm.setValue({
            ID_Cliente: '',
            Cantidad: data.Cantidad,
            Nombre_comprador: data.Nombre_comprador,
            Direccion_envio: data.Direccion_envio
          })
        }
      }
    })
  }

  gestionarCompra(){
    this.mostrar1 = false;
    const Compra: Compra={
      ID_Articulo: this.id,
      ID_Cliente: this.compraForm.get('ID_Cliente')?.value,
      Cantidad: this.compraForm.get('Cantidad')?.value,
      Existencias: true,
      Nombre_comprador: this.compraForm.get('Nombre_comprador')?.value,
      Direccion_envio: this.compraForm.get('Direccion_envio')?.value
    }
    this.compraServicio.consultarRol(this.compraForm.get('ID_Cliente')?.value).subscribe({
      next: data => this.rol = data,
      error: ()=>{
        let reloj: Reloj;
        let compra: Compra;
        if(this.titulo==='Eliminar Compra'){
          this.compraServicio.consultarCompra(this.id).subscribe({
            next: data=>{
              compra=data;
              this.compraServicio.consultarReloj(compra.ID_Articulo).subscribe({
                next: data=> reloj=data,
                complete: ()=>{
                  reloj.Cantidad = reloj.Cantidad+compra.Cantidad;
                  this.compraServicio.modificarReloj(compra.ID_Articulo,reloj).subscribe({
                    complete:()=>{
                      this.compraServicio.eliminarCompra(this.id).subscribe({
                        next: () => this.toastr.error('La compra '+this.id+' se elimino','Compra Eliminada',{timeOut:8000}),
                        complete: () => this.router.navigate(['/listar-compras/'+this.clienteID])
                      })
                    }
                  })
                }
              })
            }
          })
        }
        else if(this.titulo==='Editar Compra'){
          this.compraServicio.consultarCompra(this.id).subscribe({
            next: data => Compra.ID_Articulo = data.ID_Articulo,
            complete:()=>{
              Compra.ID_Cliente=this.clienteID;
              this.compraServicio.modificarCompra(this.id, Compra).subscribe({
                error:()=>this.compraForm.reset(),
                complete:()=>{
                  this.toastr.info('Compra '+this.id+' modificada con exito', 'Compra modificada',{timeOut:8000});
                  this.router.navigate(['/listar-compras/'+this.clienteID]);
                }
              })
            }
          })
        }
        else{
          let reloj: Reloj;
          this.compraServicio.consultarReloj(this.id).subscribe({
            next: data =>{
              reloj = data;
              if(Compra.Cantidad>reloj.Cantidad) Compra.Existencias = false;
            },
            complete: () =>{
              reloj.Cantidad = reloj.Cantidad - Compra.Cantidad;
              this.compraServicio.modificarReloj(this.id,reloj).subscribe({
                complete: ()=>{
                  this.compraServicio.crearCompra(Compra).subscribe({
                    next: data=>{
                      this.toastr.success('Compra realizada con exito. ID: '+data._id, 'Compra realizada',{timeOut:8000});
                      this.router.navigate(['/listar-relojes']);
                    }
                  })
                }
              })
            }
          })
        }
      },
      complete: ()=>{
        let reloj: Reloj;
        let compra: Compra;
        if(this.rol==='Cliente'){
          if(this.titulo==='Eliminar Compra'){
            this.compraServicio.consultarCompra(this.id).subscribe({
              next: data=>{
                compra=data;
                this.compraServicio.consultarReloj(compra.ID_Articulo).subscribe({
                  next: data=> reloj=data,
                  complete: ()=>{
                    reloj.Cantidad = reloj.Cantidad+compra.Cantidad;
                    this.compraServicio.modificarReloj(compra.ID_Articulo,reloj).subscribe({
                      complete:()=>{
                        this.compraServicio.eliminarCompra(this.id).subscribe({
                          next: () => this.toastr.error('La compra '+this.id+' se elimino','Compra Eliminada',{timeOut:8000}),
                          complete: () => this.router.navigate(['/listar-compras/'+this.clienteID])
                        })
                      }
                    })
                  }
                })
              }
            })
          }
          else if(this.titulo==='Editar Compra'){
            this.compraServicio.consultarCompra(this.id).subscribe({
              next: data => Compra.ID_Articulo = data.ID_Articulo,
              complete:()=>{
                Compra.ID_Cliente=this.clienteID;
                this.compraServicio.modificarCompra(this.id, Compra).subscribe({
                  error:()=>this.compraForm.reset(),
                  complete:()=>{
                    this.toastr.info('Compra '+this.id+' modificada con exito', 'Compra modificada',{timeOut:8000});
                    this.router.navigate(['/listar-compras/'+this.clienteID]);
                  }
                })
              }
            })
          }
          else{
            let reloj: Reloj;
            this.compraServicio.consultarReloj(this.id).subscribe({
              next: data =>{
                reloj = data;
                if(Compra.Cantidad>reloj.Cantidad) Compra.Existencias = false;
              },
              complete: () =>{
                reloj.Cantidad = reloj.Cantidad - Compra.Cantidad;
                this.compraServicio.modificarReloj(this.id,reloj).subscribe({
                  complete: ()=>{
                    this.compraServicio.crearCompra(Compra).subscribe({
                      next: data=>{
                        this.toastr.success('Compra realizada con exito. ID: '+data._id, 'Compra realizada',{timeOut:8000});
                        this.router.navigate(['/listar-relojes']);
                      }
                    })
                  }
                })
              }
            })
          }
        }
        else{
          this.mostrar1 = true;  
        }
      }
    })
  }
}
