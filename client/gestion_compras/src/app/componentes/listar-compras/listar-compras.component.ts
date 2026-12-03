import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CompraService } from '../../servicios/compra.service';
import { Compra } from '../../modelos/compra';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-listar-compras',
  standalone: true,
  imports: [RouterModule,CommonModule,ReactiveFormsModule],
  templateUrl: './listar-compras.component.html',
  styleUrl: './listar-compras.component.css'
})
export class ListarComprasComponent {
  busquedaForm: FormGroup;
  listaCompras: Compra[]=[];
  id='';

  constructor(private compraServicio: CompraService,private toastr: ToastrService,private fb: FormBuilder,private acRouter: ActivatedRoute){
    this.busquedaForm = this.fb.group({
      Caracteristica: ['',Validators.required],
      Busqueda: ['',Validators.required]
    })
    this.id=this.acRouter.snapshot.paramMap.get('id')!;
  }

  ngOnInit(){
    this.listadoCompleto();
  }

  listadoCompleto(){
    if(this.id==='Mostrar todas las compras'){
      this.compraServicio.consultarCompras('',this.id).subscribe({
        next: data => this.listaCompras=data
      })
    }
    else{
      this.compraServicio.consultarCompras('ID de Cliente inicial',this.id).subscribe({
        next: data => this.listaCompras=data
      })
    }
  }

  consultarCompras(){
    this.compraServicio.consultarCompras(this.busquedaForm.get('Caracteristica')?.value,this.busquedaForm.get('Busqueda')?.value).subscribe({
      next: data => this.listaCompras = data
    })
  }
}