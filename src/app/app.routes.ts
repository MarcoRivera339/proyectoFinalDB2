import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { FormProductosComponent } from './components/form-productos/form-productos.component';
import { EditarProductoComponent } from './components/editar-producto/editar-producto.component';
import { FormUserComponent } from './components/form-user/form-user.component';
import { UsuariosComponent } from './pages/usuarios/usuarios.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { EditarUsuarioComponent } from './components/editar-usuario/editar-usuario.component';
import { FacturasComponent } from './pages/facturas/facturas.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'facturas', component: FacturasComponent },
  { path: 'crear-producto', component: FormProductosComponent },
  { path: 'crear-usuario', component: FormUserComponent},
  { path: 'editarProducto/:id', component: EditarProductoComponent },
  { path: 'editarCliente/:id', component: EditarUsuarioComponent },

  { path: '**', redirectTo: '' }
];