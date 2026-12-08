import { useId } from 'react'

// Ornamentación vectorial original; sin fotos ni recursos de terceros.
export function Icon({ name, size = 24, ...props }) {
  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    church: <><path d="M12 2v6M9 5h6M4 22V12l8-6 8 6v10H4ZM9 22v-5a3 3 0 0 1 6 0v5"/><path d="M2 22h20"/></>,
    party: <><path d="m3 21 3-13 10 10-13 3ZM6 8l10 10M14 3l-1 4M20 4l-4 4M21 11l-4 1"/><path d="M8 14h.01M10 17h.01"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18m-13 5h2m4 0h2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    dress: <><path d="M9 3h6l-1 5 2 4 4 9H4l4-9 2-4-1-5ZM9 12h6"/></>,
    suit: <><path d="M8 3 3 7l3 14h12l3-14-5-4-4 7-4-7ZM12 10l-2 3 2 5 2-5-2-3Z"/><path d="M12 18v3"/></>,
    heart: <path d="M20.8 8.6c0 4.2-8.8 10-8.8 10S3.2 12.8 3.2 8.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.9Z"/>,
    arrow: <path d="M12 4v15m-6-6 6 6 6-6"/>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/></>,
    volume: <><path d="M3 9v6h4l5 4V5L7 9H3ZM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></>,
    mute: <><path d="M3 9v6h4l5 4V5L7 9H3ZM16 9l5 6m0-6-5 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>
}

export function Flourish({ className = '' }) {
  return (
    <svg aria-hidden="true" className={`flourish ${className}`} viewBox="0 0 300 300" fill="none">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 282C95 252 155 185 159 111C162 59 130 30 87 17M42 265C124 261 223 220 271 153M73 237C60 175 35 126 10 99M136 192C196 172 237 110 237 62M155 139C124 120 98 90 96 51"/>
        <path d="M77 245Q26 240 21 194Q64 199 77 245ZM99 226Q132 184 177 197Q153 235 99 226ZM137 184Q83 171 67 131Q111 136 137 184ZM156 147Q200 126 217 87Q176 92 156 147ZM155 113Q111 97 111 58Q147 66 155 113ZM137 64Q168 47 176 12Q139 20 137 64ZM185 242Q205 204 251 204Q225 237 185 242ZM225 204Q224 159 264 135Q271 176 225 204ZM49 196Q13 185 7 152Q38 153 49 196Z"/>
        <path d="M52 278Q117 287 146 262Q112 249 52 278ZM116 250Q160 242 172 216Q137 212 116 250ZM196 151Q198 111 173 90Q163 124 196 151ZM237 99Q265 87 279 54Q246 61 237 99Z"/>
        <g transform="translate(84 23)"><path d="M0 0C-26 -18 -36 11 -12 20C-34 33 -10 54 4 28C19 52 42 32 21 17C45 8 31 -18 7 -1C15 -31 -13 -31 0 0Z"/><circle cx="6" cy="13" r="6"/><path d="m2 9 7 7m0-7-6 8"/></g>
        <g transform="translate(237 62) scale(.7)"><path d="M0 0C-26 -18 -36 11 -12 20C-34 33 -10 54 4 28C19 52 42 32 21 17C45 8 31 -18 7 -1C15 -31 -13 -31 0 0Z"/><circle cx="6" cy="13" r="6"/></g>
        <g transform="translate(12 100) scale(.53)"><path d="M0 0C-26 -18 -36 11 -12 20C-34 33 -10 54 4 28C19 52 42 32 21 17C45 8 31 -18 7 -1C15 -31 -13 -31 0 0Z"/><circle cx="6" cy="13" r="6"/></g>
        <circle cx="189" cy="52" r="2.4"/><circle cx="279" cy="118" r="2"/><circle cx="44" cy="112" r="2"/><circle cx="164" cy="252" r="2"/><circle cx="58" cy="63" r="2.4"/>
      </g>
    </svg>
  )
}

