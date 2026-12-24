import React from "react"

type ChartProps = {
  caption: string
  values: Record<string, number>
}

export default function CustomChart({ caption, values }: ChartProps) {
  const maximum = Math.max(1, ...Object.values(values))
  return (
    <figure>
      <figcaption>{caption}</figcaption>
      {Object.entries(values).map(([label, value]) => (
        <div key={label}>
          <label>
            {label} <meter min={0} max={maximum} value={value} /> {value}
          </label>
        </div>
      ))}
    </figure>
  )
}
