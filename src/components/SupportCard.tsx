import { Link } from 'react-router-dom'
import type { StateSupport } from '../content/types'

interface SupportCardProps {
  item: StateSupport
}

export function SupportCard({ item }: SupportCardProps) {
  return (
    <Link className="right-card" to={`/apoyo/${item.id}`}>
      <h3 className="right-card__title">{item.title}</h3>
      <p className="right-card__teaser">{item.teaser}</p>
    </Link>
  )
}
