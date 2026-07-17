import {
  ArrowRight,
  BadgeCheck,
  HeartHandshake,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact, procedures, testimonials } from '../data'
import { CtaSection, SectionHeading, ServiceCard } from '../components/UI'
import { InstagramIcon } from '../components/SocialIcons'

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__wash" />
        <div className="container home-hero__grid">
          <div className="home-hero__content">
            <span className="eyebrow">Estética que acolhe a sua essência</span>
            <h1>Beleza natural.<br /><em>Cuidado extraordinário.</em></h1>
            <p>
              Protocolos faciais e corporais personalizados para você se sentir bem na própria pele — com técnica, segurança e atenção aos detalhes.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--primary" to="/contato">
                Agendar avaliação <ArrowRight size={18} />
              </Link>
              <Link className="button button--ghost" to="/procedimentos">Ver procedimentos</Link>
            </div>
            <div className="trust-row">
              <span><BadgeCheck size={18} /> Atendimento personalizado</span>
              <span><ShieldCheck size={18} /> Cuidado e segurança</span>
            </div>
          </div>

          <div className="home-hero__visual" aria-label="Espaço Débora Alves Centro Estética">
            <div className="home-hero__arch">
              <img src="/optimized/about-preview.jpg" alt="Atendimento estético na clínica Débora Alves" />
            </div>
            <div className="experience-badge">
              <strong>13+</strong>
              <span>anos de<br />experiência</span>
            </div>
            <div className="hero-note">
              <Sparkles size={18} />
              <span>Tecnologia e cuidado em cada detalhe</span>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip__grid">
          <p>Um espaço pensado para você desacelerar, se cuidar e reencontrar a sua melhor versão.</p>
          <div className="intro-stat"><strong>2012</strong><span>Desde</span></div>
          <div className="intro-stat"><strong>100%</strong><span>Personalizado</span></div>
          <div className="intro-stat"><strong>Formiga</strong><span>Minas Gerais</span></div>
        </div>
      </section>

      <section className="section-pad signature-section">
        <div className="container signature-grid">
          <div className="image-composition">
            <div className="image-composition__main">
              <img src="/optimized/about-main.jpg" alt="Débora Alves em seu espaço de estética" loading="lazy" />
            </div>
            <div className="image-composition__detail">
              <img src="/service-1.jpeg" alt="Detalhe de procedimento facial" loading="lazy" />
            </div>
          </div>
          <div className="signature-copy">
            <SectionHeading
              eyebrow="Nossa assinatura"
              title="A sua beleza merece um olhar único"
              text="Cada pessoa tem uma história, uma rotina e objetivos diferentes. Por isso, o cuidado começa com uma escuta atenta e uma avaliação individual."
            />
            <div className="feature-list">
              <div><HeartHandshake /><span><strong>Acolhimento de verdade</strong>Um atendimento próximo, leve e sem pressa.</span></div>
              <div><Sparkles /><span><strong>Protocolos sob medida</strong>Combinações pensadas para as necessidades da sua pele e corpo.</span></div>
              <div><ShieldCheck /><span><strong>Segurança em primeiro lugar</strong>Técnica, responsabilidade e acompanhamento em cada etapa.</span></div>
            </div>
            <Link className="text-link text-link--large" to="/sobre">Conheça a nossa história <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad services-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Cuidado completo"
              title="Procedimentos em destaque"
              text="Descubra protocolos que combinam tecnologia, experiência e um olhar atento para a sua individualidade."
            />
            <Link className="button button--ghost desktop-only" to="/procedimentos">Ver todos <ArrowRight size={18} /></Link>
          </div>
          <div className="service-grid service-grid--featured">
            {procedures.slice(0, 3).map((procedure) => (
              <ServiceCard key={procedure.slug} procedure={procedure} />
            ))}
          </div>
          <Link className="button button--ghost mobile-only" to="/procedimentos">Ver todos os procedimentos <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="section-pad journey-section">
        <div className="container">
          <SectionHeading
            eyebrow="Sua jornada"
            title="Cuidar de você pode ser simples"
            text="Da primeira conversa ao acompanhamento, você sabe o que esperar em cada etapa."
            align="center"
          />
          <div className="journey-grid">
            <article><span>01</span><h3>Conversa inicial</h3><p>Você conta seus objetivos, rotina e o que deseja transformar.</p></article>
            <article><span>02</span><h3>Avaliação personalizada</h3><p>Analisamos suas necessidades e construímos o plano ideal.</p></article>
            <article><span>03</span><h3>Cuidado e acompanhamento</h3><p>Realizamos o protocolo com atenção à sua evolução.</p></article>
          </div>
        </div>
      </section>

      <section className="section-pad testimonials-section">
        <div className="container">
          <SectionHeading eyebrow="Histórias reais" title="O carinho de quem já viveu essa experiência" align="center" />
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.name}>
                <Quote className="testimonial-card__quote" />
                <p>“{testimonial.quote}”</p>
                <div><span>{testimonial.name.charAt(0)}</span><strong>{testimonial.name}</strong></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad social-section">
        <div className="container social-grid">
          <div className="social-copy">
            <span className="eyebrow">Nos acompanhe</span>
            <h2>Beleza e cuidado também no seu feed</h2>
            <p>Resultados, bastidores e dicas para fazer do autocuidado parte da sua rotina.</p>
            <a className="button button--primary" href={contact.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon size={18} /> @esteticadebora.alves
            </a>
          </div>
          <div className="social-mosaic">
            <img src="/optimized/space-1.jpg" alt="Espaço da clínica" loading="lazy" />
            <img src="/optimized/space-2.jpg" alt="Ambiente da clínica" loading="lazy" />
            <img src="/optimized/space-3.jpg" alt="Detalhes da clínica" loading="lazy" />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
