/**
 * Birth-date magic squares.
 *
 * The top row of a 4x4 square is fixed by the date (for example 27 | 12 | 20 | 26).
 * Two free cells (e, f) then determine every other cell so that all rows, columns
 * and both diagonals add up to the same total:
 *
 *      a    b    c    d
 *      e    n1   n2   n3
 *      f    n4   n5   n6
 *      n7   n8   n9   n10
 *
 * The four corner 2x2 blocks, the centre 2x2 block and the four corners add up to it as
 * well. A square is "super magical" when the broken diagonals do too (for example
 * b + n2 + n6 + n7), which makes every 2x2 block in the square add up to the total.
 */

export const DATE_ORDERS = ['Day First', 'Month First', 'Year First'] as const;
export type DateOrder = (typeof DATE_ORDERS)[number];

export interface MagicSquare {
  /** The 16 cells, row by row. */
  cells: number[];
  /** True for a super magical square. */
  special: boolean;
  /** How many of the 12 computed cells are zero. */
  zeros: number;
  /** How many of the 12 computed cells repeat another number in the square. */
  repetition: number;
}

export interface MagicSquareResult {
  /** The four numbers of the top row. */
  topRow: [number, number, number, number];
  /** What every row, column and diagonal adds up to. */
  magicSum: number;
  /** Squares to show, super magical ones first. Same as [...superMagic, ...magic]. */
  squares: MagicSquare[];
  superMagic: MagicSquare[];
  magic: MagicSquare[];
  /** Fewest repetitions found in any candidate square. */
  minRepetition: number;
  /** Fewest zeros among the candidates with the fewest repetitions. */
  minZeros: number;
  /** Shown squares with no zero and no repeated number among their computed cells. */
  cleanCount: number;
  /** How many of those are super magical. */
  cleanSuperCount: number;
  /** True when the date itself repeats a number, so every square repeats it too. */
  topRowRepeats: boolean;
  /** True when the date itself contains a zero (for example the year 2000). */
  topRowHasZero: boolean;
}

/** Splits a date into the top row of the square. */
export function topRowFor(date: Date, order: DateOrder): [number, number, number, number] {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const century = Math.floor(date.getFullYear() / 100);
  const year = date.getFullYear() % 100;

  switch (order) {
    case 'Day First':
      return [day, month, century, year];
    case 'Month First':
      return [month, day, century, year];
    case 'Year First':
      return [century, year, month, day];
  }
}

/** Every square with no negative cells that can be built on the given top row. */
export function candidateSquares(a: number, b: number, c: number, d: number): MagicSquare[] {
  const candidates: MagicSquare[] = [];
  const maxF = Math.min(a + b, b + d);

  for (let e = 0; e <= c + d; e++) {
    for (let f = 0; f <= maxF; f++) {
      const n = [
        c + d - e,
        -b - d + e + 2 * f,
        a + 2 * b + d - e - 2 * f,
        a + b - f,
        b + d - f,
        -b + c + f,
        b + c + d - e - f,
        -b + e + f,
        a + b + d - e - f,
        -d + e + f,
      ];
      if (n.some((value) => value < 0)) {
        continue;
      }

      const zeros = [e, f, ...n].filter((value) => value === 0).length;

      // A computed cell counts as repeated when it matches the date row, the two
      // free cells, or a cell that comes after it.
      const date = [a, b, c, d];
      let repetition = 0;
      if (date.includes(e)) repetition++;
      if (date.includes(f) || f === e) repetition++;
      const fixed = [...date, e, f];
      n.forEach((value, i) => {
        if (fixed.includes(value) || n.includes(value, i + 1)) repetition++;
      });

      candidates.push({
        cells: [a, b, c, d, e, n[0], n[1], n[2], f, n[3], n[4], n[5], n[6], n[7], n[8], n[9]],
        special: 2 * f === a + b - c + d,
        zeros,
        repetition,
      });
    }
  }
  return candidates;
}

/** Super magical squares first, then magical squares; cleanest squares first within each. */
export function compareSquares(x: MagicSquare, y: MagicSquare): number {
  return Number(y.special) - Number(x.special) || x.repetition - y.repetition || x.zeros - y.zeros;
}

const isClean = (square: MagicSquare) => square.repetition === 0 && square.zeros === 0;

/** Finds the squares worth showing for a date and puts them in display order. */
export function magicSquaresFor(date: Date, order: DateOrder): MagicSquareResult {
  const topRow = topRowFor(date, order);
  const candidates = candidateSquares(...topRow);
  const specials = candidates.filter((square) => square.special);

  const least = (squares: MagicSquare[], key: 'repetition' | 'zeros') =>
    squares.reduce((min, square) => Math.min(min, square[key]), 16);

  const minRepetition = least(candidates, 'repetition');
  const minZeros = least(
    candidates.filter((square) => square.repetition === minRepetition),
    'zeros',
  );
  const specialRepetition = least(specials, 'repetition');
  const specialZeros = least(
    specials.filter((square) => square.repetition === specialRepetition),
    'zeros',
  );

  const squares = candidates
    .filter(
      (square) =>
        (square.repetition === minRepetition && square.zeros === minZeros) ||
        (square.special && square.repetition === 0 && square.zeros === specialZeros),
    )
    .sort(compareSquares);

  return {
    topRow,
    magicSum: topRow[0] + topRow[1] + topRow[2] + topRow[3],
    squares,
    superMagic: squares.filter((square) => square.special),
    magic: squares.filter((square) => !square.special),
    minRepetition,
    minZeros,
    cleanCount: squares.filter(isClean).length,
    cleanSuperCount: squares.filter((square) => square.special && isClean(square)).length,
    topRowRepeats: new Set(topRow).size < topRow.length,
    topRowHasZero: topRow.includes(0),
  };
}
