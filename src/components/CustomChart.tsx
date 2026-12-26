import React from "react"

type ChartProps = {
  caption: string
  values: Record<string, number>
}

export default function CustomChart({ caption, values }: ChartProps) {
  const rows = Object.entries(values)
  const valid = ([, value]: [string, number]) => Number.isFinite(value) && value >= 0
  const counts = rows.filter(valid)
  const maximum = counts.reduce((max, [, value]) => Math.max(max, value), 1)
  return (
    <figure>
      <figcaption>{caption}</figcaption>
      {!counts.length && <p>No valid counts available.</p>}
      {rows.map(([label, value]) => valid([label, value]) ? (
        <div key={label}>
          <label>
            {label} <meter min={0} max={maximum} value={value} /> {value}
          </label>
        </div>
      ) : (
        <div key={label}>{label} — unavailable</div>
      ))}
    </figure>
  )
}
