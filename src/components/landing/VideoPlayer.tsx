'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'

interface VideoPlayerProps {
  number: 1 | 2 | 3
  title: string
  duration: string
  posterAlt: string
  transcript: string
  eager?: boolean
}

export default function VideoPlayer({ number, title, duration, posterAlt, transcript, eager = false }: VideoPlayerProps) {
  const [started, setStarted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const label = `Assistir: ${title}, ${duration}`

  function start() {
    document.querySelectorAll('video').forEach((video) => video.pause())
    setStarted(true)
    queueMicrotask(() => {
      videoRef.current?.focus()
      void videoRef.current?.play()
    })
  }

  return (
    <figure className="video-figure">
      {started ? (
        <video ref={videoRef} controls autoPlay playsInline preload="none" aria-label={label}>
          <source src={`/videos/video-${number}.mp4`} type="video/mp4" />
          <track default kind="captions" srcLang="pt-BR" label="Português" src={`/videos/video-${number}.vtt`} />
          Seu navegador não consegue reproduzir este vídeo.
        </video>
      ) : (
        <button type="button" className="video-cover" onClick={start} aria-label={label}>
          <Image src={`/videos/capa-${number}.webp`} alt={posterAlt} width={1024} height={576} loading={eager ? 'eager' : 'lazy'} priority={eager} unoptimized />
          <span className="video-play">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13L19 12z" /></svg>
            {title}<small>{duration}</small>
          </span>
        </button>
      )}
      <figcaption>
        <details>
          <summary>Ler o que o vídeo diz</summary>
          <p>{transcript}</p>
        </details>
      </figcaption>
    </figure>
  )
}
