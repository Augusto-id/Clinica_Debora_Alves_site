import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="page-hero__orb page-hero__orb--one" />
      <div className="page-hero__orb page-hero__orb--two" />
      <div className="container page-hero__content">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

export function ServiceCard({ procedure }) {
  return (
    <article className="service-card">
      <div className="service-card__image-wrap">
        <img src={procedure.image} alt={procedure.title} loading="lazy" />
        <span className="service-card__label">{procedure.label}</span>
      </div>
      <div className="service-card__content">
        <h3>{procedure.title}</h3>
        <p>{procedure.description}</p>
        <Link to={`/contato?procedimento=${procedure.slug}`} className="text-link">
          Quero saber mais <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  )
}

export function CtaSection() {
  return (
    <section className="cta-section section-pad">
      <div className="container cta-section__inner">
        <div>
          <span className="eyebrow eyebrow--light">Seu momento começa aqui</span>
          <h2>Pronta para cuidar de você?</h2>
          <p>Converse com a nossa equipe e encontre o tratamento ideal para os seus objetivos.</p>
        </div>
        <Link className="button button--light" to="/contato">
          Agendar avaliação <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  )
}
