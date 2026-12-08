// Edita aquí los datos principales. El año 2027 es provisional hasta confirmarlo.
const year = 2027
const month = 1
const day = 9
const ceremonyHour = 18
const ceremonyMinute = 0
const receptionHour = 19
const receptionMinute = 30
const pad = n => String(n).padStart(2, '0')
const dateBase = `${year}-${pad(month)}-${pad(day)}`
const date = new Date(`${dateBase}T12:00:00-06:00`)
const timeZone = 'America/Mexico_City'
const formatDate = options => new Intl.DateTimeFormat('es-MX', { timeZone, ...options }).format(date)
const formatTime = (hour, minute) => `${hour % 12 || 12}:${pad(minute)} ${hour >= 12 ? 'p. m.' : 'a. m.'}`
const maps = address => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export const invitation = {
  name: 'Camila Guadalupe',
  firstName: 'Camila',
  secondName: 'Guadalupe',
  initials: 'CG',
  event: 'Mis XV años',
  date: {
    year, month, day,
    label: formatDate({ day: 'numeric', month: 'long', year: 'numeric' }),
    weekday: formatDate({ weekday: 'long' }),
    monthName: formatDate({ month: 'long' }),
    short: `${pad(day)} · ${pad(month)} · ${year}`,
    // Hora local de León, Guanajuato (UTC-06:00 en enero de 2027).
    target: `${dateBase}T${pad(ceremonyHour)}:${pad(ceremonyMinute)}:00-06:00`,
  },
  message: 'Hay momentos que se guardan para siempre en el corazón. Con mucha ilusión, quiero compartir contigo la alegría de mis quince años. Tu presencia hará que este día sea todavía más especial.',
  events: [
    {
      type: 'Misa', icon: 'church',
      place: 'Templo de Santa Teresita',
      time: formatTime(ceremonyHour, ceremonyMinute),
      address: 'República de Chile 114, Col. Bellavista',
      mapUrl: maps('Templo de Santa Teresita, República de Chile 114, Col. Bellavista, León, Guanajuato, México'),
    },
    {
      type: 'Recepción', icon: 'party',
      place: 'Salón Extravaganza',
      time: formatTime(receptionHour, receptionMinute),
      address: 'Blvd. Mariano Escobedo 4821 Pte., Col. Cd. Satélite',
      mapUrl: maps('Salón Extravaganza, Blvd. Mariano Escobedo 4821 Pte., Col. Cd. Satélite, León, Guanajuato, México'),
    },
  ],
  dressCode: 'Formal',
  rsvp: {
    phone: '524779086620',
    options: [
      { value: 'yes', label: 'Sí, con gusto asistiré' },
      { value: 'no', label: 'No podré asistir' },
    ],
  },
  // Si la familia elige una canción y tienes permiso para usarla, coloca musica.mp3
  // en public/audio/ y cambia null por '/audio/musica.mp3'.
  music: null,
}

export function whatsappUrl(name, response) {
  const option = invitation.rsvp.options.find(item => item.value === response)
  if (!name.trim() || !option) return null
  const message = `¡Hola! 👋\n\nConfirmación de asistencia a los XV años de ${invitation.name}.\n\nNombre: ${name.trim()}\nRespuesta: ${option.label}\n\n¡Muchas gracias!`
  return `https://wa.me/${invitation.rsvp.phone}?text=${encodeURIComponent(message)}`
}
