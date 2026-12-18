// Offset the samples by half a step so no section projects to a zero-width ellipse.
const count = 100
const slope = 0.71
const depth = Math.sqrt(1 - slope ** 2)
const sections = Array.from({ length: count }, (_, index) => {
  const t = ((index + 0.5) / count) * Math.PI * 2
  const x = Math.cos(t)
  const y = Math.sin(t)
  const r = 72 + 17 * Math.cos(t - 1.3)
  return `matrix(${r * x} ${r * y * slope} 0 ${r * depth} ${170 * x} ${170 * y * slope})`
})

export default function Print() {
  return (
    <svg className="print" viewBox="-245 -200 490 425" aria-hidden="true">
      <g transform="rotate(-31)" fill="none" stroke="currentColor">
        {sections.map(transform => (
          <circle key={transform} transform={transform} r="1" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}
