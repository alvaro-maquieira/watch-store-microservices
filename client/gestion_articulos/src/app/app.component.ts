import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { RelojService } from './servicios/reloj.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gestion_articulos';
  form: FormGroup;
  mostrar = false;
  consulta = false;

  constructor(private fb: FormBuilder,private relojServicio: RelojService,private router: Router){
    this.form = this.fb.group({
      ID_Usuario:['']
    })
  }

  consultarRol(){
    this.relojServicio.consultarRol(this.form.get('ID_Usuario')?.value).subscribe({
      next: data =>{
        if(data==='Administrador'){
          this.mostrar=false;
          this.consulta = false;
          this.form.reset();
          this.router.navigate(['/listar-relojes']);
        }
        else{
          this.form.reset();
          this.consulta = true;
        }
      },
      error: error=>{
        this.mostrar=false;
        this.consulta = false;
        this.form.reset();
        this.router.navigate(['/listar-relojes']);
      }
    })
  }
}
