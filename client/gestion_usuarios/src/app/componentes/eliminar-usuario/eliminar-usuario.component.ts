import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../servicios/usuario.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-eliminar-usuario',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './eliminar-usuario.component.html',
  styleUrl: './eliminar-usuario.component.css'
})
export class EliminarUsuarioComponent {
  form: FormGroup;

  constructor(private usuarioServicio: UsuarioService,private fb: FormBuilder,private router:Router,private toastr: ToastrService){
    this.form = this.fb.group({
      ID_Usuario:['',Validators.required]
    })
  }

  eliminarUsuario(){
    this.usuarioServicio.eliminarUsuario(this.form.get('ID_Usuario')?.value).subscribe({
      complete: ()=>{
        this.toastr.error('Usuario '+this.form.get('ID_Usuario')?.value+' eliminado correctamente','Usuario Eliminado',{timeOut:8000})
        this.router.navigate(['/']);
      }
    })
  }
}
