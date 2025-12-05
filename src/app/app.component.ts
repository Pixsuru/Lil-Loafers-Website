import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { increment, decrement, reset } from './store/counter.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'assignment';
  count$: Observable<number>;
  constructor(private store: Store<{ count: number }>) {
  this.count$ = this.store.select('count');
}

onIncrement() {
  this.store.dispatch(increment());
  }

  onDecrement() {
    this.store.dispatch(decrement());
    }
    onReset() {
    this.store.dispatch(reset());
    }
    }