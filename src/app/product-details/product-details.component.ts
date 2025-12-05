import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  products: Product[] = [
    { 
      id: 1, 
      name: 'Mini Croissant', 
      description: 'Flaky & buttery perfection, these mini croissants are golden brown and filled with just the right amount of buttery goodness, making them a perfect start to your morning.', 
      price: 12.99, 
      image: 'assets/products/croi.jpeg' 
    },
    { 
      id: 2, 
      name: 'Tiny Tart', 
      description: 'Sweet, tangy, and adorable, these tiny tarts are bursting with flavor. A delicate pastry crust is filled with a smooth, tangy fruit filling topped with a hint of sweetness.', 
      price: 13.49, 
      image: 'assets/products/tart.jpeg' 
    },
    { 
      id: 3, 
      name: 'Lil Cinnamon Bun', 
      description: 'Soft, gooey, and full of spice, these mini cinnamon buns are a blend of cinnamon, butter, and sugar, all rolled up and baked to perfection for a warm, indulgent treat.', 
      price: 13.99, 
      image: 'assets/products/cin.jpeg' 
    },
    { 
      id: 4, 
      name: 'Chocolate Eclair', 
      description: 'Creamy and rich with a chocolate glaze, these eclairs are filled with luscious vanilla custard and topped with a glossy, rich layer of dark chocolate – a classic French dessert to die for.', 
      price: 14.49, 
      image: 'assets/products/ec.jpeg' 
    },
    { 
      id: 5, 
      name: 'Vanilla Cupcake', 
      description: 'Light and fluffy with vanilla buttercream, these cupcakes are moist with just the right touch of vanilla. Topped with creamy, smooth buttercream, they make the perfect sweet treat for any occasion.', 
      price: 12.79, 
      image: 'assets/products/cup.jpeg' 
    },
    { 
      id: 6, 
      name: 'Berry Muffin', 
      description: 'Packed with fresh berries and a hint of cinnamon, these muffins are the perfect balance of sweet and tangy. The burst of berries with the warm spice makes them a comforting, wholesome snack.', 
      price: 13.29, 
      image: 'assets/products/blue.jpeg' 
    },
    { 
      id: 7, 
      name: 'Lemon Scone', 
      description: 'Zesty and crumbly with a sweet glaze, these lemon scones offer a perfect balance of tart and sweet. The crumbly texture combined with the citrus zing makes them a delightful morning treat.', 
      price: 12.59, 
      image: 'assets/products/scone.jpeg' 
    },
    { 
      id: 8, 
      name: 'Peach Danish', 
      description: 'Sweet, buttery pastry with a juicy peach filling. This delicate Danish is layered with a delicious peach filling and finished off with a golden, buttery glaze – perfect for a sweet brunch or afternoon snack.', 
      price: 13.69, 
      image: 'assets/products/peach.jpeg' 
    },
    { 
      id: 9, 
      name: 'Almond Croissant', 
      description: 'Flaky, buttery with a sweet almond filling. These croissants are filled with a smooth almond cream and topped with sliced almonds for the perfect combination of crunch and richness in every bite.', 
      price: 13.89, 
      image: 'assets/products/almo.jpeg' 
    },
    { 
      id: 10, 
      name: 'Pumpkin Spice Roll', 
      description: 'Warm, spicy, and perfect for fall. These pumpkin spice rolls are full of cinnamon, nutmeg, and pumpkin flavor, all wrapped up in a soft dough, topped with a cream cheese glaze for extra indulgence.', 
      price: 13.79, 
      image: 'assets/products/pump.jpeg' 
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
  }
}



