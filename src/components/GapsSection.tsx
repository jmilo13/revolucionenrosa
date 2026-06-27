import { gapsSection } from '../content/gaps'

export function GapsSection() {
  return (
    <section className="gaps-section">
      <h2 className="page-title">{gapsSection.title}</h2>
      <p className="gaps-section__intro">{gapsSection.intro}</p>
      <ul className="gaps-section__list">
        {gapsSection.items.map((item) => (
          <li key={item.id} className="gaps-section__item">
            <p className="gaps-section__text">{item.text}</p>
            {item.links.length > 0 && (
              <p className="gaps-section__links">
                {item.links.map((link, index) => (
                  <span key={link.url}>
                    {index > 0 && ' · '}
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="gaps-section__closing">{gapsSection.closing}</p>
    </section>
  )
}
