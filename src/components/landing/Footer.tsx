import Link from 'next/link'
import Icone from './Icone'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer-inner">
        <span>© {new Date().getFullYear()} Só+1</span>
        <a href="https://www.instagram.com/so_mais1_oficial/"><Icone nome="instagram" />Instagram</a>
        <Link href="/#contato">Fale conosco</Link>
        <Link href="/termos-de-uso">Termos de Uso</Link>
        <Link href="/politica-de-privacidade">Política de Privacidade</Link>
      </div>
    </footer>
  )
}
