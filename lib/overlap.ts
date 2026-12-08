export type City = {
  id: string
  name: string
  region: string
  timeZone: string
}

export const CITIES: City[] = [
  { id: 'new-york', name: 'New York', region: 'North America', timeZone: 'America/New_York' },
  { id: 'san-francisco', name: 'San Francisco', region: 'North America', timeZone: 'America/Los_Angeles' },
  { id: 'london', name: 'London', region: 'Europe', timeZone: 'Europe/London' },
  { id: 'berlin', name: 'Berlin', region: 'Europe', timeZone: 'Europe/Berlin' },
  { id: 'dubai', name: 'Dubai', region: 'Middle East', timeZone: 'Asia/Dubai' },
  { id: 'bengaluru', name: 'Bengaluru', region: 'South Asia', timeZone: 'Asia/Kolkata' },
  { id: 'singapore', name: 'Singapore', region: 'Southeast Asia', timeZone: 'Asia/Singapore' },
  { id: 'tokyo', name: 'Tokyo', region: 'East Asia', timeZone: 'Asia/Tokyo' },
]

export const DEFAULT_SELECTED = ['new-york', 'london', 'bengaluru']

export const DAY_MINUTES = 24 * 60
export const AWAKE_START = 8 * 60
export const AWAKE_END = 22 * 60
const SLOT_MINUTES = 15
const SLOT_COUNT = DAY_MINUTES / SLOT_MINUTES

export type Segment = { start: number; end: number }
export type Window = { start: number; length: number }

const mod = (value: number, base: number) => ((value % base) + base) % base
const pad = (value: number) => String(value).padStart(2, '0')

export function getOffsetMinutes(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value ?? 0)
  const localAsUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'))
  const utcMinute = Math.floor(date.getTime() / 60000) * 60000
  return Math.round((localAsUtc - utcMinute) / 60000)
}

export function formatLocalTime(timeZone: string, date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date)
}

export function formatMinutes(minutes: number): string {
  const value = mod(minutes, DAY_MINUTES)
  return `${pad(Math.floor(value / 60))}:${pad(value % 60)}`
}

export function splitAcrossMidnight(start: number, length: number): Segment[] {
  const from = mod(start, DAY_MINUTES)
  const to = from + length
  if (to <= DAY_MINUTES) return [{ start: from, end: to }]
  return [
    { start: from, end: DAY_MINUTES },
    { start: 0, end: to - DAY_MINUTES },
  ]
}

export function awakeSegmentsUtc(offset: number): Segment[] {
  return splitAcrossMidnight(AWAKE_START - offset, AWAKE_END - AWAKE_START)
}

export function findBestWindow(offsets: number[]): Window | null {
  if (offsets.length === 0) return null

  const awake = Array.from({ length: SLOT_COUNT }, (_, slot) =>
    offsets.every((offset) => {
      const local = mod(slot * SLOT_MINUTES + offset, DAY_MINUTES)
      return local >= AWAKE_START && local + SLOT_MINUTES <= AWAKE_END
    }),
  )

  const firstAsleep = awake.indexOf(false)
  if (firstAsleep === -1) return { start: 0, length: DAY_MINUTES }

  let best: Window | null = null
  let runStart = -1
  for (let step = 1; step <= SLOT_COUNT; step++) {
    const slot = (firstAsleep + step) % SLOT_COUNT
    if (awake[slot]) {
      if (runStart === -1) runStart = firstAsleep + step
    } else if (runStart !== -1) {
      const length = (firstAsleep + step - runStart) * SLOT_MINUTES
      if (!best || length > best.length) best = { start: mod(runStart * SLOT_MINUTES, DAY_MINUTES), length }
      runStart = -1
    }
  }
  return best
}
