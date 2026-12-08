import { AWAKE_END, AWAKE_START, type City, formatLocalTime } from '@/lib/overlap'

type Props = {
  city: City
  now: Date
}

export function CityCard({ city, now }: Props) {
  const time = formatLocalTime(city.timeZone, now)
  const [hours, minutes] = time.split(':').map(Number)
  const localMinutes = hours * 60 + minutes
  const awake = localMinutes >= AWAKE_START && localMinutes < AWAKE_END

  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col">
          <h3 className="font-heading text-lg font-semibold leading-tight">{city.name}</h3>
          <p className="text-sm text-muted-foreground">{city.region}</p>
        </div>
        <span
          className={
            awake
              ? 'rounded-full bg-primary/20 px-2.5 py-1 text-xs font-medium text-foreground'
              : 'rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground'
          }
        >
          {awake ? 'Awake' : 'Asleep'}
        </span>
      </div>
      <p className="font-heading text-4xl font-semibold tabular-nums tracking-tight" suppressHydrationWarning>
        <time suppressHydrationWarning>{time}</time>
      </p>
    </article>
  )
}
