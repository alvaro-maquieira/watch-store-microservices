import { Routes } from '@angular/router';
import { ListarRelojesComponent } from './componentes/listar-relojes/listar-relojes.component';
import { CrearRelojComponent } from './componentes/crear-reloj/crear-reloj.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
    {path:'listar-relojes', component: ListarRelojesComponent},
    {path:'crear-reloj', component: CrearRelojComponent},
    {path:'editar-reloj/:id', component: CrearRelojComponent},
    {path:'eliminar-reloj/:id', component: CrearRelojComponent},
    {path:'**', redirectTo:'', pathMatch:'full'}
];
