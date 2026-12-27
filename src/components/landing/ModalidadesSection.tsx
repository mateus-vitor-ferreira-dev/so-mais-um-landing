'use client'

import { useEffect, useRef, useState } from 'react'
import type { Sport } from '@/lib/sports'
import Icone from './Icone'
import IconeModalidade from './IconeModalidade'

function SportList({ sports, hidden = false }: { sports: Sport[]; hidden?: boolean }) {
  return (
    <ul className="sport-list" aria-hidden={hidden || undefined}>
      {sports.map((sport) => <li key={sport.id}><IconeModalidade icon={sport.icon} />{sport.label}</li>)}
    </ul>
  )
}

export default function ModalidadesSection({ sports }: { sports: Sport[] }) {
  const tracksRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  const hoverRef = useRef(false)
  const [paused, setPaused] = useState(false)

  function togglePause() {
    pausedRef.current = !pausedRef.current
    setPaused(pausedRef.current)
  }

  useEffect(() => {
    const tracks = tracksRef.current
    if (!tracks) return
    const rows = [...tracks.querySelectorAll<HTMLElement>('.sport-row')]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches) return

    let x = 0
    let velocity = 0
    let width = rows[0]?.firstElementChild?.getBoundingClientRect().width || 1
    let last = performance.now()
    let frame = 0
    let visible = true
    let drag: { x: number; time: number; sign: number } | null = null

    const paint = () => {
      const position = ((x % width) + width) % width
      if (rows[0]) rows[0].style.transform = `translate3d(${-position}px,0,0)`
      if (rows[1]) rows[1].style.transform = `translate3d(${position - width}px,0,0)`
    }
    const step = (now: number) => {
      const delta = Math.min(now - last, 50) / 1000
      last = now
      if (!drag) {
        velocity *= Math.pow(.04, delta)
        x += velocity * delta + (pausedRef.current || hoverRef.current ? 0 : 26 * delta)
      }
      paint()
      frame = visible ? requestAnimationFrame(step) : 0
    }
    const start = () => {
      if (!frame && visible && !calm.matches) {
        last = performance.now()
        frame = requestAnimationFrame(step)
      }
    }
    const measure = () => { width = rows[0]?.firstElementChild?.getBoundingClientRect().width || 1 }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start() })
    observer.observe(tracks)
    window.addEventListener('resize', measure)

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return
      drag = { x: event.clientX, time: event.timeStamp, sign: (event.target as Element).closest('.sport-row') === rows[1] ? 1 : -1 }
      velocity = 0
      tracks.setPointerCapture(event.pointerId)
      tracks.classList.add('is-dragging')
      start()
    }
    const move = (event: PointerEvent) => {
      if (!drag) return
      const distance = (event.clientX - drag.x) * drag.sign
      const elapsed = Math.max(event.timeStamp - drag.time, 1)
      x += distance
      velocity = distance / elapsed * 1000
      drag = { ...drag, x: event.clientX, time: event.timeStamp }
    }
    const up = (event: PointerEvent) => {
      if (!drag) return
      if (event.timeStamp - drag.time > 80) velocity = 0
      drag = null
      tracks.classList.remove('is-dragging')
      start()
    }
    tracks.addEventListener('pointerdown', down)
    tracks.addEventListener('pointermove', move)
    tracks.addEventListener('pointerup', up)
    tracks.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', measure)
      tracks.removeEventListener('pointerdown', down)
      tracks.removeEventListener('pointermove', move)
      tracks.removeEventListener('pointerup', up)
      tracks.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <section id="modalidades" className="landing-section">
      <div className="page-width modalities-heading">
        <h2>Doze jeitos de entrar em quadra</h2>
        <button type="button" className="pause-button" aria-pressed={paused} onClick={togglePause}><Icone nome={paused ? 'continuar' : 'pausar'} /><span>{paused ? 'Continuar' : 'Pausar'}</span></button>
      </div>
      <div
        ref={tracksRef}
        className="tracks"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') hoverRef.current = true }}
        onPointerLeave={() => { hoverRef.current = false }}
      >
        <div className="sport-row"><SportList sports={sports} /><SportList sports={sports} hidden /></div>
        <div className="sport-row" aria-hidden="true"><SportList sports={[...sports].reverse()} /><SportList sports={[...sports].reverse()} /></div>
      </div>
    </section>
  )
}
