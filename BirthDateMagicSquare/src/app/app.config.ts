import { ApplicationConfig, Injectable, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  DateAdapter,
  MatDateFormats,
  NativeDateAdapter,
  provideNativeDateAdapter,
} from '@angular/material/core';

/** Shows dates the long way, for example "December 27, 2026". */
const LONG_DATE_FORMATS: MatDateFormats = {
  parse: { dateInput: null },
  display: {
    dateInput: { year: 'numeric', month: 'long', day: 'numeric' },
    monthYearLabel: { year: 'numeric', month: 'short' },
    dateA11yLabel: { year: 'numeric', month: 'long', day: 'numeric' },
    monthYearA11yLabel: { year: 'numeric', month: 'long' },
  },
};

/**
 * The stock adapter reads a typed "1990-07-15" as midnight UTC, which is the day
 * before in time zones behind UTC. This reads it as that calendar day locally.
 */
@Injectable()
export class LocalDateAdapter extends NativeDateAdapter {
  override parse(value: unknown, parseFormat?: unknown): Date | null {
    const iso =
      typeof value === 'string' ? /^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/.exec(value) : null;
    if (iso) {
      const [year, month, day] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
      const date = new Date(year, month - 1, day);
      date.setFullYear(year);
      const real = date.getMonth() === month - 1 && date.getDate() === day;
      return real ? date : this.invalid();
    }
    return super.parse(value, parseFormat);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(LONG_DATE_FORMATS),
    { provide: DateAdapter, useClass: LocalDateAdapter },
  ],
};
