import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { FALLBACK_SPORTS } from '@/lib/sports'
import IconeModalidade, { ICONES_DESENHADOS } from './IconeModalidade'

describe('IconeModalidade', () => {
  it('tem desenho próprio para as doze modalidades do fallback, e nada além', () => {
    expect([...ICONES_DESENHADOS].sort()).toEqual(FALLBACK_SPORTS.map((s) => s.icon).sort())
  })

  it('é SVG fora da árvore de acessibilidade — o nome da modalidade já está ao lado', () => {
    const { container } = render(<IconeModalidade icon="volei" />)

    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
    expect(container.textContent).toBe('')
  })

  it('usa viewBox 24 e currentColor, sem gradientes nem cores fixas', () => {
    const { container } = render(<IconeModalidade icon="beach-tennis" />)
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 24 24')
    expect(container.innerHTML).not.toMatch(/linearGradient|radialGradient|#[0-9a-f]{3,8}/i)
  })

  it('desenha uma bola neutra, e não nada, para modalidade que ainda não tem desenho', () => {
    const { container } = render(<IconeModalidade icon="modalidade-nova" />)

    expect(container.querySelector('svg circle')).not.toBeNull()
  })
})
