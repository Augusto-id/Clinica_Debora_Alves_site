import { Clock3, Mail, MapPin, MessageCircle } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/UI'
import { contact, procedures } from '../data'
import { InstagramIcon } from '../components/SocialIcons'

const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.5701063456775!2d-45.4275286!3d-20.458945499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa0ad639375555f%3A0x4e834beabe9e9271!2sR.%20Dr.%20Newton%20Pires%2C%20251%20-%20Centro%2C%20Formiga%20-%20MG%2C%2035570-000!5e0!3m2!1spt-BR!2sbr!4v1714453015451!5m2!1spt-BR!2sbr'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const selectedProcedure = searchParams.get('procedimento') || ''

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title={<>Vamos conversar<br /><em>sobre você?</em></>}
        text="Conte seus objetivos para a nossa equipe. Estamos prontas para orientar você com atenção e transparência."
      />

      <section className="section-pad contact-section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <span className="eyebrow">Fale conosco</span>
            <h2>Escolha o canal que preferir</h2>
            <p>Se quiser uma resposta mais rápida, fale diretamente com a equipe pelo WhatsApp.</p>

            <div className="contact-methods">
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                <span><MessageCircle /></span>
                <div><small>WhatsApp</small><strong>{contact.phoneDisplay}</strong></div>
              </a>
              <a href={`mailto:${contact.email}`}>
                <span><Mail /></span>
                <div><small>E-mail</small><strong>{contact.email}</strong></div>
              </a>
              <div>
                <span><MapPin /></span>
                <div><small>Endereço</small><strong>{contact.address}</strong></div>
              </div>
              <div>
                <span><Clock3 /></span>
                <div><small>Atendimento</small><strong>Seg–sex, 9h–19h · Sáb, 9h–15h</strong></div>
              </div>
            </div>

            <a className="instagram-inline" href={contact.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon size={18} /> Acompanhe no Instagram
            </a>
          </aside>

          <div className="contact-form-card">
            <div className="contact-form-card__heading">
              <span>Solicite uma avaliação</span>
              <h2>Envie uma mensagem</h2>
              <p>Preencha os dados abaixo e retornaremos assim que possível.</p>
            </div>

            <form action="https://formsubmit.co/augustoocastrorev@gmail.com" method="POST" className="contact-form">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="Novo contato pelo site — Débora Alves" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value="https://esteticadeboraalves.vercel.app/obrigado" />

              <div className="form-row">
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

              <label className="privacy-check">
                <input type="checkbox" name="privacy-consent" value="Aceito" required />
                <span>Autorizo o contato da clínica pelos dados informados neste formulário.</span>
              </label>

              <button className="button button--primary contact-form__submit" type="submit">
                Enviar mensagem <MessageCircle size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="container">
          <div className="map-heading">
            <div><span className="eyebrow">Como chegar</span><h2>Esperamos por você</h2></div>
            <a href="https://maps.google.com/?q=R.+Dr.+Newton+Pires,+251,+Formiga,+MG" target="_blank" rel="noreferrer">
              Abrir no Google Maps <MapPin size={17} />
            </a>
          </div>
          <div className="map-frame">
            <iframe
              src={mapUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Débora Alves Centro Estética"
            />
          </div>
        </div>
      </section>
    </>
  )
}
