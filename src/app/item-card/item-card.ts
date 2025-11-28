import { Component, Input } from '@angular/core';
import { Phone } from '../shared/models/phone.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../shared/directives/highlight.directive';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterModule, TruncatePipe, HighlightDirective],
  templateUrl: './item-card.html',
  styleUrl: './item-card.css'
})
export class ItemCard {
  
  @Input() phone!: Phone;
}