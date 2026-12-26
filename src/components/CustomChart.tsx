import React from "react"
import { chartData } from "../lib/chart"

type ChartProps = {
  caption: string
  values: Record<string, number>
}

export default function CustomChart({ caption, values }: ChartProps) {
  const { rows, maximum, hasValues } = chartData(values)
  return (
    <figure>
      <figcaption>{caption}</figcaption>
      {!hasValues && <p>No valid counts available.</p>}
      {rows.map(({ label, value }) => value !== null ? (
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
