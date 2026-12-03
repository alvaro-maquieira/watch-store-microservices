import { Component } from '@angular/core';
import { Usuario } from '../../modelos/usuario';
import { UsuarioService } from '../../servicios/usuario.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-listar-usuarios',
  standalone: true,
  imports: [CommonModule,RouterModule,ReactiveFormsModule],
  templateUrl: './listar-usuarios.component.html',
  styleUrl: './listar-usuarios.component.css'
})
export class ListarUsuariosComponent {
  listaUsuarios: Usuario[] = [];
  form: FormGroup;

  constructor(private usuarioServicio: UsuarioService,private fb: FormBuilder){
    this.form = this.fb.group({
      Caracteristica:['',Validators.required],
      Busqueda:['',Validators.required]
    })
  }

  ngOnInit(){
    this.listadoCompleto();
  }

  listadoCompleto(){
    this.usuarioServicio.consultarUsuarios('','').subscribe({
      next: data =>this.listaUsuarios=data
    })
  }

  consultarUsuarios(){
    this.usuarioServicio.consultarUsuarios(this.form.get('Caracteristica')?.value,this.form.get('Busqueda')?.value).subscribe({
      next: data =>this.listaUsuarios=data
    })
  }
}
