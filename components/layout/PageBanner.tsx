import type { ReactNode } from 'react'

interface PageBannerProps {
  title:     string
  subtitle?: string
  right?:    ReactNode   // optional right-side element (count, status text)
}

// Shared page header (Practice / Review / Guide): title, optional subtitle and
// an optional right-aligned slot, closed by a hairline. Flat, no fill.
export default function PageBanner({ title, subtitle, right }: PageBannerProps) {
  return (
    <div className="border-b border-stone-200 pb-4 mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div>
        <h1 className="font-display font-semibold text-2xl text-stone-900 tracking-tight lg:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-stone-600 mt-1">{subtitle}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  )
}
