import { Component, inject, signal } from '@angular/core';
import { Product } from '../../../models/products.model';
import { input } from '@angular/core';
import { PrimaryButton } from "../../../components/primary-button/primary-button";
import { Cart } from '../../../services/cart';
@Component({
  selector: 'app-product-card',
  imports: [PrimaryButton],
  template: ` 
  <div class="bg-white shadow-md border rounded-xl p-6 flex flex-col gap-4 relative items-center">
    <img [src]="product().image" class="w-[200px] h-[100px] object-contain" />
    
    <div class="flex flex-col text-center mt-2">
      <span class="font-bold text-lg">{{ product().title }}</span>
      <span class="text-gray-500">{{ product().price }} PLN</span>
      <app-primary-button label="add to cart" class="mt-3" (btnClicked)="cartService.addTooCart(product())" />
    </div>

    <span class="absolute top-2 right-3 text-sm font-bold text-gray-500" 
    [class]="product().stock ? 'text-green-500' : 'text-red-500'">
      @if(product().stock){
        {{product().stock}} left
      }@else {
        Out Of Stock
      }
    </span>
  </div>
    
    `,
  styles: ``,
})
export class ProductCard {

  cartService = inject(Cart); 

  product = input.required<Product>();
  
}
