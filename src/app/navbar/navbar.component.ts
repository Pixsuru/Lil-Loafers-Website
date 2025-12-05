import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  count$: Observable<number>; 

  constructor(private store: Store<{ count: number }>) {
    this.count$ = this.store.select('count');
  }
}
