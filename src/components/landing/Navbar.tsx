import Link from 'next/link'
import Image from 'next/image'
import MenuCelular from './MenuCelular'

const links = [
  ['Para jogar', 'jogar'],
  ['Modalidades', 'modalidades'],
  ['Para quem tem quadra', 'quadra'],
  ['Fale conosco', 'contato'],
] as const

export default function Navbar({ legal = false }: { legal?: boolean }) {
  const prefix = legal ? '/' : ''

  return (
    <header className="site-header">
      <div className="page-width site-header-inner">
        <Link href={legal ? '/' : '#topo'} aria-label="Só+1, início">
          <Image className="site-logo" src="/logo.svg" alt="" width="76" height="46" unoptimized />
        </Link>
        <nav className="site-nav" aria-label="Principal">
          {links.map(([label, id]) => <a key={id} href={`${prefix}#${id}`}>{label}</a>)}
        </nav>
        <a className="header-login" href="https://app.so-mais-um.com/login">Entrar</a>
        <a className="button button-primary" href="https://app.so-mais-um.com/register">Criar conta</a>
        <MenuCelular links={links.map(([label, id]) => ({ label, href: `${prefix}#${id}` }))} />
      </div>
    </header>
  )
}
