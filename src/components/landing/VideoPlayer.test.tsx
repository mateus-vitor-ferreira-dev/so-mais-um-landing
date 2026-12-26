import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VideoPlayer from './VideoPlayer'

const props = { number: 1 as const, title: 'Vídeo', duration: '10 s', posterAlt: 'Capa', transcript: 'Texto do vídeo.' }

describe('VideoPlayer', () => {
  it('não coloca o mp4 na página antes do clique', () => {
    const { container } = render(<VideoPlayer {...props} />)
    expect(container.querySelector('video, source[src$=".mp4"]')).toBeNull()
    expect(screen.getByRole('img', { name: 'Capa' })).toHaveAttribute('src', '/videos/capa-1.webp')
  })

  it('carrega vídeo e legenda no clique, pausando qualquer outro vídeo', async () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    document.body.insertAdjacentHTML('afterbegin', '<video></video>')
    render(<VideoPlayer {...props} />)

    await userEvent.click(screen.getByRole('button', { name: /assistir: vídeo/i }))

    expect(screen.getByLabelText(/assistir: vídeo/i).querySelector('source')).toHaveAttribute('src', '/videos/video-1.mp4')
    expect(screen.getByLabelText(/assistir: vídeo/i).querySelector('track')).toHaveAttribute('src', '/videos/video-1.vtt')
    expect(pause).toHaveBeenCalled()
  })
})
