import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Procedures from './pages/Procedures'
import Contact from './pages/Contact'
import ThankYou from './pages/ThankYou'
import NotFound from './pages/NotFound'

function ScrollAndTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const titles = {
      '/': 'Débora Alves | Centro Estética',
      '/sobre': 'Sobre | Débora Alves Centro Estética',
      '/procedimentos': 'Procedimentos | Débora Alves Centro Estética',
      '/contato': 'Contato | Débora Alves Centro Estética',
      '/obrigado': 'Mensagem enviada | Débora Alves Centro Estética',
    }
    document.title = titles[pathname] || 'Débora Alves | Centro Estética'
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <ScrollAndTitle />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/procedimentos" element={<Procedures />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/obrigado" element={<ThankYou />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/sobre" replace />} />
          <Route path="/procedures.html" element={<Navigate to="/procedimentos" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contato" replace />} />
          <Route path="/obrigado.html" element={<Navigate to="/obrigado" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
