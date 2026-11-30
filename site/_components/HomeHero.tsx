'use client'

import { useEffect, useState } from 'react'
import Button from './Button'
import { RiArrowRightLine, RiHeartLine } from 'react-icons/ri'

const STAGGER = [0, 150, 300, 450]

function useMount() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  return mounted
}

function heroStyle(mounted: boolean, delay: number): React.CSSProperties {
  return {
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'none' : 'translateY(1.5rem)',
    transition: `opacity 700ms var(--ease-out), transform 700ms var(--ease-out)`,
    transitionDelay: `${delay}ms`,
  }
}

export default function HomeHero() {
  const mounted = useMount()

  return (
    <section
      className="relative flex min-h-[95vh] items-center justify-center overflow-hidden bg-brand-950"
      aria-label="Mission hero"
    >
      {/* Background photo */}
      <img
        src="/img/hero-school-boys.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: 'center 35%' }}
        fetchPriority="high"
      />

      {/* Navy overlay — keeps headline legible over the photo */}
      <div className="absolute inset-0 bg-brand-950/70" aria-hidden />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, color-mix(in srgb, var(--brand-950) 30%, transparent) 0%, transparent 40%, color-mix(in srgb, var(--brand-950) 60%, transparent) 100%)',
        }}
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center text-white">
        {/* Headline */}
        <h1
          className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          style={heroStyle(mounted, STAGGER[0])}
        >
          Providing Life Assistance
          <br />
          <span className="text-brand-300">Where It Matters Most</span>
        </h1>

        {/* Mission statement */}
        <p
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-brand-100 sm:text-xl"
          style={heroStyle(mounted, STAGGER[1])}
        >
          Supporting widows, orphans, missionaries, and underprivileged communities in Nigeria.
        </p>

        {/* CTAs */}
        <div
          className="flex items-center flex-wrap justify-center gap-4 sm:flex-row"
          style={heroStyle(mounted, STAGGER[2])}
        >
          <Button
            href="/projects"
            variant="donate"
            size="lg"
            className="sm:w-auto"
          >
            <RiHeartLine className="w-5 h-5" aria-hidden />
            Give Now
          </Button>
          <Button
            href="/about"
            variant="ghost"
            size="lg"
            className="sm:w-auto border-white/40 text-white hover:bg-white/10 hover:border-white/60"
          >
            Learn More
            <RiArrowRightLine className="w-5 h-5" aria-hidden />
          </Button>
        </div>

        {/* Trust signal */}
        {/* <p
          className="mt-10 text-xs text-brand-400 tracking-wide uppercase"
          style={heroStyle(mounted, STAGGER[3])}
        >
          Listed on Charity Navigator · EIN 81-3269633
        </p> */}
      </div>
    </section>
  )
}
