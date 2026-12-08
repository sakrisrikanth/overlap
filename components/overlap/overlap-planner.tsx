'use client'

import { useEffect, useMemo, useState } from 'react'
import { CITIES, DEFAULT_SELECTED, findBestWindow, getOffsetMinutes } from '@/lib/overlap'
import { CityToggles } from './city-toggles'
import { CityCard } from './city-card'
import { OverlapBar } from './overlap-bar'
import { BestWindow } from './best-window'

function useMinuteClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    const tick = () => setNow(new Date())
    tick()
    const untilNextMinute = 60000 - (Date.now() % 60000)
    const timeout = setTimeout(() => {
      tick()
      interval = setInterval(tick, 60000)
    }, untilNextMinute)
    return () => {
      clearTimeout(timeout)
      if (interval) clearInterval(interval)
    }
  }, [])

  return now
}

export function OverlapPlanner() {
  const now = useMinuteClock()
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED)

  const selected = useMemo(
    () =>
      CITIES.filter((city) => selectedIds.includes(city.id)).map((city) => ({
        ...city,
        offset: getOffsetMinutes(city.timeZone, now),
      })),
    [selectedIds, now],
  )

  const bestWindow = useMemo(() => findBestWindow(selected.map((c) => c.offset)), [selected])

  const toggle = (id: string) =>
    setSelectedIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))

  const nowUtcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes()

  return (
    <section aria-labelledby="planner-heading" className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h2 id="planner-heading" className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Pick your cities
        </h2>
        <CityToggles cities={CITIES} selectedIds={selectedIds} onToggle={toggle} />
      </div>

      {selected.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {selected.map((city) => (
            <li key={city.id}>
              <CityCard city={city} now={now} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-border px-5 py-6 text-muted-foreground">
          Pick a city to start.
        </p>
      )}

      <OverlapBar cities={selected} bestWindow={bestWindow} nowUtcMinutes={nowUtcMinutes} />

      {selected.length > 0 && <BestWindow cities={selected} bestWindow={bestWindow} />}
    </section>
  )
}
