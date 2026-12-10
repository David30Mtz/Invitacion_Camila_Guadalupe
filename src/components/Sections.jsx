import { useEffect, useRef, useState } from 'react'
import { invitation, whatsappUrl } from '../data/invitation.js'

import {
  Ambient,
  Botanical,
  Icon,
  Monogram,
  Ornament
} from './Decor.jsx'

export function Reveal({
  children,
  className = '',
  delay = 0
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current

    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: .12 }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Heading({
  eyebrow,
  title,
  description,
  id
}) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>

      <Ornament />

      {description && (
        <p className="section-copy">
          {description}
        </p>
      )}
    </Reveal>
  )
}

/* PORTADA */

export function Hero() {
  return (
    <section
      className="hero rose-scene full-scene"
      aria-labelledby="hero-title"
    >
      <Ambient />

      <div className="hero__arch" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__content">
        <p className="eyebrow">Mis quince años</p>

        <div className="hero__xv" aria-hidden="true">
          XV
        </div>

        <h1 id="hero-title" className="name-title">
          <span>{invitation.firstName}</span>
          <em>{invitation.secondName}</em>
        </h1>

        <Ornament />

        <div className="hero__date">
          <span>{invitation.date.weekday}</span>

          <strong>
            {String(invitation.date.day).padStart(2, '0')}
          </strong>

          <span>
            {invitation.date.monthName}
            <br />
            {invitation.date.year}
          </span>
        </div>

        <a
          className="hero__scroll"
          href="#bienvenida"
          aria-label="Ver detalles de la invitación"
        >
          <Icon name="arrow" size={20} />
        </a>
      </div>
    </section>
  )
}

/* BIENVENIDA */

