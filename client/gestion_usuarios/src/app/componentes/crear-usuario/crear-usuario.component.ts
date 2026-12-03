import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Usuario } from '../../modelos/usuario';
import { UsuarioService } from '../../servicios/usuario.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-crear-usuario',
  standalone: true,
  imports: [RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './crear-usuario.component.html',
  styleUrl: './crear-usuario.component.css'
})
export class CrearUsuarioComponent {
  form: FormGroup;
  idUsuario: string;
  id: string;
  titulo = 'Crear Usuario';
  mostrarError = false;

  constructor(private toastr: ToastrService, private usuarioServicio: UsuarioService,private fb: FormBuilder,private router:Router,private acRouter: ActivatedRoute){
    this.form = this.fb.group({
      ID_Usuario:[''],
      Rol:['',Validators.required]
    })
    this.idUsuario='';
    this.id=this.acRouter.snapshot.paramMap.get('id')!;
  }

  ngOnInit(){
    if(this.id!==null){
      this.titulo = 'Editar Usuario';
      this.usuarioServicio.consultarRol(this.id).subscribe({
        next: data =>{
          this.form.setValue({
            ID_Usuario: null,
            Rol: String(data)
          })
        }
      })
    }
  }

  crearUsuario(){
    const Usuario: Usuario = {
      Rol: this.form.get('Rol')?.value
    }
    if(this.id!==null){
      this.usuarioServicio.consultarRol(this.form.get('ID_Usuario')?.value).subscribe({
        next: data=>{
          if(data==='Administrador'){
            this.usuarioServicio.modificarUsuario(this.id,Usuario).subscribe({
              next:()=>{
                this.toastr.info('Se ha modificado el rol del usuario '+this.id+' a '+Usuario.Rol,'Usuario editado',{timeOut:8000});
                this.router.navigate(['/listar-usuarios']);
              }
            })
          }
          else{
            this.mostrarError=true;
          }
        }
      })
    }
    else{
      this.usuarioServicio.crearUsuario(Usuario).subscribe({
        next: data =>{
          this.idUsuario = data._id;
          this.toastr.success('Se ha creado el usuario '+data._id+' con el rol de '+data.Rol,'Usuario editado',{timeOut:8000});
        }
      })
    }
  }

  copiarId(){
    navigator.clipboard.writeText(this.idUsuario);
  }
}
