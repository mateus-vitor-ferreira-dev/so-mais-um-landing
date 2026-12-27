import Image from 'next/image'

export default function ErrorPage({ retry }: { retry?: () => void }) {
  return (
    <main className="error-main">
      <div className="page-width error-content">
        <Image className="site-logo" src="/logo.svg" alt="Só+1" width={76} height={46} unoptimized />
        <h1>{retry ? 'Algo deu errado' : 'Página não encontrada'}</h1>
        {retry ? (
          <p>
            Tente de novo. Se continuar, <a href="mailto:contato@so-mais-um.com">fale com a gente</a>.
          </p>
        ) : (
          <p>O endereço mudou ou não existe mais.</p>
        )}
        <div className="actions">
          {retry && (
            <button className="button button-primary" type="button" onClick={() => retry()}>
              Tentar de novo
            </button>
          )}
          {/* O link precisa recarregar a página mesmo se o roteador estiver em erro. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className={retry ? 'button button-secondary' : 'button button-primary'} href="/">
            Voltar ao início
          </a>
        </div>
      </div>
    </main>
  )
}
