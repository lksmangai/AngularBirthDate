# BirthDateMagicSquare

Builds 4x4 magic squares whose top row is a birth date. Super Magical Squares are listed first, then Magical Squares.

Built with Angular 22 and Angular Material 22. Needs Node.js 22.22 or newer.

```bash
npm install
npm start        # dev server at http://localhost:4200
npm test         # unit tests (Vitest)
npm run build    # production build in dist/
```

- `src/app/magic-square.ts` holds the square calculation and the display order.
- `src/app/app.ts`, `app.html` and `app.css` are the page.
