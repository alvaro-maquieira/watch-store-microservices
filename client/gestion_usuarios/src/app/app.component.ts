import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UsuarioService } from './servicios/usuario.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gestion_usuarios';
  form: FormGroup;
  mostrar = false;
  consulta = false;

  constructor(private fb: FormBuilder,private usuarioServicio: UsuarioService,private router: Router){
    this.form = this.fb.group({
      ID_Usuario:['',Validators.required]
    })
  }

  consultarRol(){
    this.usuarioServicio.consultarRol(this.form.get('ID_Usuario')?.value).subscribe({
      next: data =>{
        if(data==='Administrador'){
          this.mostrar=false;
          this.consulta = false;
          this.form.reset();
          this.router.navigate(['/listar-usuarios']);
        }
        else{
          this.form.reset();
          this.consulta = true;
        }
      }
    })
  }
}
