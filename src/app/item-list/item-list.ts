import { Component, OnInit } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { FormsModule } from '@angular/forms';
import { PhoneService } from '../shared/services/phone.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, ItemCard, FormsModule], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemList implements OnInit {

  
   allPhones: Phone[] = [];
  public filteredPhones: Phone[] = [];
  public searchTerm: string = '';

  
  constructor(private phoneService: PhoneService) { }

  ngOnInit(): void {
    this.allPhones = this.phoneService.getPhones();
    this.filteredPhones = this.allPhones;
  }

  onSearchChange(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredPhones = this.allPhones.filter(phone => 
      phone.model.toLowerCase().includes(term) ||
      phone.brand.toLowerCase().includes(term)
    );
  }

  handleDetails(phone: Phone): void {
    console.log('ОБРАНО ЕЛЕМЕНТ:', phone);
  }
}