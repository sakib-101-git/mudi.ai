import type { ISODate } from '../types'

/** The prototype's fixed "today". All countdowns and ageing are computed from it. */
export const DEMO_DATE: ISODate = '2026-12-05'
export const DEMO_TIMEZONE = 'Asia/Dhaka'

function toUTC(iso: ISODate): number {
  const [y, m, d] = iso.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

/** Whole days from `from` to `to` (positive when `to` is later). */
export function daysBetween(from: ISODate, to: ISODate): number {
  return Math.round((toUTC(to) - toUTC(from)) / 86_400_000)
}

export function daysFromDemo(iso: ISODate): number {
  return daysBetween(DEMO_DATE, iso)
}

export function addDays(iso: ISODate, n: number): ISODate {
  return new Date(toUTC(iso) + n * 86_400_000).toISOString().slice(0, 10)
}

export function isoToDate(iso: ISODate): Date {
  return new Date(toUTC(iso))
}

/** Day of week, 0 = Sunday. */
export function weekday(iso: ISODate): number {
  return isoToDate(iso).getUTCDay()
}

export function dayOfMonth(iso: ISODate): number {
  return Number(iso.slice(8, 10))
}
