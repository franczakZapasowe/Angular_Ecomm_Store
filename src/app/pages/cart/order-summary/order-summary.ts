import { Component, computed, inject } from '@angular/core';
import { Cart } from '../../../services/cart';
import { PrimaryButton } from "../../../components/primary-button/primary-button";

@Component({
  selector: 'app-order-summary',
  imports: [PrimaryButton],
  template: ` 
    <div class="bg-white shadow-md border rounded-xl p-6 flex flex-col gap-4 relative items-center">
      <h2 class="text-2xl font-bold">Order Summary</h2>
      <div class="flex flex-col text-center mt-2"></div>
      <div class="flex-1">
        <span class="font-bold text-lg">Total Price</span>
        <span class="text-gray-500">{{total()}} PLN</span>
      </div>
      <app-primary-button label="Proced to checkout" class="mt-3" />
    </div>
  
  `,
  styles: ``,
})
export class OrderSummary {
  cartService=inject(Cart);

  total = computed(() => {
    let sum = 0; 
    
    for (const item of this.cartService.cart()) {
      sum += item.price; 
    } 
    
    return sum; 
  });
  
}
