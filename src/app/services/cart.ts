import { Injectable,signal } from '@angular/core';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class Cart {

  cart = signal<Product[]>([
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
  ]);

  addTooCart(product: Product){
    this.cart.set([...this.cart(), product]);
  }

  removeFromCart(ID: number){
    this.cart.set(this.cart().filter(item => item.id !== ID));
  }
  constructor() { }
}
