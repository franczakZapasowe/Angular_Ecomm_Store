import { Component, signal } from '@angular/core';
import { Product } from '../../models/products.model';
import { ProductCard } from "../product-list/product-card/product-card";

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  template: ` 
    <div class="p-8 grid grid-cols-2 gap-4">
      @for (product of products(); track product.id) {
      <app-product-card [product]="product" />
      }
    </div>
  
  
  `,
  styles: ``,
})
export class ProductsList {

  products = signal<Product[]>([
    {
      id: 1,
      title: 'Zdalnie Sterowany Samochód Wyścigowy',
      price: 149.99,
      image: 'https://loremflickr.com/400/400/toy?lock=1',
      stock: 10,
    },
    {
      id: 2,
      title: 'Zestaw Edukacyjnych Klocków Drewnianych',
      price: 89.50,
      image: 'https://loremflickr.com/400/400/toy?lock=2',
      stock: 0,
    },
    {
      id: 3,
      title: 'Interaktywny Pluszowy Miś',
      price: 119.00,
      image: 'https://loremflickr.com/400/400/toy?lock=3',
      stock: 25,
    },
    {
      id: 4,
      title: 'Robot do Nauki Programowania',
      price: 299.99,
      image: 'https://loremflickr.com/400/400/toy?lock=4',
      stock: 5,
    }
  ]);
}
