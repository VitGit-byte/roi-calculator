function fmt(n) {
  return '$' + Math.round(n).toLocaleString('en-US')
}

function Results({ effectiveLoan, pointsAmount, revenueShareAmount, monthlyRevenue, monthlyNetProfit, totalNetProfit, roiPercent, paybackPeriod }) {
  return (
    <div className="card">
      <h2>Results</h2>
      <div className="results-grid">
        <div className="result-item">
          <span className="result-label">Effective Loan (Cash Out)</span>
          <span className="result-value">{fmt(effectiveLoan)}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Points Collected</span>
          <span className="result-value">{fmt(pointsAmount)}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Revenue Share (at Return)</span>
          <span className="result-value">{fmt(revenueShareAmount)}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Monthly Revenue</span>
          <span className="result-value">{fmt(monthlyRevenue)}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Monthly Net Profit</span>
          <span className="result-value">{fmt(monthlyNetProfit)}</span>
        </div>
        <div className="result-item highlight">
          <span className="result-label">ROI</span>
          <span className="result-value">{roiPercent.toFixed(1)}%</span>
        </div>
        <div className="result-item">
          <span className="result-label">Total Net Profit</span>
          <span className="result-value">{fmt(totalNetProfit)}</span>
        </div>
        <div className="result-item">
          <span className="result-label">Payback Period</span>
          <span className="result-value">
            {paybackPeriod !== null ? `${paybackPeriod} months` : 'Never'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Results
