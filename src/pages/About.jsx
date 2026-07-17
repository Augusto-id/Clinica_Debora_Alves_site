import { Award, HeartHandshake, ShieldCheck, Sparkles, Target } from 'lucide-react'
import { CtaSection, PageHero, SectionHeading } from '../components/UI'

const values = [
  { icon: Award, title: 'Excelência', text: 'Aprimoramento constante, técnica e atenção aos detalhes em cada atendimento.' },
  { icon: ShieldCheck, title: 'Segurança', text: 'Protocolos responsáveis e um cuidado que respeita o seu corpo e o seu tempo.' },
  { icon: HeartHandshake, title: 'Acolhimento', text: 'Escuta verdadeira e atendimento próximo para você se sentir confortável.' },
  { icon: Target, title: 'Individualidade', text: 'Planos personalizados, construídos a partir das suas necessidades e objetivos.' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Sobre nós"
        title={<>Experiência que cuida.<br /><em>Propósito que transforma.</em></>}
        text="Há mais de 13 anos, unimos técnica, sensibilidade e inovação para revelar a beleza de cada pessoa de forma única."
      />

      <section className="section-pad story-section">
        <div className="container story-grid">
          <div className="story-image">
            <img src="/optimized/about-main.jpg" alt="Débora Alves, fundadora do Centro Estética" />
            <div className="story-image__caption"><Sparkles size={17} /> Cuidado com propósito desde 2012</div>
          </div>
          <div className="story-copy">
            <SectionHeading eyebrow="Nossa história" title="Um sonho construído com cuidado" />
            <p>Fundado em 2012 por Débora Alves, o Centro Estética nasceu do desejo de oferecer tratamentos de excelência sem perder aquilo que faz toda diferença: o atendimento humano.</p>
            <p>Ao longo dos anos, a clínica se consolidou como referência em cuidados faciais e corporais em Formiga, acompanhando novas tecnologias e aperfeiçoando seus protocolos.</p>
            <p>Hoje, cada atendimento continua seguindo o mesmo princípio do começo: ouvir, compreender e cuidar de cada pessoa em sua individualidade.</p>
            <div className="founder-signature">
              <img src="/optimized/founder.jpg" alt="Retrato de Débora Alves" />
              <div><strong>Débora Alves</strong><span>Fundadora e esteticista</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad values-section">
        <div className="container">
          <SectionHeading
            eyebrow="O que nos guia"
            title="Valores presentes em cada detalhe"
            text="Mais do que resultados estéticos, queremos construir uma experiência de confiança e bem-estar."
            align="center"
          />
          <div className="values-grid">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article className="value-card" key={title}>
                <span className="value-card__number">0{index + 1}</span>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad space-section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Nosso espaço"
              title="Feito para você se sentir bem"
              text="Ambientes acolhedores, confortáveis e preparados para tornar cada visita um momento especial."
            />
          </div>
          <div className="space-gallery">
            <figure className="space-gallery__wide"><img src="/optimized/space-1.jpg" alt="Recepção do Centro Estética" loading="lazy" /></figure>
            <figure><img src="/optimized/space-2.jpg" alt="Ambiente de atendimento" loading="lazy" /></figure>
            <figure><img src="/optimized/space-3.jpg" alt="Detalhes do espaço" loading="lazy" /></figure>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
