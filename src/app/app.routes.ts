import { Routes } from '@angular/router';
import { ItemList } from './item-list/item-list';
import { ItemDetails } from './item-details/item-details';
import { ItemForm } from './item-form/item-form';
import { LoginComponent } from './login/login.components'; 
import { authGuard } from './shared/guards/auth.guard';   

export const routes: Routes = [
  
  { path: '', redirectTo: 'items', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'items', component: ItemList },
  
  { 
    path: 'items/add', 
    component: ItemForm,
    canActivate: [authGuard] 
  },
  
  { path: 'items/:id', component: ItemDetails }
  
];
