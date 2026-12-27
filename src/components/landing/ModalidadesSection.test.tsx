import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FALLBACK_SPORTS } from '@/lib/sports'
import ModalidadesSection from './ModalidadesSection'

describe('ModalidadesSection', () => {
  it('mantém os clones e a segunda fila fora do leitor de tela', () => {
    const { container } = render(<ModalidadesSection sports={FALLBACK_SPORTS} />)
    expect(container.querySelectorAll('.sport-row')).toHaveLength(2)
    expect(container.querySelectorAll('.sport-list[aria-hidden="true"]')).toHaveLength(1)
    expect(container.querySelectorAll('.sport-row[aria-hidden="true"]')).toHaveLength(1)
  })

  it('o botão alterna pausa e continuação', async () => {
    render(<ModalidadesSection sports={FALLBACK_SPORTS} />)
    const button = screen.getByRole('button', { name: 'Pausar' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(button)
    expect(screen.getByRole('button', { name: 'Continuar' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('a folha de estilo paralisa as filas com menos movimento', async () => {
    const css = await import('node:fs').then(({ readFileSync }) => readFileSync('src/app/globals.css', 'utf8'))
    const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'))
    expect(reduced).toContain('.sport-row { width: auto; transform: none !important; }')
    expect(reduced).toContain('.pause-button { display: none; }')
  })
})
