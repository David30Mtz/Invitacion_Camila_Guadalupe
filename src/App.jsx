import { useCallback, useEffect, useRef, useState } from 'react'
import { invitation } from './data/invitation.js'
import Intro from './components/Intro.jsx'
import Envelope from './components/Envelope.jsx'
import { Icon } from './components/Decor.jsx'

import {
  Hero,
  Welcome,
  Godparents,
  Countdown,
  EventInfo,
  DressCode,
  Gifts,
  Rsvp,
  Closing
} from './components/Sections.jsx'

export default function App() {
  const [step, setStep] = useState('intro')
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const finish = useCallback(() => {
    setStep('content')
  }, [])

  const open = () => {
    setStep('envelope')

    if (audioRef.current) {
      audioRef.current.volume = .3
      audioRef.current.play().catch(() => {})
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  const toggleMusic = () => {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }

  return (
    <>
      {invitation.music && (
        <audio
          ref={audioRef}
          src={invitation.music}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      )}

      {step === 'intro' && (
        <Intro onOpen={open} />
      )}

      {step === 'envelope' && (
        <Envelope onFinish={finish} />
      )}

      {step === 'content' && (
        <main className="invitation-content">
          <Hero />
          <Welcome />
          <Godparents />
          <Countdown />
          <EventInfo />
          <DressCode />
          <Gifts />
          <Rsvp />
          <Closing />
        </main>
      )}

      {invitation.music && step !== 'intro' && (
        <button
          type="button"
          className="music-button"
          onClick={toggleMusic}
          aria-label={
            playing
              ? 'Pausar música'
              : 'Reproducir música'
          }
        >
          <Icon
            name={playing ? 'volume' : 'mute'}
            size={20}
          />
        </button>
      )}
    </>
  )
}