import { useEffect } from 'react'
import { invitation } from '../data/invitation.js'
import { Ambient, Botanical, Ornament } from './Decor.jsx'

export default function Envelope({ onFinish }) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(onFinish, reduced ? 100 : 4400)
    return () => window.clearTimeout(timer)
  }, [onFinish])
  return <section className="envelope-scene full-scene rose-scene" aria-label="Abriendo tu invitación">
    <Ambient />
    <div className="scene-frame" aria-hidden="true" />
    <div className="envelope-wrap" aria-hidden="true">
      <div className="envelope">
        <div className="envelope__back" />
        <div className="envelope__letter"><Botanical className="letter__flowers"/><small>MIS XV AÑOS</small><p>{invitation.firstName}</p><em>{invitation.secondName}</em><Ornament/><small>{invitation.date.short}</small></div>
        <div className="envelope__front envelope__front--left" />
        <div className="envelope__front envelope__front--right" />
        <div className="envelope__front envelope__front--bottom" />
        <div className="envelope__flap" />
        <div className="envelope__seal">{invitation.initials}</div>
      </div>
    </div>
    <p className="envelope-caption eyebrow">Una noche que guardaré en mi corazón</p>
    <button type="button" className="envelope-skip" onClick={onFinish}>Omitir animación</button>
  </section>
}
