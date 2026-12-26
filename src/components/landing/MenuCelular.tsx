'use client'

import Icone from './Icone'

/** O `popover` do navegador já fecha com Esc e com toque fora, e devolve o foco ao botão. */
export default function MenuCelular({ links }: { links: Array<{ label: string; href: string }> }) {
  return (
    <>
      <button type="button" className="menu-button" popoverTarget="menu-celular" aria-label="Menu"><Icone nome="menu" /></button>
      <nav id="menu-celular" className="menu-panel" popover="auto" aria-label="Menu" onClick={(event) => {
        if ((event.target as Element).closest('a')) event.currentTarget.hidePopover()
      }}>
        {links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      </nav>
    </>
  )
}
