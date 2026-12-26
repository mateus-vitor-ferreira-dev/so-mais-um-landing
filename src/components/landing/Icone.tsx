import type { ReactNode } from 'react'

/** Ícones de traço da página, no mesmo desenho dos das modalidades. Sempre ao lado de um texto. */
const DESENHOS = {
  whatsapp: <><path d="M3 21l1.65-3.8a9 9 0 113.4 2.9z" /><path d="M9 10a.5.5 0 001 0V9a.5.5 0 00-1 0v1a5 5 0 005 5h1a.5.5 0 000-1h-1a.5.5 0 000 1" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7.5l9 6 9-6" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v0" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  pausar: <path d="M9 6v12M15 6v12" />,
  continuar: <path d="M8 5.5v13L18.5 12z" />,
  chuva: <path d="M4 14.9A7 7 0 1115.7 8h1.8a4.5 4.5 0 012.5 8.2M8 15v4M12 17v4M16 15v4" />,
  convite: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" /></>,
  agenda: <><rect x="3" y="4.5" width="18" height="16.5" rx="2" /><path d="M16 2.5v4M8 2.5v4M3 10h18M8.5 15.5l2.5 2.5 4.5-4.5" /></>,
  trofeu: <path d="M7 3h10v6a5 5 0 01-10 0zM7 5H4v1.5A3.5 3.5 0 007.5 10M17 5h3v1.5a3.5 3.5 0 01-3.5 3.5M12 14v6M8 20.5h8" />,
  dividir: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8M12 8v0M12 16v0" /></>,
  pessoa: <><circle cx="9" cy="7.5" r="4" /><path d="M2.5 20.5v-1.5a4 4 0 014-4h5a4 4 0 014 4v1.5M16 11.5l2 2 3.5-3.5" /></>,
} satisfies Record<string, ReactNode>

export type NomeDoIcone = keyof typeof DESENHOS

export default function Icone({ nome }: { nome: NomeDoIcone }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{DESENHOS[nome]}</svg>
}
