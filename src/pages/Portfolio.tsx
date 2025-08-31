import { useMemo, useState } from 'react'
import { computeSeries } from '../utils/dataProcessing'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
import { sampleNavs } from '../utils/data'

export default function Portfolio() {
  const [navs] = useState(sampleNavs)
  const { equity, drawdowns } = useMemo(() => computeSeries(navs), [navs])

  const combinedData = equity.map((e, i) => ({
    date: e.date.toISOString().slice(0, 10),
    equity: e.equity,
    drawdown: drawdowns[i]?.drawdown ?? 0
  }))

  const [fromDate, setFromDate] = useState<string>("")
  const [toDate, setToDate] = useState<string>("")

  const filteredData = combinedData.filter(d => {
    const dDate = new Date(d.date).getTime()
    const from = fromDate ? new Date(fromDate).getTime() : -Infinity
    const to = toDate ? new Date(toDate).getTime() : Infinity
    return dDate >= from && dDate <= to
  })

  return (
    <div className="container" style={{ width: "calc(100% - 256px)", marginLeft: "auto" }}>
      <h2 className="text-2xl font-semibold mb-4">Portfolio Analytics</h2>

      <div className="bg-white p-4 rounded">
        <div className='flex items-center justify-between'>
        <h3 className="font-semibold mb-2">Equity Curve</h3>
        <div className="flex items-center gap-4 mb-4">
        <div>
          <label className="block text-sm">From Date</label>
          <input
            type="date"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
        <div>
          <label className="block text-sm">To Date</label>
          <input
            type="date"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
            className="border rounded px-2 py-1"
          />
        </div>
      </div>
      </div>
        <div style={{ width: '100%', height: 500 }}>
          <ResponsiveContainer>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ dy: 15 }}/>
              <YAxis />
              <Tooltip 
                formatter={(value, name) => 
                  name === "drawdown" ? `${(value as number * 100).toFixed(2)}%` : value
                }
              />
              <Line type="monotone" dataKey="equity" stroke="#2563eb" dot={false} />
              <Line type="monotone" dataKey="drawdown" stroke="#dc2626" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
