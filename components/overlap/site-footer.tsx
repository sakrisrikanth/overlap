export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-8 text-sm text-muted-foreground md:flex-row md:justify-between md:px-8">
        <p>Made by Srikanth Sakri.</p>
        <a
          href="https://github.com/sakrisrikanth/overlap"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Source code on GitHub
        </a>
        <p>Free to use and remix.</p>
      </div>
    </footer>
  )
}
