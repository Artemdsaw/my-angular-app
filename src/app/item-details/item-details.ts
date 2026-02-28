import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; 
import { PhoneService } from '../shared/services/phone.service';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './item-details.html',
  styleUrl: './item-details.css'
})
export class ItemDetails implements OnInit {

  phone: Phone | undefined;

  constructor(
    private route: ActivatedRoute, 
    private phoneService: PhoneService 
  ) { }

  ngOnInit(): void {
    
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
    
      this.phoneService.getPhoneById(id).subscribe(data => {
        this.phone = data;
      });
    }
  }
}