// Flores dibujadas en SVG: pétalos superpuestos, nervaduras y ramas de plata.
export function Botanical({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = name => `${uid}-${name}`
  const fill = name => `url(#${id(name)})`
  const blooms = [[116,103,1.04,-15],[216,173,.69,22],[63,205,.62,-31],[174,42,.39,17],[251,245,.36,12]]
  const leaves = [[80,76,-65,.83],[104,171,44,.9],[135,164,-85,.85],[45,136,-54,.75],[154,97,32,.66],[194,126,-30,.78],[201,216,32,.82],[247,198,-30,.7],[88,248,41,.65],[40,245,-57,.6],[155,222,-22,.66],[216,285,56,.7]]
  return <svg className={`botanical ${className}`} aria-hidden="true" viewBox="0 0 320 320" fill="none">
    <defs>
      <linearGradient id={id('petal')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f6dde5"/><stop offset=".46" stopColor="#d69cab"/><stop offset="1" stopColor="#9c5e76"/></linearGradient>
      <linearGradient id={id('inner')} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff0f2"/><stop offset="1" stopColor="#b87990"/></linearGradient>
      <linearGradient id={id('silver')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f9f4f7"/><stop offset=".45" stopColor="#c5bac5"/><stop offset="1" stopColor="#8c778b"/></linearGradient>
      <g id={id('flower')}>
        {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${i*45})`} d="M0 8C-40 3-49-27-28-44C-8-60 29-43 31-23C33-5 16 5 0 8Z" fill={fill('petal')} stroke="#f0c5d3" strokeWidth=".65"/>)}
        {Array.from({length:6},(_,i)=><path key={i} transform={`rotate(${i*60+17}) scale(.64)`} d="M0 8C-40 3-49-27-28-44C-8-60 29-43 31-23C33-5 16 5 0 8Z" fill={fill('inner')} stroke="#f4d4dd" strokeWidth=".8"/>)}
        {Array.from({length:5},(_,i)=><path key={i} transform={`rotate(${i*72+13}) scale(.36)`} d="M0 8C-40 3-49-27-28-44C-8-60 29-43 31-23C33-5 16 5 0 8Z" fill={fill('petal')} stroke="#f3c5d3" strokeWidth="1"/>)}
        <circle r="5.6" fill="#835064"/><path d="M-2 2Q-5-6 4-3Q8 4 0 5" stroke="#f4d3de" strokeWidth="1.6"/>
      </g>
      <g id={id('leaf')}><path d="M0 0Q-23-27 0-66Q26-28 0 0Z" fill={fill('silver')} stroke="#e9dfe8" strokeWidth=".6"/><path d="M0-1V-59M0-14L-10-30M0-23L12-37M0-36L-7-46" stroke="#f8eef5" strokeWidth=".85" opacity=".85"/></g>
    </defs>
    <g stroke={fill('silver')} strokeWidth="1.8" strokeLinecap="round" opacity=".87"><path d="M8 4Q130 52 172 193Q197 263 303 307M8 5Q22 128 85 254M20 16Q156 10 258 94M55 65Q158 153 271 244M79 101Q66 187 28 286M140 144Q219 139 291 181"/><path d="M25 25Q64 62 55 129M95 58Q136 29 174 42M136 130Q211 99 244 130M151 177Q124 230 94 253M214 224Q258 245 251 245"/></g>
    {leaves.map(([x,y,r,z],i)=><use key={i} href={`#${id('leaf')}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`} opacity=".9"/>)}
    <g fill="#f5e2e9" opacity=".8">{[[34,93],[28,101],[43,107],[282,176],[289,184],[277,190],[157,24],[164,19],[174,15],[112,267],[103,274],[117,279]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?3.2:2.1}/>)}</g>
    {blooms.map(([x,y,z,r],i)=><use key={i} href={`#${id('flower')}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`}/>)}
  </svg>
}

const points = [[10,18],[86,15],[19,37],[78,32],[5,61],[94,58],[24,82],[73,86],[48,8],[90,80],[36,92],[62,15],[12,74],[85,43],[32,20],[66,70]]
export function Ambient({ className = '' }) {
  return <div className={`ambient ${className}`} aria-hidden="true">
    <div className="ambient__light" />
    <Botanical className="ambient__bouquet ambient__bouquet--top" />
    <Botanical className="ambient__bouquet ambient__bouquet--bottom" />
    <div className="ambient__particles">{points.map(([x,y], i) => <span key={i} style={{ '--x': `${x}%`, '--y': `${y}%`, '--delay': `${-(i * .67)}s`, '--size': `${i % 4 === 0 ? 6 : 3}px` }} />)}</div>
  </div>
}

export function Ornament({ className = '' }) {
  return <div className={`ornament ${className}`} aria-hidden="true"><span/><b>✧</b><span/></div>
}

export function Monogram({ className = '' }) {
  return <div className={`monogram ${className}`} aria-hidden="true"><span>XV</span><small>C · G</small></div>
}
