import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css'
})
export class ItemCard {
  
  @Input() phone!: Phone; 


  @Output() select = new EventEmitter<Phone>();

 
  onDetailsClick(): void {
    console.log('Клік "Детальніше" в дочірньому компоненті!');
    
    this.select.emit(this.phone);
  }
}