import { useRef, useState } from 'react'

// Sprite order: 15% per prop, 10% per expression, 5% for the crown (including 1% giant).
const cutoffs = [15, 30, 45, 55, 65, 75, 85, 95, 100]

function makeReaction(id: number) {
  const roll = Math.random() * 100
  const cell = cutoffs.findIndex(limit => roll < limit)
  const giant = roll >= 99
  const isGlasses = cell === 0
  const artwork = isGlasses
    ? { background: "url('/reaction-glasses.png') center / contain no-repeat" }
    : { backgroundPosition: `${(cell % 3) * 50}% ${Math.floor(cell / 3) * 50}%` }

  const style = {
    ...artwork,
    animationDuration: `${giant ? 2400 : 1500 + Math.random() * 500}ms`,
    '--size': `${(54 + Math.random() * 18) * (isGlasses ? 1.15 : 1)}px`,
    '--rise': `min(${220 + Math.random() * 130}px, 55svh)`,
    '--sway': `${18 + Math.random() * 70}px`,
    '--tilt': `${(Math.random() - .5) * (giant ? 16 : 44)}deg`,
  }
  return { id, giant, style }
}

export default function Reactions({ label }: { label: string }) {
  const nextId = useRef(0)
  const [active, setActive] = useState<ReturnType<typeof makeReaction>[]>([])

  function launch() {
    const reaction = makeReaction(nextId.current++)
    setActive(items => [...items, reaction])
  }

  return (
    <div className="reactions">
      {active.map(({ id, giant, style }) => (
        <span
          key={id}
          aria-hidden="true"
          className={giant ? 'reaction giant' : 'reaction'}
          style={style}
          onAnimationEnd={() => setActive(items => items.filter(item => item.id !== id))}
        />
      ))}
      <button className="reaction-button" type="button" aria-label={label} onClick={launch} />
    </div>
  )
}
