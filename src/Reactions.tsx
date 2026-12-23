import { useRef, useState } from 'react'

const maxReactions = 3

type Press = number | ' ' | 'Enter'

function makeReaction(id: number, heldBy?: Press) {
  const style = {
    width: 54 + Math.random() * 18,
    '--duration': `${1500 + Math.random() * 500}ms`,
    '--rise': `min(${220 + Math.random() * 130}px, 55svh)`,
    '--sway': `${18 + Math.random() * 70}px`,
    '--tilt': `${(Math.random() - .5) * 44}deg`,
  }
  return { id, style, heldBy }
}

export default function Reactions({ label }: { label: string }) {
  const nextId = useRef(0)
  const [active, setActive] = useState<ReturnType<typeof makeReaction>[]>([])

  function start(heldBy?: Press) {
    const reaction = makeReaction(nextId.current++, heldBy)
    setActive(items => [...items, reaction].slice(-maxReactions))
  }

  function release(press: Press) {
    setActive(items => items.map(item => item.heldBy === press ? { ...item, heldBy: undefined } : item))
  }

  function cancel(press: Press) {
    setActive(items => items.filter(item => item.heldBy !== press))
  }

  return (
    <div className="reactions">
      {active.map(({ id, style, heldBy }) => (
        <span
          key={id}
          aria-hidden="true"
          className="reaction"
          data-held={heldBy !== undefined}
          style={style}
          onAnimationEnd={event => {
            if (event.animationName === 'float-up' || event.animationName === 'reaction-fade') {
              setActive(items => items.filter(item => item.id !== id))
            }
          }}
        />
      ))}
      <button
        className="reaction-button"
        type="button"
        aria-label={label}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          start(event.pointerId)
        }}
        onPointerUp={event => release(event.pointerId)}
        onPointerCancel={event => cancel(event.pointerId)}
        onLostPointerCapture={event => cancel(event.pointerId)}
        onContextMenu={event => event.preventDefault()}
        onKeyDown={event => {
          if (event.key !== ' ' && event.key !== 'Enter') return
          event.preventDefault()
          if (!event.repeat) start(event.key)
        }}
        onKeyUp={event => {
          if (event.key === ' ' || event.key === 'Enter') release(event.key)
        }}
        onBlur={() => setActive(items => items.filter(item => item.heldBy === undefined))}
        onClick={event => {
          // Assistive clicks can arrive without a pointer or key press.
          if (event.detail === 0) start()
        }}
      />
    </div>
  )
}
