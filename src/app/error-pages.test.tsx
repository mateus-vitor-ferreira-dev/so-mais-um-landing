import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import NotFound from './not-found'
import ErrorPage from './error'
import GlobalError from './global-error'

describe('páginas de erro', () => {
  it('explica que a página não existe e oferece um link para o início', () => {
    render(<NotFound />)

    expect(screen.getByRole('heading', { name: 'Página não encontrada', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('O endereço mudou ou não existe mais.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
  })

  it('oferece recuperação no erro de renderização', () => {
    const retry = vi.fn()
    render(<ErrorPage retry={retry} />)

    expect(screen.getByRole('heading', { name: 'Algo deu errado', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'fale com a gente' })).toHaveAttribute('href', 'mailto:contato@so-mais-um.com')
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
    fireEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(retry).toHaveBeenCalledExactlyOnceWith()
  })

  it('oferece recuperação no documento próprio do erro global', () => {
    const retry = vi.fn()
    const container = document.implementation.createHTMLDocument()
    render(<GlobalError retry={retry} />, { container })

    expect(container.documentElement.lang).toBe('pt-BR')
    expect(container.body.querySelector('h1')?.textContent).toBe('Algo deu errado')
    expect(container.body.querySelector('p')?.textContent).toBe('Tente de novo. Se continuar, fale com a gente.')
    const link = container.body.querySelector('.actions a')
    expect(link?.textContent.trim()).toBe('Voltar ao início')
    expect(link?.getAttribute('href')).toBe('/')
    const button = container.body.querySelector('button')!
    expect(button.textContent.trim()).toBe('Tentar de novo')
    fireEvent(button, new MouseEvent('click', { bubbles: true }))
    expect(retry).toHaveBeenCalledExactlyOnceWith()
  })
})
