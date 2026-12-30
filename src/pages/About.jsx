import { Abertura, Convite, Espaco } from '../components/UI'

const valores = [
  ['Estudo constante', 'Cursos e especializações para trazer o que há de melhor em cada técnica.'],
  ['Segurança', 'Protocolos responsáveis, que respeitam o seu corpo e o seu tempo.'],
  ['Acolhimento', 'Escuta de verdade e um atendimento próximo, sem pressa.'],
  ['Cuidado individual', 'Nenhum plano é igual ao outro: ele parte das suas necessidades.'],
]

export default function About() {
  return (
    <>
      <Abertura titulo="Uma clínica feita de estudo e carinho">
        Desde 2012 cuidando de pessoas em Formiga, com técnica, sensibilidade e atenção a cada detalhe.
      </Abertura>

      <section className="historia">
        <div className="largura">
          <figure data-surge="foto"><img src="/img/equipe.webp" alt="Débora Alves e uma colega na recepção da clínica" width="1600" height="1102" /></figure>
          <div className="historia__texto" data-surge>
            <h2>A nossa história</h2>
            <p>Débora Alves fundou o Centro Estética em 2012, com o desejo de oferecer tratamentos de excelência sem perder o que faz toda a diferença: o atendimento humano.</p>
            <p>Ao longo dos anos, a clínica se tornou referência em cuidados faciais e corporais em Formiga, acompanhando novas tecnologias e aperfeiçoando seus protocolos.</p>
            <p>Hoje, cada atendimento segue o mesmo princípio do começo: ouvir, compreender e cuidar de cada pessoa em sua individualidade.</p>
          </div>
        </div>
      </section>

      <section className="valores">
        <div className="largura">
          <h2 data-surge>O que você pode esperar</h2>
          <dl>
            {valores.map(([t, d]) => <div key={t} data-surge><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <Espaco />
      <Convite />
    </>
  )
}
