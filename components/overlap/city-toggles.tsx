import { Check } from 'lucide-react'
import type { City } from '@/lib/overlap'
import { cn } from '@/lib/utils'

type Props = {
  cities: City[]
  selectedIds: string[]
  onToggle: (id: string) => void
}

export function CityToggles({ cities, selectedIds, onToggle }: Props) {
  return (
    <div className="flex flex-col gap-3">
    <div role="group" aria-label="Cities" aria-describedby="city-toggle-hint" className="flex flex-wrap gap-2">
      {cities.map((city) => {
        const active = selectedIds.includes(city.id)
        return (
          <button
            key={city.id}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(city.id)}
            className={cn(
              'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              active
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card text-foreground hover:border-foreground/40',
            )}
          >
            {active && <Check className="size-4 text-primary" aria-hidden="true" />}
            {city.name}
          </button>
        )
      })}
    </div>
    <p id="city-toggle-hint" className="text-sm text-muted-foreground">
      Tap a city to add or remove it.
    </p>
    </div>
  )
}
