import { type City, formatMinutes, type Window } from '@/lib/overlap'

type Props = {
  cities: (City & { offset: number })[]
  bestWindow: Window | null
}

export function BestWindow({ cities, bestWindow }: Props) {
  if (!bestWindow) {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-5 md:p-6">
        <p className="font-heading text-xl font-semibold text-balance">
          No shared window today. Try fewer cities or go async.
        </p>
      </div>
    )
  }

  const end = bestWindow.start + bestWindow.length

  return (
    <div role="status" className="flex flex-col gap-4 rounded-2xl bg-primary p-5 text-primary-foreground md:p-6">
      <div className="flex flex-col gap-1">
        <p className="font-heading text-2xl font-semibold tabular-nums text-balance md:text-3xl">
          Best window: {formatMinutes(bestWindow.start)} to {formatMinutes(end)} UTC
        </p>
        <p className="text-sm text-primary-foreground/80">Live times follow daylight saving.</p>
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {cities.map((city) => (
          <li key={city.id} className="flex items-baseline justify-between gap-3 rounded-lg bg-background/40 px-3 py-2">
            <span className="text-sm font-medium">{city.name}</span>
            <span className="text-sm font-semibold tabular-nums">
              {formatMinutes(bestWindow.start + city.offset)} to {formatMinutes(end + city.offset)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
