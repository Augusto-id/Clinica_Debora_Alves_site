import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Abertura, Convite, TambemFazemos } from '../components/UI'
import { procedures } from '../data'

const filtros = [
  ['todos', 'Todos'],
  ['facial', 'Rosto'],
  ['corporal', 'Corpo'],
  ['depilacao', 'Depilação'],
]

export default function Procedures() {
  const [filtro, setFiltro] = useState('todos')
  const lista = procedures.filter((p) => filtro === 'todos' || p.category === filtro)

  return (
    <>
      <Abertura titulo="O que fazemos na clínica">
        Conheça os tratamentos. A indicação certa para você sai da avaliação, feita sempre de forma individual.
      </Abertura>

      <section className="catalogo">
        <div className="largura">
          <div className="filtros" role="group" aria-label="Filtrar procedimentos">
            {filtros.map(([k, n]) => (
              <button key={k} type="button" aria-pressed={filtro === k} onClick={() => setFiltro(k)}>{n}</button>
            ))}
          </div>
          <div className="cartoes">
            {lista.map((p, i) => (
              <article className="cartao" key={`${filtro}-${p.slug}`} style={{ '--n': i }}>
                <figure><img src={p.image} alt="" loading={i > 2 ? 'lazy' : undefined} /></figure>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <Link className="ligacao" to={`/contato?procedimento=${p.slug}`} aria-label={`Quero saber mais sobre ${p.title}`}>Quero saber mais</Link>
              </article>
            ))}
          </div>
          <TambemFazemos />
        </div>
      </section>

      <Convite />
    </>
  )
}
