export function chartData(values: Record<string, number>) {
  const rows = Object.entries(values).map(([label, value]) => ({
    label,
    value: Number.isFinite(value) && value >= 0 ? value : null,
  }))
  const maximum = rows.reduce((max, row) => Math.max(max, row.value ?? 0), 1)
  return { rows, maximum, hasValues: rows.some(row => row.value !== null) }
}
