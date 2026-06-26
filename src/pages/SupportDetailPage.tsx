import { Link, useParams } from 'react-router-dom'
import { INSTAGRAM_URL } from '../content'
import { getStateSupportById } from '../content/stateSupport'
import { DetailSection } from '../components/DetailSection'

export function SupportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const item = id ? getStateSupportById(id) : undefined

  if (!item) {
    return (
      <div className="not-found">
        <h1 className="page-title">Apoyo no encontrado</h1>
        <Link className="btn-back" to="/">
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1 className="page-title">{item.title}</h1>

      <DetailSection title="Qué es">
        <p className="detail-section__text">{item.teaser}</p>
      </DetailSection>

      <DetailSection title="Cómo se consiguió">
        <ul>
          {item.howObtained.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection title="En riesgo con Abelardo de la Espriella" variant="risk">
        <ul>
          {item.atRisk.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection title="Cómo defenderlo" variant="defend">
        <p className="detail-section__text">{item.defendIntro}</p>
        <p className="detail-section__text">
          Súmate al trabajo colectivo en{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Revolución en Rosa
          </a>
          .
        </p>
        {item.legalOptions.map((option) => (
          <div key={option.label} className="legal-option">
            <p className="legal-option__label">{option.label}</p>
            <p className="legal-option__action">{option.action}</p>
          </div>
        ))}
      </DetailSection>

      <Link className="btn-back" to="/">
        ← Volver
      </Link>
    </>
  )
}
