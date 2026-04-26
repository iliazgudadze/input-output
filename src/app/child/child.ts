import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../services/product';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class ChildComponent {
  @Input() products: Product[] = [];
  @Output() clicked = new EventEmitter<Product>();

  selectProduct(product: Product): void {
    this.clicked.emit(product);
  }
}