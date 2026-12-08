import {
  awakeSegmentsUtc,
  type City,
  DAY_MINUTES,
  formatMinutes,
  type Segment,
  splitAcrossMidnight,
  type Window,
} from '@/lib/overlap'

type CityWithOffset = City & { offset: number }

type Props = {
  cities: CityWithOffset[]
  bestWindow: Window | null
  nowUtcMinutes: number
}

const TICKS = [0, 3, 6, 9, 12, 15, 18, 21, 24]

const toPercent = (minutes: number) => `${(minutes / DAY_MINUTES) * 100}%`

function Band({ segment, className }: { segment: Segment; className: string }) {
  return (
    <span
      className={`absolute inset-y-0 ${className}`}
      style={{ left: toPercent(segment.start), width: toPercent(segment.end - segment.start) }}
    />
  )
}

function Row({ label, sublabel, children }: { label: string; sublabel?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-4">
      <div className="flex items-baseline gap-2 md:w-36 md:shrink-0 md:flex-col md:items-start md:gap-0">
        <span className="text-sm font-semibold">{label}</span>
        {sublabel && <span className="text-xs text-muted-foreground">{sublabel}</span>}
      </div>
      <div className="relative h-8 w-full overflow-hidden md:flex-1 rounded-md bg-muted">{children}</div>
    </div>
  )
}

export function OverlapBar({ cities, bestWindow, nowUtcMinutes }: Props) {
  const windowSegments = bestWindow ? splitAcrossMidnight(bestWindow.start, bestWindow.length) : []

  return (
    <figure className="flex flex-col gap-5 rounded-3xl bg-foreground p-5 text-background md:p-8">
      <figcaption className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <span className="font-heading text-xl font-semibold">The day in UTC</span>
        <span className="text-sm text-background/70">Shaded bands show awake hours, 8:00 to 22:00 local time</span>
      </figcaption>

      <div className="relative flex flex-col gap-3 rounded-2xl bg-card p-4 text-card-foreground md:p-5">
        {cities.length === 0 && <p className="text-sm text-muted-foreground">No cities selected.</p>}

        {cities.map((city) => (
          <Row key={city.id} label={city.name} sublabel={`UTC${formatOffset(city.offset)}`}>
            {awakeSegmentsUtc(city.offset).map((segment, i) => (
              <Band key={i} segment={segment} className="bg-foreground/80" />
            ))}
            {windowSegments.map((segment, i) => (
              <Band key={`w${i}`} segment={segment} className="bg-primary/90" />
            ))}
          </Row>
        ))}

        {cities.length > 0 && (
          <Row label="Best window">
            {windowSegments.length > 0 ? (
              windowSegments.map((segment, i) => (
                <Band key={i} segment={segment} className="bg-primary" />
              ))
            ) : (
              <span className="absolute inset-0 flex items-center px-3 text-xs text-muted-foreground">
                No shared hours
              </span>
            )}
          </Row>
        )}

        <div className="flex flex-col md:flex-row md:gap-4">
          <span className="hidden md:block md:w-36 md:shrink-0" aria-hidden="true" />
          <div className="relative h-5 w-full md:flex-1" aria-hidden="true">
            {TICKS.map((hour) => (
              <span
                key={hour}
                className="absolute top-0 -translate-x-1/2 text-xs tabular-nums text-muted-foreground first:translate-x-0 last:-translate-x-full [&:nth-child(even)]:hidden sm:[&:nth-child(even)]:inline"
                style={{ left: toPercent(hour * 60) }}
              >
                {String(hour).padStart(2, '0')}
              </span>
            ))}
          </div>
        </div>

        {cities.length > 0 && (
          <div className="pointer-events-none absolute inset-y-4 right-4 left-4 flex md:inset-y-5 md:right-5 md:left-5 md:gap-4">
            <span className="hidden md:block md:w-36 md:shrink-0" />
            <div className="relative flex-1">
              <span
                className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-destructive"
                style={{ left: toPercent(nowUtcMinutes) }}
                suppressHydrationWarning
              >
                <span className="sr-only">Now: {formatMinutes(nowUtcMinutes)} UTC</span>
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-background/80">
        <Legend swatch="bg-foreground/80 ring-1 ring-background/70" label="Awake" />
        <Legend swatch="bg-primary" label="Best window" />
        <Legend swatch="bg-destructive" label={`Now, ${formatMinutes(nowUtcMinutes)} UTC`} />
      </div>
    </figure>
  )
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2" suppressHydrationWarning>
      <span className={`size-3 rounded-sm ${swatch}`} aria-hidden="true" />
      {label}
    </span>
  )
}

function formatOffset(offset: number) {
  const sign = offset >= 0 ? '+' : '-'
  const abs = Math.abs(offset)
  const h = Math.floor(abs / 60)
  const m = abs % 60
  return m ? `${sign}${h}:${String(m).padStart(2, '0')}` : `${sign}${h}`
}
