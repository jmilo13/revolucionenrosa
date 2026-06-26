import { gapsSection } from '../content/gaps'

export function GapsSection() {
  return (
    <section className="gaps-section">
      <h2 className="page-title">{gapsSection.title}</h2>
      <p className="gaps-section__intro">{gapsSection.intro}</p>
      <ul className="gaps-section__list">
        {gapsSection.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="gaps-section__closing">{gapsSection.closing}</p>
    </section>
  )
}
