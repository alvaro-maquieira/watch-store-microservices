import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RelojService } from '../../servicios/reloj.service';
import { Reloj } from '../../modelos/reloj';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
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
  listaRelojes: Reloj[] = [];

  constructor(private relojServicio: RelojService,private toastr: ToastrService,private fb: FormBuilder){
    this.busquedaForm = this.fb.group({
      Caracteristica: ['',Validators.required],
      Busqueda: ['',Validators.required]
    })
  }

  ngOnInit():void{
    this.listadoCompleto();
  }

  listadoCompleto(){
    this.relojServicio.consultarRelojes('','').subscribe({
      next: data =>this.listaRelojes=data,
      error: error => console.log(error)
    })
  }

  consultarRelojes(){
    this.relojServicio.consultarRelojes(this.busquedaForm.get('Caracteristica')?.value,this.busquedaForm.get('Busqueda')?.value).subscribe({
      next: data => this.listaRelojes=data,
      error: error => console.log(error)
    })
  }
}