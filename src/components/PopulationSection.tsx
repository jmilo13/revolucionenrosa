import type { Population } from '../content/types'
import { getRightById } from '../content'
import { RightCard } from './RightCard'

interface PopulationSectionProps {
  population: Population
}

export function PopulationSection({ population }: PopulationSectionProps) {
  return (
    <section className="population-section">
      <h2 className="population-section__title">{population.label}</h2>
      {population.rightIds.map((id) => {
        const right = getRightById(id)
        if (!right) return null
        return <RightCard key={id} right={right} />
      })}
    </section>
  )
}
