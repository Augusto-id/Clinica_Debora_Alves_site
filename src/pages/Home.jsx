import { Link } from 'react-router-dom'
import { contact } from '../data'
import { LINHA } from '../linha'
import { BotaoZap, Caminho, Convite, Espaco, TambemFazemos, Vitrine, Vozes } from '../components/UI'
import { InstagramIcon } from '../components/SocialIcons'

export default function Home() {
  return (
    <>
      <section className="inicio">
        <div className="largura inicio__grade">
          <div className="inicio__texto">
            <h1>
              <span><b>Volte a sentir</b></span> <span><b>prazer em se olhar</b></span> <span><b>no espelho.</b></span>
            </h1>
            <p>Tratamentos para o rosto e para o corpo, com avaliação individual e resultado natural. Em Formiga-MG, desde 2012.</p>
            <div className="inicio__acoes">
              <BotaoZap />
              <Link className="ligacao" to="/procedimentos">Ver procedimentos</Link>
            </div>
          </div>
          <div className="inicio__figura">
            <svg viewBox="0 0 1000 1130" aria-hidden="true"><path pathLength="1" d={LINHA} /></svg>
            <img src="/img/debora.webp" alt="Débora Alves, fundadora da clínica, sorrindo de vestido vermelho" width="1000" height="1130" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="procedimentos">
        <div className="largura">
          <h2 data-surge>Cuidado para o rosto e para o corpo</h2>
          <Vitrine />
          <TambemFazemos />
        </div>
      </section>

      <section className="quem">
        <div className="largura quem__grade">
          <figure data-surge="foto"><img src="/img/equipe.webp" alt="Débora Alves e uma colega na recepção, com o nome da clínica na parede" width="1600" height="1102" loading="lazy" /></figure>
          <div data-surge>
            <h2>Naturalidade sempre.</h2>
            <p>Débora Alves é biomédica e fundou a clínica em 2012. Desde então não parou de estudar: a cada nova técnica, um novo curso.</p>
            <p>O que não muda é o jeito de atender. Primeiro ela escuta, depois avalia e só então indica o tratamento, respeitando o rosto e o corpo de cada pessoa.</p>
            <Link className="ligacao" to="/sobre">Conheça a clínica</Link>
          </div>
        </div>
      </section>

      <Caminho />
      <Vozes />
      <Espaco />

      <section className="insta">
        <div className="largura" data-surge>
          <p>Mais de 10 mil pessoas acompanham a rotina da clínica no Instagram.</p>
          <a href={contact.instagram} target="_blank" rel="noreferrer"><InstagramIcon /> @esteticadebora.alves</a>
        </div>
      </section>

      <Convite />
    </>
  )
}
