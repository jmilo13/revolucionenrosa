import { Link } from 'react-router-dom'
import type { Right } from '../content/types'

interface RightCardProps {
  right: Right
}

export function RightCard({ right }: RightCardProps) {
  return (
    <Link className="right-card" to={`/derecho/${right.id}`}>
      <h3 className="right-card__title">{right.title}</h3>
      <p className="right-card__teaser">{right.teaser}</p>
    </Link>
  )
}
