import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="aviso largura">
      <h1>Essa página não foi encontrada</h1>
      <p>O endereço pode ter mudado ou não está mais disponível.</p>
      <Link className="botao" to="/">Voltar ao início</Link>
    </section>
  )
}
