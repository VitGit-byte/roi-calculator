import { useState } from 'react'

function fmt(n) {
  const abs = Math.abs(Math.round(n))
  const str = '$' + abs.toLocaleString('en-US')
  return n < 0 ? '-' + str : str
}

function MonthlyTable({ base, early }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="monthly-table-wrapper">
      <button className="toggle-btn" onClick={() => setVisible(v => !v)}>
        {visible ? 'Hide Table' : 'Show Monthly Breakdown'}
      </button>

      {visible && (
        <div className="card monthly-table-card">
          <table className="monthly-table">
            <thead>
              <tr>
                <th rowSpan={2}>Month</th>
                {early ? (
                  <>
                    <th colSpan={2} className="scenario-header scenario-header--base">Base</th>
                    <th colSpan={2} className="scenario-header scenario-header--early">Early Return</th>
                  </>
                ) : (
                  <>
                    <th>Monthly Revenue</th>
                    <th>Cumulative Cash Flow</th>
                  </>
                )}
              </tr>
              {early && (
                <tr>
                  <th>Monthly Revenue</th>
                  <th>Cumul. Cash Flow</th>
                  <th>Monthly Revenue</th>
                  <th>Cumul. Cash Flow</th>
                </tr>
              )}
            </thead>
            <tbody>
              {base.map((row, i) => {
                const earlyRow = early?.[i]
                const revenueChanged = earlyRow && earlyRow.monthlyRevenue !== row.monthlyRevenue
                return (
                  <tr key={row.month} className={revenueChanged ? 'row-changed' : ''}>
                    <td className="col-month">{row.month}</td>
                    <td className="col-revenue">{fmt(row.monthlyRevenue)}</td>
                    <td className={`col-cumul ${row.value >= 0 ? 'positive' : 'negative'}`}>
                      {fmt(row.value)}
                    </td>
                    {earlyRow && (
                      <>
                        <td className={`col-revenue${revenueChanged ? ' changed' : ''}`}>
                          {fmt(earlyRow.monthlyRevenue)}
                        </td>
                        <td className={`col-cumul ${earlyRow.value >= 0 ? 'positive' : 'negative'}`}>
                          {fmt(earlyRow.value)}
                        </td>
                      </>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MonthlyTable
