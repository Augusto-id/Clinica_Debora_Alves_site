import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { alsoAvailable, contact, procedures, testimonials } from '../data'
import { useProgresso } from '../movimento'
import { WhatsAppIcon } from './SocialIcons'

export function BotaoZap({ children = 'Agendar avaliação', claro }) {
  return (
    <a className={`botao ${claro ? 'botao--claro' : ''}`} href={contact.whatsapp} target="_blank" rel="noreferrer">
      <WhatsAppIcon size={20} /> {children}
    </a>
  )
}

export function Abertura({ titulo, children }) {
  return (
    <section className="abertura">
      <div className="largura">
        <h1>{titulo}</h1>
        <p>{children}</p>
      </div>
      <svg className="abertura__linha" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M0 74 C180 20 330 112 520 78 C700 46 760 10 900 40 C1060 74 1160 118 1320 70 C1440 34 1520 60 1600 44" />
      </svg>
    </section>
  )
}

// Lista de procedimentos: escolher um nome troca a foto ao lado (no celular a foto abre embaixo do nome)
export function Vitrine() {
  const [atual, setAtual] = useState(0)
  return (
    <div className="vitrine">
      <ul className="vitrine__lista">
        {procedures.map((p, i) => (
          <li key={p.slug} className={i === atual ? 'aberto' : ''}>
            <button type="button" aria-expanded={i === atual} onClick={() => setAtual(i)}>
              {p.title} <small>{p.label}</small>
            </button>
            <div className="vitrine__texto" inert={i !== atual}>
              <div>
                <img src={p.image} alt="" loading="lazy" />
                <p>{p.description}</p>
                <Link className="ligacao" to={`/contato?procedimento=${p.slug}`}>Quero saber mais</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="vitrine__fotos" aria-hidden="true">
        {procedures.map((p, i) => (
          <img key={p.slug} src={p.image} alt="" loading="lazy" className={i === atual ? 'mostra' : ''} />
        ))}
      </div>
    </div>
  )
}

export function TambemFazemos() {
  return (
    <p className="tambem" data-surge>
      Também na clínica: {alsoAvailable.map((n, i) => (
        <span key={n}><strong>{n}</strong>{i < alsoAvailable.length - 2 ? ', ' : i === alsoAvailable.length - 2 ? ' e ' : '.'}</span>
      ))}
    </p>
  )
}

const passos = [
  ['Conversa', 'Você conta o que te incomoda, sua rotina e o que gostaria de mudar.'],
  ['Avaliação', 'A Débora olha o seu caso e explica o que faz sentido para você.'],
  ['Tratamento', 'As sessões começam e a evolução é acompanhada de perto.'],
]

export function Caminho() {
  const ref = useRef(null)
  useProgresso(ref, { inicio: 0.8, fim: 0.45 })
  return (
    <section className="caminho">
      <div className="largura" ref={ref}>
        <h2 data-surge>Como funciona</h2>
        <div className="caminho__trilho">
          <svg className="caminho__linha" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60 C110 -10 190 6 290 56 C390 108 470 122 590 62 C700 6 780 2 880 54 C980 106 1080 110 1200 50" />
          </svg>
          <ol>
            {passos.map(([t, d], i) => (
              <li key={t} style={{ '--n': i }}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Vozes() {
  const [atual, setAtual] = useState(0)
  return (
    <section className="vozes">
      <div className="largura">
        <h2 data-surge>Quem já passou por aqui</h2>
        <div className="vozes__falas" aria-live="polite">
          {testimonials.map((t, i) => (
            <blockquote key={t.name} className={i === atual ? 'mostra' : ''} aria-hidden={i !== atual}>“{t.quote}”</blockquote>
          ))}
        </div>
        <div className="vozes__nomes" role="group" aria-label="Escolher depoimento">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" aria-pressed={i === atual} onClick={() => setAtual(i)}>{t.name}</button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Espaco() {
  const ref = useRef(null)
  useProgresso(ref, { inicio: 1, fim: 0 })
  return (
    <section className="espaco" ref={ref}>
      <div className="largura"><h2 data-surge>O nosso espaço</h2></div>
      <div className="espaco__fita">
        <img src="/img/recepcao.webp" alt="Recepção da clínica, com orquídeas no balcão" width="1000" height="934" loading="lazy" />
        <img src="/img/sala-1.webp" alt="Sala de atendimento com maca rosé e aparelhos" width="1600" height="1056" loading="lazy" />
        <img src="/img/sala-2.webp" alt="Sala com parede de cimento queimado e maca" width="1400" height="896" loading="lazy" />
      </div>
    </section>
  )
}

export function Convite() {
  return (
    <section className="convite">
      <div className="largura" data-surge>
        <h2>Vamos conversar sobre você?</h2>
        <p>A avaliação é o primeiro passo. Chame no WhatsApp e escolha o melhor horário.</p>
        <BotaoZap />
      </div>
    </section>
  )
}
