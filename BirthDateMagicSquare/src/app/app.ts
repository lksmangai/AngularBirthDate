import { Component, computed, signal } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { DATE_ORDERS, DateOrder, magicSquaresFor } from './magic-square';

/** Background colour of each of the 16 cells, row by row. */
const CELL_COLORS = [
  'lightblue',
  'lightgreen',
  'lightpink',
  '#DDBDF1',
  'lightgreen',
  'lightblue',
  '#DDBDF1',
  'lightpink',
  'lightpink',
  '#DDBDF1',
  'lightblue',
  'lightgreen',
  '#DDBDF1',
  'lightpink',
  'lightgreen',
  'lightblue',
];

@Component({
  imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule, MatRadioModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly orders = DATE_ORDERS;
  protected readonly cellColors = CELL_COLORS;

  /** The chosen date, or null while the field is empty or holds something that is not a date. */
  protected readonly date = signal<Date | null>(new Date());
  protected readonly order = signal<DateOrder>('Day First');
  protected readonly result = computed(() => {
    const date = this.date();
    return date ? magicSquaresFor(date, this.order()) : null;
  });

  /** Super magical squares first, then magical squares. Empty groups are left out. */
  protected readonly groups = computed(() =>
    [
      { title: 'Super Magical Squares', squares: this.result()?.superMagic ?? [] },
      { title: 'Magical Squares', squares: this.result()?.magic ?? [] },
    ].filter((group) => group.squares.length > 0),
  );

  protected dateChanged(date: Date | null): void {
    this.date.set(date);
  }
}
