import { invitation } from '../data/invitation.js'
import { Ambient, Icon, Monogram, Ornament } from './Decor.jsx'

export default function Intro({ onOpen }) {
  return <section className="intro full-scene rose-scene" aria-labelledby="intro-title">
    <Ambient />
    <div className="scene-frame" aria-hidden="true" />
    <div className="intro__halo" aria-hidden="true" />
    <div className="intro__content">
      <Monogram />
      <p className="eyebrow intro__eyebrow">Una invitación muy especial</p>
      <h1 id="intro-title" className="name-title"><span>{invitation.firstName}</span><em>{invitation.secondName}</em></h1>
      <Ornament />
      <p className="intro__occasion">Mis XV años</p>
      <p className="intro__date">{invitation.date.label}</p>
      <button className="button button--ivory" onClick={onOpen}><Icon name="mail" size={19}/> Abrir invitación</button>
      <p className="intro__hint">Una noche para recordar</p>
    </div>
  </section>
}
