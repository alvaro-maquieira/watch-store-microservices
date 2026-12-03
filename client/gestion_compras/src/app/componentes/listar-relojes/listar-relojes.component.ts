import { Component } from '@angular/core';
import { Reloj } from '../../modelos/reloj';
import { CompraService } from '../../servicios/compra.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-listar-relojes',
  standalone: true,
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './listar-relojes.component.html',
  styleUrl: './listar-relojes.component.css'
})
export class ListarRelojesComponent {
  busquedaForm: FormGroup;
  listaRelojes: Reloj[]=[]

  constructor(private compraServicio: CompraService,private fb: FormBuilder){
    this.busquedaForm = this.fb.group({
      Caracteristica: ['',Validators.required],
      Busqueda: ['',Validators.required]
    })
  }

  ngOnInit(){
    this.listadoCompleto();
  }

  listadoCompleto(){
    this.compraServicio.consultarRelojes('','').subscribe({
      next: data => this.listaRelojes=data
    })
  }

  consultarRelojes(){
    this.compraServicio.consultarRelojes(this.busquedaForm.get('Caracteristica')?.value,this.busquedaForm.get('Busqueda')?.value).subscribe({
      next: data => this.listaRelojes = data
    })
  }
}
