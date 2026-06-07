import { Component, inject, input } from '@angular/core';
import { ProductsList } from '../../products-list/products-list';
import { Product } from '../../../models/products.model';
import { Button } from "../../../components/button/button";
import { Cart } from '../../../services/cart';

@Component({
  selector: 'app-cart-item',
  imports: [Button],
  template: ` 
  <div class="bg-white shadow-md border rounded-xl p-6 flex flex-col gap-4 relative items-center">

  <img [src]="item().image" class="w-[50px] h-[50px] object-contain" />
  <div class="flex flex-col text-center mt-2">
    <span class="font-bold text-lg">{{item().title}}</span>
    <span class="text-gray-500">{{item().price}} PLN</span>
    <div class="flex-1">
        <app-button label="Remove" (btnClicked)="cartSerive.removeFromCart(item().id)" />
    <div>
  </div>
 

  </div> `,
  styles: ``,
})
export class CartItem {
  cartSerive = inject(Cart)
  item=input.required<Product>();
}
