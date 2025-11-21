import { Component, OnInit, OnDestroy } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { FormsModule } from '@angular/forms';
import { PhoneService } from '../shared/services/phone.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, ItemCard, FormsModule], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemList implements OnInit, OnDestroy {

  displayPhones: Phone[] = [];
  public searchTerm: string = '';
  private sub: Subscription = new Subscription();

  constructor(private phoneService: PhoneService) { }

  ngOnInit(): void {
    
    this.phoneService.getPhones().subscribe(data => {
        console.log('Дані з of():', data);
    });

    const subscription = this.phoneService.getPhonesStream().subscribe(data => {
      console.log('RxJS потік:', data);
      this.displayPhones = data;
    });
    
    this.sub.add(subscription);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  onSearchChange(): void {
    this.phoneService.searchPhones(this.searchTerm);
  }

  handleDetails(phone: Phone): void {
    console.log('ОБРАНО:', phone);
  }
}