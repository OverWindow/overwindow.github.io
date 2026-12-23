import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import type { BusinessCardInfo, Language } from './content.ts'

const copy = {
  ko: { open: 'UNIGATE 명함 보기', title: 'UNIGATE 명함', close: '닫기', drag: '드래그해서 돌려보세요', flip: '뒤집기' },
  en: { open: 'View UNIGATE business card', title: 'UNIGATE business card', close: 'Close', drag: 'Drag to rotate', flip: 'Flip' },
}

type RoleProps = { role: string; card?: BusinessCardInfo; lang: Language }

export default function ProjectRole({ role, card, lang }: RoleProps) {
  const [open, setOpen] = useState(false)
  const text = <span lang="en">{role}</span>
  if (!card) return text

  return (
    <>
      <button
        type="button"
        className="card-trigger"
        aria-haspopup="dialog"
        aria-label={role + ' · ' + copy[lang].open}
        title={copy[lang].open}
        onClick={() => setOpen(true)}
      >
        {text}
        <svg viewBox="0 0 20 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <rect x="1" y="1.5" width="18" height="13" rx="2" />
          <path d="M4.5 6h4m-4 4h7m2-4h2" />
        </svg>
      </button>
      {open && createPortal(
        <BusinessCard card={card} lang={lang} onClose={() => setOpen(false)} />,
        document.body,
      )}
    </>
  )
}

function CardFace({ card, lang, hidden }: { card: BusinessCardInfo; lang: Language; hidden: boolean }) {
  const { title, name, mobile } = card[lang]
  const korean = lang === 'ko'
  return (
    <div className="card-face" lang={lang} aria-hidden={hidden}>
      <svg viewBox="0 0 900 500" role="img" aria-label={`UNIGATE, ${title}, ${name}, Mobile. ${mobile}, E-mail. ${card.email}`}>
        <image href="/unigate.svg" x={korean ? 478 : 480} y={korean ? 70 : 74} width="350" height="61" />
        <g className="card-name" fontWeight="700">
          <text x="90" y={korean ? 244 : 246} fontSize={korean ? 26 : 25} textLength={korean ? 278 : 302} lengthAdjust="spacingAndGlyphs">{title}</text>
          <text x="90" y={korean ? 305 : 308} fontSize={korean ? 45 : 43} letterSpacing={korean ? 3 : 3.5} textLength={korean ? 132 : 290} lengthAdjust="spacingAndGlyphs">{name}</text>
        </g>
        <g fill="#353538" fontSize="25" fontWeight="450" letterSpacing=".6">
          <text x="90" y={korean ? 394 : 399} textLength="82" lengthAdjust="spacingAndGlyphs">Mobile.</text>
          <text x="180" y={korean ? 394 : 399} textLength={korean ? 174 : 209} lengthAdjust="spacingAndGlyphs">{mobile}</text>
          <text x="90" y={korean ? 426 : 431} textLength="82" lengthAdjust="spacingAndGlyphs">E-mail.</text>
          <text x="180" y={korean ? 426 : 431} textLength="281" lengthAdjust="spacingAndGlyphs">{card.email}</text>
        </g>
      </svg>
    </div>
  )
}

type Drag = {
  id: number
  x: number
  y: number
  time: number
  width: number
  yaw: number
  pitch: number
  moved: boolean
}
const radians = Math.PI / 180
const clampTilt = (angle: number) => Math.max(-45, Math.min(45, angle))

function BusinessCard({ card, lang, onClose }: { card: BusinessCardInfo; lang: Language; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const [pose, setPose] = useState({ yaw: 0, pitch: 0, dragging: false, duration: 0 })
  const { yaw, pitch, dragging } = pose
  const turns = Math.round(yaw / 180)
  const back = turns % 2 !== 0
  const t = copy[lang]

  useLayoutEffect(() => {
    dialog.current!.showModal()
  }, [])

  function settle(turn: number) {
    // A small tilt settles sooner than a full 180° turn.
    const target = turn * 180
    const distance = Math.hypot(target - yaw, pitch)
    const duration = 320 + 580 * Math.sqrt(distance / 180)
    setPose({ yaw: target, pitch: 0, dragging: false, duration })
  }

  function flip(direction: number) {
    // Don't stack turns from repeated clicks before the other face is visible.
    const matrix = new DOMMatrixReadOnly(getComputedStyle(paper.current!).transform)
    if (!dragging && (matrix.m11 < 0) === back) settle(turns + direction)
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    const stage = event.currentTarget
    stage.setPointerCapture(event.pointerId)
    // Pick up the card at its displayed angle, even halfway through a flip.
    const matrix = new DOMMatrixReadOnly(getComputedStyle(paper.current!).transform)
    const yaw = Math.atan2(matrix.m31, matrix.m11) / radians
    const pitch = Math.atan2(matrix.m23, matrix.m22) / radians
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp,
      width: stage.clientWidth, yaw, pitch, moved: false,
    }
    setPose({ yaw, pitch, dragging: true, duration: 0 })
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const from = drag.current
    if (!from || from.id !== event.pointerId) return
    const dx = event.clientX - from.x
    const dy = event.clientY - from.y
    if (!from.moved && Math.hypot(dx, dy) < 5) return
    from.moved = true
    setPose({
      yaw: from.yaw + dx / from.width * 215,
      pitch: clampTilt(from.pitch - dy / from.width * 130),
      dragging: true,
      duration: 100,
    })
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const from = drag.current
    if (!from || from.id !== event.pointerId) return
    drag.current = null
    if (event.type !== 'pointerup') return settle(turns)
    if (!from.moved) return settle(turns + 1)

    // A quick swipe can turn the card before it reaches the halfway point.
    const delta = yaw - from.yaw
    const flick = event.timeStamp - from.time < 280 && Math.abs(delta) > 40 && Math.abs(delta) < 90
    settle(flick ? Math.round(from.yaw / 180) + Math.sign(delta) : turns)
  }

  // Leave room for the corners when the long edge tilts towards vertical.
  const scale = 1 - .4 * Math.abs(Math.sin(yaw * radians) * Math.sin(pitch * radians))
  const tilt = 1 - Math.abs(Math.cos(yaw * radians) * Math.cos(pitch * radians))
  const style = {
    transform: `translateZ(-1px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale3d(${scale}, ${scale}, ${scale})`,
    '--duration': `${pose.duration}ms`,
    '--grain': .10 + .14 * tilt,
    '--shade': .26 * tilt,
    '--light': `${50 - Math.sin(yaw * radians) * 65}%`,
  }

  return (
    <dialog
      ref={dialog}
      className="card-viewer"
      aria-label={t.title}
      onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={event => {
        if (event.repeat) return
        if (event.key === 'ArrowLeft') flip(-1)
        if (event.key === 'ArrowRight') flip(1)
      }}
    >
      <button className="card-close" type="button" aria-label={t.close} onClick={() => dialog.current!.close()}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="m5 5 14 14M5 19 19 5" />
        </svg>
      </button>
      <div
        className="card-stage"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        aria-live="polite"
      >
        <div ref={paper} className={dragging ? 'card-paper dragging' : 'card-paper'} style={style}>
          <CardFace lang={lang} card={card} hidden={back} />
          <CardFace lang={lang === 'ko' ? 'en' : 'ko'} card={card} hidden={!back} />
        </div>
      </div>
      <div className="card-tools">
        <span>{t.drag}</span>
        <button type="button" onClick={() => flip(1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 2a9 9 0 0 1-16 5l-2-3m0 6v-6h6" />
          </svg>
          {t.flip}
        </button>
      </div>
    </dialog>
  )
}
