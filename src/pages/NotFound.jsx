import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="status-page">
      <div className="status-card">
        <span className="status-card__code">404</span>
        <h1>Essa página não foi encontrada</h1>
        <p>O endereço pode ter mudado ou não está mais disponível.</p>
        <Link className="button button--primary" to="/"><ArrowLeft size={18} /> Voltar ao início</Link>
      </div>
    </section>
  )
}
