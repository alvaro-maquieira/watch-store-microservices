import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CompraService } from './servicios/compra.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'gestion_compras';
  form: FormGroup;
  mostrar = false;
  consulta = false;
  navegar = 0;
  id='';

  constructor(private fb: FormBuilder,private compraServicio: CompraService,private router: Router){
    this.form= this.fb.group({
      ID_Usuario:['']
    })
  }

  consultarRol(){
    this.id=this.form.get('ID_Usuario')?.value;
    this.compraServicio.consultarRol(this.id).subscribe({
      next: data =>{
        if((data==='Cliente')||(this.id==='Mostrar todas las compras')){
          this.mostrar=false;
          this.consulta=false;
          this.form.reset();
          if(this.navegar==1){
            this.router.navigate(['/listar-compras/'+this.id])
          }
          else if(this.navegar==2){
            this.router.navigate(['/listar-relojes'])
          }
        }
        else{
          this.form.reset();
          this.consulta=true;
        }
      },
      error: error=>{
        this.mostrar=false;
        this.consulta=false;
        this.form.reset();
        if(this.navegar==1){
          this.router.navigate(['/listar-compras/'+this.id])
        }
        else if(this.navegar==2){
          this.router.navigate(['/listar-relojes'])
        }
      }
    })
  }
}
