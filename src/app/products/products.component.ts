import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { increment } from '../store/counter.actions';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  products: Product[] = [
    { id: 1, name: 'Mini Croissant', description: 'Flaky & buttery perfection', price: 12.99, image: 'assets/products/croi.jpeg' },
  { id: 2, name: 'Tiny Tart', description: 'Sweet, tangy, and adorable', price: 13.49, image: 'assets/products/tart.jpeg' },
  { id: 3, name: 'Lil Cinnamon Bun', description: 'Soft, gooey, and full of spice', price: 13.99, image: 'assets/products/cin.jpeg' },
  { id: 4, name: 'Chocolate Eclair', description: 'Creamy and rich with a chocolate glaze', price: 14.49, image: 'assets/products/ec.jpeg' },
  { id: 5, name: 'Vanilla Cupcake', description: 'Light and fluffy with vanilla buttercream', price: 12.79, image: 'assets/products/cup.jpeg' },
  { id: 6, name: 'Berry Muffin', description: 'Packed with fresh berries and a hint of cinnamon', price: 3.29, image: 'assets/products/blue.jpeg' },
  { id: 7, name: 'Lemon Scone', description: 'Zesty and crumbly with a sweet glaze', price: 12.59, image: 'assets/products/scone.jpeg' },
  { id: 8, name: 'Peach Danish', description: 'Sweet, buttery pastry with a juicy peach filling', price: 31.69, image: 'assets/products/peach.jpeg' },
  { id: 9, name: 'Almond Croissant', description: 'Flaky, buttery with a sweet almond filling', price: 13.89, image: 'assets/products/almo.jpeg' },
  { id: 10, name: 'Pumpkin Spice Roll', description: 'Warm, spicy, and perfect for fall', price: 13.79, image: 'assets/products/pump.jpeg' }
];


  constructor(private store: Store<{ count: number }>) {}

  addToCart() {
    this.store.dispatch(increment()); 
  }
}
