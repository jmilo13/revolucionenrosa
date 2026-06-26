import { Link } from 'react-router-dom'
import { getStateSupportById } from '../content/stateSupport'

interface RelatedSupportCalloutProps {
  supportIds: string[]
}

export function RelatedSupportCallout({ supportIds }: RelatedSupportCalloutProps) {
  const items = supportIds
    .map((id) => getStateSupportById(id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined)

  if (items.length === 0) return null

  return (
    <div className="related-support">
      <p className="related-support__label">Apoyo del Estado relacionado</p>
      {items.map((item) => (
        <Link key={item.id} className="related-support__link" to={`/apoyo/${item.id}`}>
          {item.title} →
        </Link>
      ))}
    </div>
  )
}
