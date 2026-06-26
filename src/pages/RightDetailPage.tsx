import { Link, useParams } from 'react-router-dom'
import { getRightById, INSTAGRAM_URL } from '../content'
import { rightToSupport } from '../content/stateSupport'
import { DetailSection } from '../components/DetailSection'
import { RelatedSupportCallout } from '../components/RelatedSupportCallout'

export function RightDetailPage() {
  const { id } = useParams<{ id: string }>()
  const right = id ? getRightById(id) : undefined
  const relatedSupport = id ? rightToSupport[id] : undefined

  if (!right) {
    return (
      <div className="not-found">
        <h1 className="page-title">Derecho no encontrado</h1>
        <Link className="btn-back" to="/">
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1 className="page-title">{right.title}</h1>

      <DetailSection title="Qué es">
        <p className="detail-section__text">{right.teaser}</p>
      </DetailSection>

      <DetailSection title="Cómo se consiguió">
        <ul>
          {right.howObtained.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection title="En riesgo con Abelardo de la Espriella" variant="risk">
        <ul>
          {right.atRisk.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection title="Cómo defenderlo" variant="defend">
        <p className="detail-section__text">{right.defendIntro}</p>
        <p className="detail-section__text">
          Súmate al trabajo colectivo en{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Revolución en Rosa
          </a>
          .
        </p>
        {right.legalOptions.map((option) => (
          <div key={option.label} className="legal-option">
            <p className="legal-option__label">{option.label}</p>
            <p className="legal-option__action">{option.action}</p>
          </div>
        ))}
      </DetailSection>

      {relatedSupport && relatedSupport.length > 0 && (
        <RelatedSupportCallout supportIds={relatedSupport} />
      )}

      <Link className="btn-back" to="/">
        ← Volver
      </Link>
    </>
  )
}
