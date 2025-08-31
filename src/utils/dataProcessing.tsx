export type NavRow = { date: Date, nav: number }

function parseDate(s: any) {
  if (s instanceof Date) return s
  const d = new Date(s)
  if (!Number.isNaN(d.getTime())) return d
  const parts = ('' + s).split(/[\-\/\.]/)
  if (parts.length === 3) {
    const [a, b, c] = parts.map(Number)
    if (a > 31) return new Date(a, b - 1, c)
    return new Date(c, b - 1, a)
  }
  return new Date(s)
}

export function computeSeries(raw: { date: any, nav: number }[]) {
  const rows = raw.map(r => ({ date: parseDate(r.date), nav: Number(r.nav) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  const series: { date: Date, nav: number, ret: number }[] = []
  for (let i = 0; i < rows.length; i++) {
    const cur = rows[i]
    const prev = rows[i - 1]
    const ret = i === 0 ? 0 : (cur.nav / prev.nav - 1)
    series.push({ date: cur.date, nav: cur.nav, ret })
  }

  let cum = 1
  const equity = series.map((s, i) => {
    if (i === 0) cum = 1
    else cum = cum * (1 + s.ret)
    return { date: s.date, equity: cum }
  })

  let runningMax = -Infinity
  const drawdowns = equity.map(e => {
    runningMax = Math.max(runningMax, e.equity)
    const dd = runningMax === 0 ? 0 : (e.equity - runningMax) / runningMax
    return { date: e.date, drawdown: dd }
  })

  return { series, equity, drawdowns }
}
