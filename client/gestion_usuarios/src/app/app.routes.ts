import { Routes } from '@angular/router';
import { ListarUsuariosComponent } from './componentes/listar-usuarios/listar-usuarios.component';
import { CrearUsuarioComponent } from './componentes/crear-usuario/crear-usuario.component';
import { EliminarUsuarioComponent } from './componentes/eliminar-usuario/eliminar-usuario.component';

export const routes: Routes = [
    {path:'listar-usuarios', component: ListarUsuariosComponent},
    {path:'crear-usuario', component: CrearUsuarioComponent},
    {path:'editar-usuario/:id', component: CrearUsuarioComponent},
    {path:'eliminar-usuario', component: EliminarUsuarioComponent},
    {path:'**',redirectTo:'',pathMatch:'full'}
];
