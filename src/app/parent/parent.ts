import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ChildComponent } from '../child/child';
import { Product, ProductService } from '../services/product';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class ParentComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = [...data];
      this.cdr.detectChanges();
    });
  }

  handleClicked(product: Product): void {
    console.log('არჩეული პროდუქტი', product);
  }
}