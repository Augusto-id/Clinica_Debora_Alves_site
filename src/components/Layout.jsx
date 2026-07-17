import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { contact } from '../data'
import { FacebookIcon, InstagramIcon } from './SocialIcons'

const links = [
  { to: '/', label: 'Início' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/procedimentos', label: 'Procedimentos' },
  { to: '/contato', label: 'Contato' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span><MapPin size={14} /> Formiga, Minas Gerais</span>
          <a href={contact.phoneHref}><Phone size={14} /> {contact.phoneDisplay}</a>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <NavLink className="brand" to="/" aria-label="Débora Alves Centro Estética — início">
            <span className="brand__name">Débora Alves</span>
            <span className="brand__tagline">Centro Estética</span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <NavLink className="button button--small button--primary desktop-cta" to="/contato">
              Agendar avaliação
            </NavLink>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}>
          <nav className="container mobile-nav__inner" aria-label="Navegação móvel">
            {links.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'mobile-link mobile-link--active' : 'mobile-link')}
              >
                <span>0{index + 1}</span> {link.label}
              </NavLink>
            ))}
            <NavLink className="button button--primary mobile-nav__cta" to="/contato">
              Agendar avaliação <ArrowUpRight size={18} />
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__about">
          <div className="brand brand--footer">
            <span className="brand__name">Débora Alves</span>
            <span className="brand__tagline">Centro Estética</span>
          </div>
          <p>Beleza com propósito, técnica e um cuidado que respeita a sua individualidade.</p>
          <div className="social-links">
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon size={19} />
            </a>
            <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookIcon size={19} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="footer-title">Navegue</h2>
          <div className="footer-links">
            {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
          </div>
        </div>

        <div>
          <h2 className="footer-title">Atendimento</h2>
          <div className="footer-contact">
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>{contact.address}</p>
          </div>
        </div>

        <div>
          <h2 className="footer-title">Horários</h2>
          <div className="footer-hours">
            <p><span>Segunda a sexta</span><strong>9h às 19h</strong></p>
            <p><span>Sábados</span><strong>9h às 15h</strong></p>
          </div>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} Débora Alves Centro Estética.</p>
        <p>CNPJ 54.406.356/0001-59</p>
        <p>Feito por Augusto.OC</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <a
        className="whatsapp-button"
        href={contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar pelo WhatsApp"
      >
        <Phone size={22} />
        <span>Fale conosco</span>
      </a>
    </div>
  )
}
