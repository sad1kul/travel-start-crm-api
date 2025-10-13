import { DateTime } from 'luxon';

export const toIsoString = (dateTime: DateTime): string =>
  dateTime.toISO({ suppressMilliseconds: true }) ??
  dateTime.toUTC().toISO({ suppressMilliseconds: true }) ??
  new Date().toISOString();
