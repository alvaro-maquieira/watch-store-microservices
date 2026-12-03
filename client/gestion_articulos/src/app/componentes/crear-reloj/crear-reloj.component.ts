import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Reloj } from '../../modelos/reloj';
import { ToastrService } from 'ngx-toastr';
import { RelojService } from '../../servicios/reloj.service';

@Component({
  selector: 'app-crear-reloj',
  standalone: true,
  imports: [RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './crear-reloj.component.html',
  styleUrl: './crear-reloj.component.css'
})
export class CrearRelojComponent {
  relojForm: FormGroup;
  titulo = 'Crear Reloj';
  id: String;
  rol='';
  url: string[] = [];
  mostrar=false;
  constructor(private fb:FormBuilder,private router:Router,private toastr: ToastrService,private relojServicio: RelojService,private acRouter: ActivatedRoute){
    this.relojForm = this.fb.group({
      ID_Usuario:[''],
      Marca:['',Validators.required],
      Modelo:['',Validators.required],
      Mecanismo:['',Validators.required],
      Resistencia_al_agua:['',Validators.required],
      Descripcion:['',Validators.required],
      Cantidad:['',Validators.required],
      Precio:['',Validators.required]
    })
    this.id=this.acRouter.snapshot.paramMap.get('id')!;
  }

  ngOnInit(){
    let resistencia;
    this.url = this.router.url.split('/');
    if(this.id!==null){
      this.titulo='Editar Reloj';
      if(this.url[1]==='eliminar-reloj'){
        this.titulo = 'Eliminar Reloj';
      }
      this.relojServicio.consultarReloj(this.id).subscribe({
        next: data =>{
          if(data.Resistencia_al_agua) resistencia = 'Si';
          else resistencia = 'No';
          this.relojForm.setValue({
            ID_Usuario: '',
            Marca: data.Marca,
            Modelo: data.Modelo,
            Mecanismo: data.Mecanismo,
            Resistencia_al_agua: resistencia,
            Descripcion: data.Descripcion,
            Cantidad: data.Cantidad,
            Precio: data.Precio
          })
        }
      })
    }
  }

  gestionarReloj(){
    let resistencia;
    if(this.relojForm.get('Resistencia_al_agua')?.value==='Si') resistencia = true;
    else resistencia = false;
    const Reloj: Reloj = {
      Marca: this.relojForm.get('Marca')?.value,
      Modelo: this.relojForm.get('Modelo')?.value,
      Mecanismo: this.relojForm.get('Mecanismo')?.value,
      Resistencia_al_agua: resistencia,
      Descripcion: this.relojForm.get('Descripcion')?.value,
      Cantidad: this.relojForm.get('Cantidad')?.value,
      Precio: this.relojForm.get('Precio')?.value
    }
    this.relojServicio.consultarRol(this.relojForm.get('ID_Usuario')?.value).subscribe({
      next: data=>this.rol=data,
      error: ()=>{
        if(this.url[1]==='eliminar-reloj'){
          this.relojServicio.eliminarReloj(this.id).subscribe({
            next: () => this.toastr.error('El reloj '+this.id+' se elimino','Reloj Eliminado',{timeOut:8000}),
            complete: () => this.router.navigate(['/listar-relojes'])
          })
        }
        else if(this.id!==null){
          this.relojServicio.modificarReloj(this.id, Reloj).subscribe({
            next: () => {
              this.toastr.info('Se ha editado el reloj: '+this.id, 'Reloj Editado',{timeOut:8000});
              this.router.navigate(['/listar-relojes']);
            },
            error: () => this.relojForm.reset()
          })
        }
        else{
          this.relojServicio.crearReloj(Reloj).subscribe({
            next: data => {
              this.toastr.success('Se ha creado el reloj '+data._id, 'Reloj Creado',{timeOut:8000});
              this.router.navigate(['/']);
            },
            error: () => this.relojForm.reset()
          })
        }
      },
      complete: ()=>{
        if(this.rol==='Administrador'){
          if(this.url[1]==='eliminar-reloj'){
            this.relojServicio.eliminarReloj(this.id).subscribe({
              next: () => this.toastr.error('El reloj '+this.id+' se elimino','Reloj Eliminado',{timeOut:8000}),
              complete: () => this.router.navigate(['/listar-relojes'])
            })
          }
          else if(this.id!==null){
            this.relojServicio.modificarReloj(this.id, Reloj).subscribe({
              next: () => {
                this.toastr.info('Se ha editado el reloj: '+this.id, 'Reloj Editado',{timeOut:8000});
                this.router.navigate(['/listar-relojes']);
              },
              error: () => this.relojForm.reset()
            })
          }
          else{
            this.relojServicio.crearReloj(Reloj).subscribe({
              next: data => {
                this.toastr.success('Se ha creado el reloj '+data._id, 'Reloj Creado',{timeOut:8000});
                this.router.navigate(['/']);
              },
              error: () => this.relojForm.reset()
            })
          }
        }
        else{
          this.mostrar=true;
        }
      }
    })
  }
}
