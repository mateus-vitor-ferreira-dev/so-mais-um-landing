import Link from 'next/link'
import type { ReactNode } from 'react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'

export const LEGAL_LAST_UPDATED = '30 de outubro de 2026'

type LegalDocumentProps = {
  title: string
  description: string
  children: ReactNode
}

export default function LegalDocument({ title, description, children }: LegalDocumentProps) {
  return (
    <div className="legal-shell">
      <Navbar legal />
      <main className="legal-main">
        <h1>{title}</h1>
        <p className="legal-description">{description}</p>
        <p className="legal-updated">Última atualização: <time dateTime="2026-10-30">{LEGAL_LAST_UPDATED}</time></p>
        <aside aria-label="Aviso sobre revisão jurídica" className="legal-warning">
          <p>
            <strong>Minuta para revisão jurídica.</strong> Este documento não deve ser publicado em produção antes da aprovação do responsável jurídico da Só+1.
          </p>
        </aside>
        <article className="legal-document">{children}</article>
        <nav aria-label="Outros documentos legais" className="legal-links">
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          <Link href="/termos-de-uso">Termos de Uso</Link>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
