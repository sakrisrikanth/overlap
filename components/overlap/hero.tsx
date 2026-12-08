export function Hero() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-2">
        <span className="flex" aria-hidden="true">
          <span className="size-5 rounded-full bg-foreground" />
          <span className="-ml-2 size-5 rounded-full bg-primary mix-blend-multiply" />
        </span>
        <span className="font-heading text-lg font-semibold tracking-tight">Overlap</span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="flex flex-col gap-4">
          <h1 className="font-heading text-5xl font-semibold leading-none tracking-tight text-balance md:text-7xl">
            One good hour beats five polite emails.
          </h1>
          <p className="text-muted-foreground leading-relaxed text-pretty">
            {"Now on GitHub. See the code and every change I've made."}
          </p>
        </div>
        <div className="flex max-w-sm flex-col gap-3 leading-relaxed md:shrink-0">
          <p>
            Overlap is a meeting planner for teams spread across timezones. Pick a few cities and the page finds the
            one hour when everyone is awake enough to meet.
          </p>
          <p className="text-muted-foreground">Global teams lose hours to bad scheduling.</p>
        </div>
      </div>
    </header>
  )
}
