import { Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact } from '../data'

export default function ThankYou() {
  return (
    <section className="status-page">
      <div className="status-card">
        <span className="status-card__icon"><Check /></span>
        <span className="eyebrow">Mensagem recebida</span>
        <h1>Obrigada pelo contato!</h1>
        <p>Recebemos sua mensagem e retornaremos assim que possível. Se preferir, você também pode falar agora pelo WhatsApp.</p>
        <div className="status-card__actions">
          <Link className="button button--primary" to="/">Voltar ao início</Link>
          <a className="button button--ghost" href={contact.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
