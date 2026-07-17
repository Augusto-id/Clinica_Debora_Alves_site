import { useMemo, useState } from 'react'
import { CtaSection, PageHero, ServiceCard } from '../components/UI'
import { procedures } from '../data'

const filters = [
  { key: 'todos', label: 'Todos' },
  { key: 'facial', label: 'Faciais' },
  { key: 'corporal', label: 'Corporais' },
  { key: 'depilacao', label: 'Depilação' },
]

export default function Procedures() {
  const [filter, setFilter] = useState('todos')
  const filtered = useMemo(
    () => filter === 'todos' ? procedures : procedures.filter((item) => item.category === filter),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow="Procedimentos"
        title={<>Ciência, técnica e cuidado<br /><em>em harmonia.</em></>}
        text="Conheça os nossos tratamentos e encontre novas formas de cuidar da pele, do corpo e da sua autoestima."
      />

      <section className="section-pad procedures-section">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filtrar procedimentos">
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                className={filter === item.key ? 'filter-button filter-button--active' : 'filter-button'}
                onClick={() => setFilter(item.key)}
                aria-pressed={filter === item.key}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="service-grid">
            {filtered.map((procedure) => <ServiceCard key={procedure.slug} procedure={procedure} />)}
          </div>
        </div>
      </section>

      <section className="consultation-note">
        <div className="container consultation-note__inner">
          <span>Importante</span>
          <p>A indicação de cada procedimento depende de avaliação profissional individual. Entre em contato para conversarmos sobre suas necessidades.</p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
