import { useState } from 'react'
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  X_URL,
  YOUTUBE_URL,
} from '../content'

const SOCIAL_LINKS = [
  { label: 'Instagram', href: INSTAGRAM_URL },
  { label: 'YouTube', href: YOUTUBE_URL },
  { label: 'Facebook', href: FACEBOOK_URL },
  { label: 'X - Twitter', href: X_URL },
] as const

export function FloatingSocial() {
  const [open, setOpen] = useState(false)

  return (
    <div className={`floating-social${open ? ' floating-social--open' : ''}`}>
      <div className="floating-social__links">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <a
            key={label}
            className="floating-social__link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </div>
      <button
        type="button"
        className="floating-social__toggle"
        aria-label={open ? 'Cerrar redes sociales' : 'Abrir redes sociales'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? '×' : '♥'}
      </button>
    </div>
  )
}
