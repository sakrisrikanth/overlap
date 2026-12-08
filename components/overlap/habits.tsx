const HABITS = [
  'Send invites in the other person\u2019s timezone, not yours.',
  'Rotate the awkward hour. The same person should not always take the early call.',
  'Record it for whoever is asleep.',
  'An empty bar is a sign, not a failure. Write the update and move on.',
]

export function Habits() {
  return (
    <section aria-labelledby="habits-heading" className="flex flex-col gap-6">
      <h2 id="habits-heading" className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
        Good meeting habits
      </h2>
      <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {HABITS.map((habit, index) => (
          <li key={habit} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-semibold text-primary-foreground"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <p className="leading-relaxed text-pretty">{habit}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
