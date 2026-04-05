function fmt(n) {
  return '$' + Math.round(n).toLocaleString('en-US')
}

function ScenarioColumn({ label, data, highlight }) {
  return (
    <div className={`scenario-col${highlight ? ' scenario-col--highlight' : ''}`}>
      <div className="scenario-col-label">{label}</div>
      <div className="result-row">
        <span className="result-value">{fmt(data.effectiveLoan)}</span>
      </div>
      <div className="result-row">
        <span className="result-value">{fmt(data.pointsAmount)}</span>
      </div>
      <div className="result-row">
        <span className="result-value">{fmt(data.revenueShareAmount)}</span>
      </div>
      <div className="result-row">
        <span className="result-value">
          {fmt(data.monthlyRevenue)}
          {data.monthlyRevenueAfter !== null && (
            <span className="result-value-after"> → {fmt(data.monthlyRevenueAfter)}</span>
          )}
        </span>
      </div>
      <div className="result-row">
        <span className="result-value">{fmt(data.monthlyNetProfit)}</span>
      </div>
      <div className="result-row result-row--highlight">
        <span className="result-value result-value--accent">{data.roiPercent.toFixed(1)}%</span>
      </div>
      <div className="result-row">
        <span className="result-value">{fmt(data.totalNetProfit)}</span>
      </div>
      <div className="result-row">
        <span className="result-value">
          {data.paybackPeriod !== null ? `${data.paybackPeriod} mo` : 'Never'}
        </span>
      </div>
    </div>
  )
}

const METRICS = [
  'Effective Loan',
  'Points Collected',
  'Revenue Share',
  'Monthly Revenue',
  'Monthly Net Profit',
  'ROI',
  'Total Net Profit',
  'Payback Period',
]

function Results({ base, early }) {
  return (
    <div className="card">
      <h2>Results</h2>
      <div className="results-table">
        <div className="results-labels">
          <div className="scenario-col-label">&nbsp;</div>
          {METRICS.map((m, i) => (
            <div key={i} className={`result-row result-label${m === 'ROI' ? ' result-row--highlight' : ''}`}>
              {m}
            </div>
          ))}
        </div>
        <ScenarioColumn label="Base" data={base} />
        {early && <ScenarioColumn label="Early Return" data={early} highlight />}
      </div>
    </div>
  )
}

export default Results
