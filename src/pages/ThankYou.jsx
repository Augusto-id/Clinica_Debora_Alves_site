import { Link } from 'react-router-dom'
import { BotaoZap } from '../components/UI'

export default function ThankYou() {
  return (
    <section className="aviso largura">
      <h1>Obrigada pelo contato!</h1>
      <p>Recebemos sua mensagem e retornaremos assim que possível. Se preferir, você também pode falar agora pelo WhatsApp.</p>
      <div className="inicio__acoes"><BotaoZap>Falar no WhatsApp</BotaoZap><Link className="ligacao" to="/">Voltar ao início</Link></div>
    </section>
  )
}
