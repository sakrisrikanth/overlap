import { OverlapPlanner } from '@/components/overlap/overlap-planner'
import { Hero } from '@/components/overlap/hero'
import { Habits } from '@/components/overlap/habits'
import { SiteFooter } from '@/components/overlap/site-footer'

export default function Page() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 py-10 md:gap-24 md:px-8 md:py-16">
        <Hero />
        <OverlapPlanner />
        <Habits />
      </main>
      <SiteFooter />
    </>
  )
}
