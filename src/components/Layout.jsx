import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { contact } from '../data'
import { useSurgir } from '../movimento'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons'

const links = [
  { to: '/', label: 'Início' },
  { to: '/procedimentos', label: 'Procedimentos' },
  { to: '/sobre', label: 'A clínica' },
  { to: '/contato', label: 'Contato' },
]

function Header() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setAberto(false), [pathname])

  useEffect(() => {
    const ver = () => setRolou(window.scrollY > 12)
    ver()
    window.addEventListener('scroll', ver, { passive: true })
    return () => window.removeEventListener('scroll', ver)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('travado', aberto)
    const sair = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', sair)
    return () => {
      document.body.classList.remove('travado')
      window.removeEventListener('keydown', sair)
    }
  }, [aberto])

  const nav = links.map((l) => (
    <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
  ))

  return (
    <header className={`topo ${rolou || aberto ? 'topo--cheio' : ''}`}>
      <div className="largura topo__linha">
        <Link className="marca" to="/" aria-label="Débora Alves Centro Estética, início">
          Débora Alves <small>Centro Estética</small>
        </Link>
        <nav className="topo__nav" aria-label="Principal">{nav}</nav>
        <a className="botao botao--menor topo__agendar" href={contact.whatsapp} target="_blank" rel="noreferrer">Agendar avaliação</a>
        <button
          className={`abre-menu ${aberto ? 'abre-menu--x' : ''}`}
          type="button"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto((v) => !v)}
        >
          <i /><i />
        </button>
      </div>
      <nav id="menu-celular" className={`menu ${aberto ? 'menu--aberto' : ''}`} aria-label="Menu" inert={!aberto}>
        {nav}
        <a className="botao" href={contact.whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon size={20} /> Agendar avaliação</a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="rodape">
      <div className="largura rodape__grade">
        <p className="marca marca--rodape">Débora Alves <small>Centro Estética</small></p>
        <address>
          <a href={contact.mapa} target="_blank" rel="noreferrer">R. Dr. Newton Pires, 251<br />Centro, Formiga-MG</a>
        </address>
        <p>Segunda a sexta, 9h às 19h<br />Sábado, 9h às 15h</p>
        <p>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a><br />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <div className="rodape__redes">
          <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={21} /></a>
          <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon size={21} /></a>
        </div>
      </div>
      <div className="largura rodape__fim">
        <span>© {new Date().getFullYear()} Débora Alves Centro Estética. CNPJ 54.406.356/0001-59</span>
        <span>Site feito por <a href="https://www.instagram.com/augusto.webstudio/" target="_blank" rel="noreferrer">Augusto Web Studio</a></span>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useSurgir(pathname)

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" key={pathname} className="pagina">
        <Outlet />
      </main>
      <Footer />
      <a className="zap" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
    </>
  )
}
