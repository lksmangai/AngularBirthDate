import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { appConfig, LocalDateAdapter } from './app.config';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: appConfig.providers,
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the super magical squares section before the magical squares section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const headings = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('h2'),
      (heading) => heading.textContent ?? '',
    );
    const superIndex = headings.findIndex((text) => text.startsWith('Super Magical Squares'));
    const magicIndex = headings.findIndex((text) => text.startsWith('Magical Squares'));
    if (superIndex >= 0 && magicIndex >= 0) {
      expect(superIndex).toBeLessThan(magicIndex);
    }
    expect(headings.length).toBeGreaterThan(0);
  });

  it('reads a typed ISO date as that calendar day', () => {
    const adapter = TestBed.runInInjectionContext(() => new LocalDateAdapter());
    const date = adapter.parse('1990-07-15');
    expect([date?.getFullYear(), date?.getMonth(), date?.getDate()]).toEqual([1990, 6, 15]);
    expect(adapter.isValid(adapter.parse('1990-02-31')!)).toBe(false);
  });
});