export function Welcome() {
  return (
    <section
      className="section welcome"
      id="bienvenida"
      aria-labelledby="welcome-title"
    >
      <Botanical className="welcome__flowers" />

      <div className="section-inner welcome__inner">
        <Heading
          eyebrow="Con mucha ilusión"
          title="Un sueño hecho realidad"
          id="welcome-title"
        />

        <Reveal className="welcome__paper">
          <span
            className="welcome__quote"
            aria-hidden="true"
          >
            “
          </span>

          <p className="welcome__message">
            {invitation.message}
          </p>

          <p className="signature">
            Con cariño, {invitation.firstName}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* PADRINOS */

export function Godparents() {
  return (
    <section
      className="section godparents-section"
      aria-labelledby="godparents-title"
    >
      <Botanical className="godparents__flowers" />

      <div className="section-inner">
        <Heading
          eyebrow="Personas muy especiales"
          title="Mis padrinos"
          id="godparents-title"
          description="Gracias por acompañarme y ser parte de este momento tan especial en mi vida."
        />

        <Reveal className="godparents-card">
          <div className="icon-circle">
            <Icon name="heart" size={28} />
          </div>

          <div className="godparents__names">
            <h3>
              {invitation.godparents.godfather}
            </h3>

            <span className="godparents__ampersand">
              &amp;
            </span>

            <h3>
              {invitation.godparents.godmother}
            </h3>
          </div>

          <Ornament />

          <p className="godparents__message">
            Con todo mi cariño y gratitud.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* CUENTA REGRESIVA */

function remaining(now = Date.now()) {
  const seconds = Math.max(
    0,
    Math.floor(
      (Date.parse(invitation.date.target) - now) / 1000
    )
  )

  return {
    total: seconds,

    units: [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60
    ]
  }
}

export function Countdown() {
  const [time, setTime] = useState(remaining)

  useEffect(() => {
    const timer = setInterval(
      () => setTime(remaining()),
      1000
    )

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      className="section countdown rose-scene"
      aria-labelledby="count-title"
    >
      <Ambient />

      <div className="section-inner">
        <Heading
          eyebrow="Cada instante nos acerca"
          title="Falta muy poco"
          id="count-title"
          description="Estoy contando los días para celebrar contigo."
        />

        <Reveal className="count-grid">
          {['Días', 'Horas', 'Minutos', 'Segundos'].map(
            (label, index) => (
              <div className="count-tile" key={label}>
                <strong>
                  {String(time.units[index]).padStart(2, '0')}
                </strong>

                <span>{label}</span>
              </div>
            )
          )}
        </Reveal>

        <p className="count-note">
          {time.total === 0
            ? 'La fecha de la celebración ha llegado.'
            : invitation.date.label}
        </p>
      </div>
    </section>
  )
}

/* CALENDARIO */

function Calendar() {
  const {
    year,
    month,
    day,
    monthName
  } = invitation.date

  const offset =
    (new Date(year, month - 1, 1).getDay() + 6) % 7

  const total =
    new Date(year, month, 0).getDate()

  const cells = Array.from(
    { length: Math.ceil((offset + total) / 7) * 7 },
    (_, i) => i - offset + 1
  )

  function saveDate() {
    const start = new Date(invitation.date.target)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z')

    const stamp = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z')

    const escape = value =>
      String(value)
        .replace(/\\/g, '\\\\')
        .replace(/\r?\n/g, '\\n')
        .replace(/,/g, '\\,')
        .replace(/;/g, '\\;')

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Red Orbe Studio//Invitacion XV//ES',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:camila-xv-${start}@redorbe.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `SUMMARY:${escape('XV años de ' + invitation.name)}`,
      `LOCATION:${escape(invitation.events[0].place + ', ' + invitation.events[0].address + ', León, Guanajuato')}`,
      `DESCRIPTION:${escape(
        invitation.events
          .map(event =>
            `${event.type}: ${event.time} - ${event.place}, ${event.address}`
          )
          .join('\n')
      )}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ]

    const url = URL.createObjectURL(
      new Blob(
        [lines.join('\r\n') + '\r\n'],
        { type: 'text/calendar;charset=utf-8' }
      )
    )

    const link = document.createElement('a')

    link.href = url
    link.download = 'XV-Camila-Guadalupe.ics'

    document.body.append(link)
    link.click()
    link.remove()

    setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }

  return (
    <Reveal className="calendar-card">
      <div className="calendar-card__heading">
        <p className="eyebrow">Reserva este día</p>

        <h3>
          {monthName} <span>{year}</span>
        </h3>
      </div>

      <div
        className="calendar-grid"
        aria-label={`${monthName} ${year}`}
      >
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(
          (label, i) => (
            <span
              className="calendar-weekday"
              key={`w${i}`}
            >
              {label}
            </span>
          )
        )}

        {cells.map((n, i) =>
          n < 1 || n > total ? (
            <span key={i} />
          ) : (
            <span
              key={i}
              className={
                n === day
                  ? 'calendar-day calendar-day--event'
                  : 'calendar-day'
              }
              aria-label={
                n === day
                  ? `${n}, día del evento`
                  : undefined
              }
            >
              {n}

              {n === day && (
                <i aria-hidden="true">♥</i>
              )}
            </span>
          )
        )}
      </div>

      <button
        className="button button--rose"
        type="button"
        onClick={saveDate}
      >
        <Icon name="calendar" size={18} />
        Guardar la fecha
      </button>

      <p className="calendar-note">
        Agrega la celebración a tu calendario.
      </p>
    </Reveal>
  )
}

/* MISA Y RECEPCIÓN */

export function EventInfo() {
  return (
    <section
      className="section event-info"
      aria-labelledby="event-title"
    >
      <div className="section-inner">
        <Heading
          eyebrow="Acompáñame"
          title="El gran día"
          id="event-title"
          description="Te comparto los lugares y horarios de mi celebración."
        />

        <Calendar />

        <div className="event-grid">
          {invitation.events.map((event, index) => (
            <Reveal
              key={event.type}
              delay={index * 100}
              className="event-card-wrap"
            >
              <article className="event-card">
                <div
                  className="event-card__number"
                  aria-hidden="true"
                >
                  0{index + 1}
                </div>

                <div className="icon-circle">
                  <Icon name={event.icon} size={27} />
                </div>

                <p className="eyebrow">{event.type}</p>

                <h3>{event.place}</h3>

                <Ornament />

                <p className="event-time">
                  <Icon name="clock" size={17} />
                  {event.time}
                </p>

                <p className="event-date">
                  {invitation.date.label}
                </p>

                <p className="event-address">
                  <Icon name="pin" size={17} />

                  <span>
                    {event.address}
                    <br />
                    León, Guanajuato
                  </span>
                </p>

                <a
                  className="button button--rose"
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="pin" size={17} />
                  Ver ubicación
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* CÓDIGO DE VESTIMENTA */

export function DressCode() {
  return (
    <section
      className="section dress-section"
      aria-labelledby="dress-title"
    >
      <div className="section-inner">
        <Heading
          eyebrow="Para esta ocasión"
          title="Código de vestimenta"
          id="dress-title"
        />

        <Reveal className="dress-card">
          <div className="dress-icons">
            <Icon name="dress" size={58} />
            <span />
            <Icon name="suit" size={58} />
          </div>

          <h3>{invitation.dressCode}</h3>

          <p>
            Nos encantará verte con tu atuendo formal.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* LLUVIA DE SOBRES */

export function Gifts() {
  return (
    <section
      className="section gifts-section"
      aria-labelledby="gifts-title"
    >
      <div className="section-inner">
        <Heading
          eyebrow="Un detalle de cariño"
          title={invitation.gifts.title}
          id="gifts-title"
        />

        <Reveal className="gifts-card">
          <div
            className="gifts__illustration"
            aria-hidden="true"
          >
            <span className="gifts__spark gifts__spark--one">
              ✧
            </span>

            <span className="gifts__spark gifts__spark--two">
              ✦
            </span>

            <span className="gifts__spark gifts__spark--three">
              ✧
            </span>

            <div className="gifts__envelope gifts__envelope--left">
              <Icon name="mail" size={76} />
            </div>

            <div className="gifts__envelope gifts__envelope--right">
              <Icon name="mail" size={76} />
            </div>

            <div className="gifts__envelope gifts__envelope--main">
              <Icon name="mail" size={100} />
            </div>
          </div>

          <p className="gifts__message">
            {invitation.gifts.message}
          </p>

          <Ornament />

          <p className="gifts__thanks">
            ¡Gracias por tu cariño!
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* CONFIRMACIÓN DE ASISTENCIA */

export function Rsvp() {
  const [name, setName] = useState('')
  const [response, setResponse] = useState('')
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState(false)

  function submit(e) {
    e.preventDefault()

    if (!name.trim()) {
      setError('Por favor, escribe tu nombre.')
      return
    }

    if (!response) {
      setError('Selecciona una opción de asistencia.')
      return
    }

    const url = whatsappUrl(name, response)

    if (!url) return

    setError('')
    setPrepared(true)

    window.open(
      url,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section
      className="section rsvp rose-scene"
      aria-labelledby="rsvp-title"
    >
      <Ambient />

      <div className="section-inner">
        <Heading
          eyebrow="Celebremos juntos"
          title="Confirma tu asistencia"
          id="rsvp-title"
          description="¿Podrás acompañarme en este día tan especial?"
        />

        <Reveal className="rsvp-card">
          <div className="icon-circle">
            <Icon name="heart" size={25} />
          </div>

          <form onSubmit={submit} noValidate>
            <label
              htmlFor="guest-name"
              className="form-label"
            >
              Tu nombre
            </label>

            <input
              id="guest-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={120}
              value={name}
              placeholder="Escribe tu nombre completo"
              onChange={e => {
                setName(e.target.value)
                setError('')
                setPrepared(false)
              }}
              required
            />

            <fieldset>
              <legend className="form-label">
                ¿Asistirás?
              </legend>

              {invitation.rsvp.options.map(option => (
                <label
                  key={option.value}
                  className={`rsvp-option ${
                    response === option.value
                      ? 'rsvp-option--selected'
                      : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value={option.value}
                    checked={response === option.value}
                    onChange={e => {
                      setResponse(e.target.value)
                      setError('')
                      setPrepared(false)
                    }}
                  />

                  <span>{option.label}</span>

                  {response === option.value && (
                    <Icon name="check" size={17} />
                  )}
                </label>
              ))}
            </fieldset>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="button button--rose rsvp-submit"
              type="submit"
            >
              <Icon name="send" size={18} />
              Confirmar por WhatsApp
            </button>

            {prepared && (
              <p className="form-note" role="status">
                Envía el mensaje en WhatsApp para completar
                tu confirmación.{' '}

                <a
                  href={whatsappUrl(name, response) || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir WhatsApp de nuevo
                </a>.
              </p>
            )}

            {!prepared && (
              <p className="form-note">
                Se abrirá WhatsApp con tu respuesta lista
                para enviar.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* DESPEDIDA */

export function Closing() {
  return (
    <footer className="closing">
      <Botanical className="closing__flowers" />

      <Reveal className="closing__content">
        <Monogram />

        <p className="eyebrow">
          Gracias por ser parte de mi historia
        </p>

        <h2>¡Te espero!</h2>

        <p className="signature">
          {invitation.name}
        </p>

        <Ornament />

        <p className="closing__date">
          {invitation.date.label}
        </p>
      </Reveal>
    </footer>
  )
}