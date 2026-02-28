import { Component, OnInit, OnDestroy } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { FormsModule } from '@angular/forms';
import { PhoneService } from '../shared/services/phone.service';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, ItemCard, FormsModule, RouterModule], 
  templateUrl: './item-list.html',
  styleUrl: './item-list.css'
})
export class ItemList implements OnInit {

  phones$: Observable<Phone[]> | undefined;
  public searchTerm: string = '';
  constructor(private phoneService: PhoneService) { }

  ngOnInit(): void {
    this.phones$ = this.phoneService.getPhonesStream();
    this.phoneService.searchPhones(''); 
  }

  

  onSearchChange(): void {
    this.phoneService.searchPhones(this.searchTerm);
  }

}