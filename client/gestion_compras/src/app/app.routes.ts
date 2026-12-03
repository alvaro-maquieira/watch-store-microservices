import { Routes } from '@angular/router';
import { ListarComprasComponent } from './componentes/listar-compras/listar-compras.component';
import { CrearCompraComponent } from './componentes/crear-compra/crear-compra.component';
import { ListarRelojesComponent } from './componentes/listar-relojes/listar-relojes.component';

export const routes: Routes = [
    {path:'listar-relojes',component: ListarRelojesComponent},
    {path:'listar-compras/:id',component: ListarComprasComponent},
    {path:'crear-compra/:id', component: CrearCompraComponent},
    {path:'editar-compra/:id', component: CrearCompraComponent},
    {path:'eliminar-compra/:id', component: CrearCompraComponent},
    {path:'**',redirectTo:'',pathMatch:'full'}
];
