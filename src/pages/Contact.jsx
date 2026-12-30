import { useSearchParams } from 'react-router-dom'
import { Abertura } from '../components/UI'
import { contact, procedures } from '../data'

const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.5701063456775!2d-45.4275286!3d-20.458945499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa0ad639375555f%3A0x4e834beabe9e9271!2sR.%20Dr.%20Newton%20Pires%2C%20251%20-%20Centro%2C%20Formiga%20-%20MG%2C%2035570-000!5e0!3m2!1spt-BR!2sbr!4v1714453015451!5m2!1spt-BR!2sbr'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const selectedProcedure = searchParams.get('procedimento') || ''

  return (
    <>
      <Abertura titulo="Vamos conversar sobre você?">
        Pelo WhatsApp a resposta é mais rápida. Se preferir, deixe seus dados que a gente retorna.
      </Abertura>

      <section className="contato">
        <div className="largura contato__grade">
          <dl className="canais" data-surge>
            <div><dt>WhatsApp</dt><dd><a href={contact.whatsapp} target="_blank" rel="noreferrer">{contact.phoneDisplay}</a></dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Endereço</dt><dd><a href={contact.mapa} target="_blank" rel="noreferrer">{contact.address}</a></dd></div>
            <div><dt>Horário</dt><dd>Segunda a sexta, 9h às 19h<br />Sábado, 9h às 15h</dd></div>
          </dl>

          <form action={`https://formsubmit.co/${contact.email}`} method="POST" className="ficha">
            <h2>Envie uma mensagem</h2>
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="Novo contato pelo site: Débora Alves" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`${window.location.origin}/obrigado`} />

            <div className="ficha__par">
              <label>
                <span>Nome completo</span>
                <input type="text" name="name" autoComplete="name" placeholder="Como podemos chamar você?" required />
              </label>
              <label>
                <span>WhatsApp</span>
                <input type="tel" name="phone" autoComplete="tel" placeholder="(00) 00000-0000" required />
              </label>
            </div>

            <label>
              <span>E-mail</span>
              <input type="email" name="email" autoComplete="email" placeholder="voce@exemplo.com" required />
            </label>

            <label>
              <span>Procedimento de interesse</span>
              <select name="procedure" defaultValue={selectedProcedure}>
                <option value="">Ainda não sei / Quero uma avaliação</option>
                {procedures.map((procedure) => (
                  <option key={procedure.slug} value={procedure.slug}>{procedure.title}</option>
                ))}
              </select>
            </label>

            <label>
              <span>Como podemos ajudar?</span>
              <textarea name="message" rows="5" placeholder="Conte um pouco sobre seus objetivos..." required />
            </label>

            <label className="ficha__aceite">
              <input type="checkbox" name="privacy-consent" value="Aceito" required />
              <span>Autorizo o contato da clínica pelos dados informados neste formulário.</span>
            </label>
            <button className="botao" type="submit">Enviar mensagem</button>
          </form>
        </div>
      </section>

      <iframe
        className="mapa"
        src={mapUrl}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa: Débora Alves Centro Estética"
      />
    </>
  )
}
