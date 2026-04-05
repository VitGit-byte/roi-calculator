function InputForm({ values, onChange, earlyReturn, onEarlyReturnChange }) {
  function handle(e) {
    const { name, value } = e.target
    onChange({ ...values, [name]: name === 'period' ? Number(value) : value })
  }

  function handleEarly(e) {
    const { name, value, type, checked } = e.target
    onEarlyReturnChange({
      ...earlyReturn,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  return (
    <div className="card">
      <h2>Investment Parameters</h2>
      <div className="field">
        <label htmlFor="initialInvestment">Initial Investment ($)</label>
        <input
          id="initialInvestment"
          name="initialInvestment"
          type="number"
          min="0"
          value={values.initialInvestment}
          onChange={handle}
        />
      </div>
      <div className="field">
        <label htmlFor="apr">Annual Percentage Rate (%)</label>
        <input
          id="apr"
          name="apr"
          type="number"
          min="0"
          step="0.1"
          value={values.apr}
          onChange={handle}
        />
      </div>
      <div className="field">
        <label htmlFor="points">Origination Points (%)</label>
        <input
          id="points"
          name="points"
          type="number"
          min="0"
          step="0.5"
          value={values.points}
          onChange={handle}
        />
      </div>
      <div className="field">
        <label htmlFor="revenuePoints">Revenue Sharing Points (%)</label>
        <input
          id="revenuePoints"
          name="revenuePoints"
          type="number"
          min="0"
          step="0.5"
          value={values.revenuePoints}
          onChange={handle}
        />
      </div>
      <div className="field">
        <label htmlFor="monthlyCosts">Monthly Operating Costs ($)</label>
        <input
          id="monthlyCosts"
          name="monthlyCosts"
          type="number"
          min="0"
          value={values.monthlyCosts}
          onChange={handle}
        />
      </div>
      <div className="field">
        <label htmlFor="period">Calculation Period (months)</label>
        <select id="period" name="period" value={values.period} onChange={handle}>
          <option value={6}>6 months</option>
          <option value={12}>12 months</option>
          <option value={18}>18 months</option>
          <option value={24}>24 months</option>
          <option value={36}>36 months</option>
        </select>
      </div>

      <div className="early-return-section">
        <label className="early-return-toggle">
          <input
            type="checkbox"
            name="enabled"
            checked={earlyReturn.enabled}
            onChange={handleEarly}
          />
          <span>Enable Early Partial Return</span>
        </label>

        {earlyReturn.enabled && (
          <div className="early-return-fields">
            <div className="field">
              <label htmlFor="earlyAmount">Partial Return Amount ($)</label>
              <input
                id="earlyAmount"
                name="amount"
                type="number"
                min="0"
                value={earlyReturn.amount}
                onChange={handleEarly}
              />
            </div>
            <div className="field">
              <label htmlFor="earlyMonth">Return at Month #</label>
              <input
                id="earlyMonth"
                name="month"
                type="number"
                min="1"
                max={values.period - 1}
                value={earlyReturn.month}
                onChange={handleEarly}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default InputForm
