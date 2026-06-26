import { populations } from '../content/populations'
import { stateSupportItems } from '../content/stateSupport'
import { PopulationSection } from '../components/PopulationSection'
import { SupportCard } from '../components/SupportCard'
import { GapsSection } from '../components/GapsSection'

const LOGO = `${import.meta.env.BASE_URL}android-chrome-512x512.png`

export function HomePage() {
  return (
    <>
      <img className="logo" src={LOGO} alt="Revolución en Rosa" />
      <h1 className="page-title">¿Qué derechos tenemos hoy en Colombia?</h1>
      {populations.map((population) => (
        <PopulationSection key={population.id} population={population} />
      ))}

      <hr className="home-divider" />

      <section className="home-section">
        <h2 className="page-title">¿Qué apoyo hay del Estado hoy?</h2>
        <p className="home-section__subtitle">
          No son derechos de la Corte, pero ayudan a exigirlos y protegerte.
        </p>
        {stateSupportItems.map((item) => (
          <SupportCard key={item.id} item={item} />
        ))}
      </section>

      <hr className="home-divider" />

      <GapsSection />
    </>
  )
}
