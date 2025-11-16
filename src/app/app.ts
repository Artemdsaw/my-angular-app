import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layout } from './layout/layout';
import { ItemList } from './item-list/item-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Layout,ItemList], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}

