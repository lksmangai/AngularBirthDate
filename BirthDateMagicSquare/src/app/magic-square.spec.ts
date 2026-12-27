import { MagicSquare, magicSquaresFor, topRowFor } from './magic-square';

const LINES = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15], // rows
  [0, 4, 8, 12],
  [1, 5, 9, 13],
  [2, 6, 10, 14],
  [3, 7, 11, 15], // columns
  [0, 5, 10, 15],
  [3, 6, 9, 12], // diagonals
];
const BROKEN_DIAGONALS = [
  [1, 6, 11, 12],
  [2, 7, 8, 13],
  [3, 4, 9, 14],
  [0, 7, 10, 13],
  [1, 4, 11, 14],
  [2, 5, 8, 15],
];
const sum = (square: MagicSquare, line: number[]) =>
  line.reduce((total, index) => total + square.cells[index], 0);

describe('topRowFor', () => {
  const date = new Date(1990, 6, 15);

  it('orders the date as asked', () => {
    expect(topRowFor(date, 'Day First')).toEqual([15, 7, 19, 90]);
    expect(topRowFor(date, 'Month First')).toEqual([7, 15, 19, 90]);
    expect(topRowFor(date, 'Year First')).toEqual([19, 90, 7, 15]);
  });
});

describe('magicSquaresFor', () => {
  const dates = [
    new Date(1990, 6, 15),
    new Date(2026, 11, 27),
    new Date(2001, 0, 1),
    new Date(1985, 10, 30),
  ];

  it('returns squares whose rows, columns and diagonals all add up to the magic sum', () => {
    for (const date of dates) {
      const result = magicSquaresFor(date, 'Day First');
      expect(result.squares.length).toBeGreaterThan(0);
      for (const square of result.squares) {
        for (const line of LINES) {
          expect(sum(square, line)).toBe(result.magicSum);
        }
      }
    }
  });

  it('marks a square super magical when its broken diagonals add up to the magic sum too', () => {
    for (const date of dates) {
      const result = magicSquaresFor(date, 'Day First');
      for (const square of result.squares) {
        const brokenMatch = BROKEN_DIAGONALS.every((line) => sum(square, line) === result.magicSum);
        expect(square.special).toBe(brokenMatch);
      }
    }
  });

  it('lists every super magical square before any magical square', () => {
    for (const date of dates) {
      for (const order of ['Day First', 'Month First', 'Year First'] as const) {
        const result = magicSquaresFor(date, order);
        const firstMagic = result.squares.findIndex((square) => !square.special);
        const lastSuper = result.squares.map((square) => square.special).lastIndexOf(true);
        if (firstMagic >= 0) {
          expect(lastSuper).toBeLessThan(firstMagic);
        }
        expect(result.squares).toEqual([...result.superMagic, ...result.magic]);
      }
    }
  });

  it('counts only squares free of zeros and repeats as magical', () => {
    // 14 April 1901 has clean magical squares, but its super magical squares all contain a zero.
    const result = magicSquaresFor(new Date(1901, 3, 14), 'Day First');
    expect(result.superMagic.length).toBeGreaterThan(0);
    expect(result.superMagic.every((square) => square.zeros > 0)).toBe(true);
    expect(result.cleanSuperCount).toBe(0);
    expect(result.cleanCount).toBe(result.magic.length);
  });

  it('flags a date that repeats a number or contains a zero', () => {
    expect(magicSquaresFor(new Date(2012, 11, 12), 'Day First').topRowRepeats).toBe(true);
    expect(magicSquaresFor(new Date(2000, 2, 10), 'Day First').topRowHasZero).toBe(true);
    const plain = magicSquaresFor(new Date(1990, 6, 16), 'Day First');
    expect(plain.topRowRepeats).toBe(false);
    expect(plain.topRowHasZero).toBe(false);
  });
});
