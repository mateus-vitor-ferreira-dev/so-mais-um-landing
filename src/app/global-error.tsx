'use client'

import ErrorPage from '@/components/ErrorPage'
import './globals.css'

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="pt-BR">
      <body className="error-body">
        <title>Algo deu errado | Só+1</title>
        <ErrorPage retry={retry} />
      </body>
    </html>
  )
}
