import type { ReactNode } from 'react'

interface DetailSectionProps {
  title: string
  children: ReactNode
  variant?: 'default' | 'risk' | 'defend'
}

export function DetailSection({
  title,
  children,
  variant = 'default',
}: DetailSectionProps) {
  const className =
    variant === 'risk'
      ? 'detail-section detail-section--risk'
      : variant === 'defend'
        ? 'detail-section detail-section--defend'
        : 'detail-section'

  return (
    <section className={className}>
      <h2 className="detail-section__title">{title}</h2>
      {children}
    </section>
  )
}
