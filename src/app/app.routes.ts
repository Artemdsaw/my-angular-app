import { Routes } from '@angular/router';
import { ItemList } from './item-list/item-list';
import { ItemDetails } from './item-details/item-details';
import { ItemForm } from './item-form/item-form';
export const routes: Routes = [
  
  { path: '', redirectTo: 'items', pathMatch: 'full' },
  { path: 'items', component: ItemList },
  
  { path: 'items/add', component: ItemForm },
  { path: 'items/:id', component: ItemDetails }
  
];
