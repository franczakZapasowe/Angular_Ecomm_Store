import { Component, inject, signal } from '@angular/core';
import { PrimaryButton } from '../primary-button/primary-button';
import { Cart } from '../../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton, RouterLink],
  template: ` <div class="bg-slate-100 px-4 py-3 shadow-md flex justify-between items-center">  
    <button routerLink="/" class="text-xl">My Store</button>
    <app-primary-button  [label]="'Cart (' + cart.cart().length + ')'" class="ml-4"
    routerLink="/cart"
    />
  </div> 
  `,
  styles: `
  `,
})
export class Header {

  cart = inject(Cart);
 
}
