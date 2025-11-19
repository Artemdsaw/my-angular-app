// 1. Імпортуємо FormsModule
import { Component, OnInit } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';
import { ItemCard } from '../item-card/item-card';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-item-list',
  standalone: true,
  
  imports: [CommonModule, ItemCard, FormsModule], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemList implements OnInit {

 
   allPhones: Phone[] = [
    {
      id: 1,
      brand: 'Apple',
      model: 'iPhone 14 Pro',
      description: 'Флагман від Apple з потужним чіпом A16 Bionic та інноваційним "Dynamic Island".',
      price: 999,
      imageUrl: '/images/iphone-14-pro.png',
      isAvailable: true,
      ram: 6,
      storage: 256
    },
    {
      id: 2,
      brand: 'Samsung',
      model: 'Galaxy S23 Ultra',
      description: 'Преміальний Android-смартфон з неймовірною 200МП камерою та вбудованим стилусом S Pen.',
      price: 899,
      imageUrl: '/images/galaxy-s23-ultra.png',
      isAvailable: false,
      ram: 8,
      storage: 128
    },
    {
      id: 3,
      brand: 'Google',
      model: 'Pixel 7',
      description: 'Смартфон від Google, що працює на чистому Android та пропонує найкращі AI-функції камери.',
      price: 699,
      imageUrl: '/images/pixel-7.png',
      isAvailable: true,
      ram: 8,
      storage: 128
    }
  ];
  
  
  public filteredPhones: Phone[] = [];

  
  public searchTerm: string = '';

  
  constructor() { }

  ngOnInit(): void {
    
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
    
    console.log('ОБРАНО ЕЛЕМЕНТ (подія з дочірнього):', phone);
    
  }
}