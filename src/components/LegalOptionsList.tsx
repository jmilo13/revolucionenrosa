import { TUTELA_GUIDE_URL } from '../content'
import type { LegalOption } from '../content/types'

interface LegalOptionsListProps {
  options: LegalOption[]
}

function getResourceLink(option: LegalOption): { url: string; label: string } | null {
  if (option.resourceUrl && option.resourceLabel) {
    return { url: option.resourceUrl, label: option.resourceLabel }
  }
  if (option.label === 'Acción de tutela') {
    return {
      url: TUTELA_GUIDE_URL,
      label: 'Guía para interponer una tutela (Temblores ONG)',
    }
  }
  return null
}

export function LegalOptionsList({ options }: LegalOptionsListProps) {
  return (
    <>
      {options.map((option) => {
        const resource = getResourceLink(option)

        return (
          <div key={option.label} className="legal-option">
            <p className="legal-option__label">{option.label}</p>
            <p className="legal-option__action">{option.action}</p>
            {resource && (
              <p className="legal-option__resource">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {resource.label}
                </a>
              </p>
            )}
          </div>
        )
      })}
    </>
  )
}
