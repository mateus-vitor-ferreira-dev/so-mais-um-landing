import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { FALLBACK_SPORTS } from '@/lib/sports'
import LandingPage from '@/app/page'
import { metadata } from '@/app/layout'
import FAQSection from './FAQSection'
import Navbar from './Navbar'
import OwnerSection from './OwnerSection'
import Footer from './Footer'

vi.mock('next/font/google', () => ({ Inter: () => ({ variable: '' }) }))
vi.mock('@/lib/planos', () => ({ getGradeDePlanos: async () => null }))
vi.mock('@/lib/sports', async (original) => {
  const real = await original<typeof import('@/lib/sports')>()
  return { ...real, getSports: async () => real.FALLBACK_SPORTS }
})

describe('contratos da nova landing', () => {
  it('a página inteira não diz pelada nem racha, e fala de vários esportes na abertura', async () => {
    const { container } = render(await LandingPage())
    expect(container.textContent).not.toMatch(/pelada|\bracha\b/i)
    expect(container.querySelector('.hero')).toHaveTextContent(/beach tennis/i)
    expect(container.querySelector('.hero')).toHaveTextContent(/vôlei/i)
    for (const text of [metadata.description, metadata.openGraph?.description, metadata.twitter?.description]) {
      expect(String(text ?? '')).not.toMatch(/pelada|\bracha\b/i)
    }
  })

  it('os títulos começam no h1 e não pulam nível', async () => {
    const { container } = render(await LandingPage())
    const levels = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) => Number(h.tagName[1]))
    expect(levels[0]).toBe(1)
    levels.slice(1).forEach((level, i) => expect(level).toBeLessThanOrEqual(levels[i] + 1))
  })

  it('os links do menu apontam para âncoras que a página monta', async () => {
    const sources = await import('node:fs').then(({ readFileSync }) => [
      'src/app/page.tsx', 'src/components/landing/PlayerSection.tsx',
      'src/components/landing/ModalidadesSection.tsx', 'src/components/landing/OwnerSection.tsx',
      'src/components/landing/FAQSection.tsx',
    ].map((file) => readFileSync(file, 'utf8')).join('\n'))
    const { container } = render(<Navbar />)
    const hrefs = [...container.querySelectorAll('.site-nav a')].map((link) => link.getAttribute('href'))
    expect(hrefs).toEqual(['#jogar', '#modalidades', '#quadra', '#contato'])
    for (const id of ['jogar', 'modalidades', 'quadra', 'contato']) {
      expect(sources).toContain(`id=\"${id}\"`)
    }
  })

  it('não vende o item de roadmap como pronto e não promete exportação pelo perfil', () => {
    const { container } = render(<FAQSection />)
    expect(container).toHaveTextContent('Ainda não temos: avisos pelo WhatsApp')
    expect(container.textContent).not.toMatch(/export(a|ar|e).*perfil/i)
    expect(container).toHaveTextContent(/cópia dos seus dados.*contato.*Política de Privacidade/i)
  })

  it('mantém os contatos aprovados', () => {
    render(<><OwnerSection grade={null} /><FAQSection /><Footer /></>)
    expect(screen.getByRole('link', { name: 'Cadastrar meu espaço' })).toHaveAttribute('href', 'https://wa.me/553591722707?text=Oi!%20Quero%20cadastrar%20meu%20espa%C3%A7o%20no%20S%C3%B3%2B1.')
    expect(screen.getByRole('link', { name: 'Chamar no WhatsApp' })).toHaveAttribute('href', 'https://wa.me/553591722707?text=Oi!%20Vim%20pelo%20site%20do%20S%C3%B3%2B1.')
    expect(screen.getByRole('link', { name: 'Mandar e-mail' })).toHaveAttribute('href', 'mailto:empresa.so.mais.um@gmail.com')
    expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/so_mais1_oficial/')
  })

  it('não há emoji visível e os doze ícones continuam desenhados', async () => {
    vi.resetModules()
    const { default: ModalidadesSection } = await import('./ModalidadesSection')
    const { container } = render(<ModalidadesSection sports={FALLBACK_SPORTS} />)
    expect(container.textContent ?? '').not.toMatch(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u)
    expect(new Set([...container.querySelectorAll('svg[data-modalidade]')].map((svg) => svg.getAttribute('data-modalidade'))).size).toBe(12)
  })
})
