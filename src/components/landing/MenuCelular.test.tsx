import { expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import MenuCelular from './MenuCelular'

it('o botão abre o painel certo, e escolher um link fecha', () => {
  const { container } = render(<MenuCelular links={[{ label: 'Para jogar', href: '#jogar' }]} />)
  const panel = container.querySelector('nav')!
  expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('popovertarget', panel.id)
  panel.hidePopover = vi.fn()
  fireEvent.click(panel)
  expect(panel.hidePopover).not.toHaveBeenCalled()
  fireEvent.click(screen.getByText('Para jogar'))
  expect(panel.hidePopover).toHaveBeenCalledOnce()
})
