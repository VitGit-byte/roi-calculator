import { useState } from 'react'
import InputForm from './components/InputForm'
import Results from './components/Results'
import CashFlowChart from './components/CashFlowChart'
import MonthlyTable from './components/MonthlyTable'
import { calculateROI } from './utils/calculations'
import './App.css'

const DEFAULT = {
  initialInvestment: 100000,
  apr: 13,
  points: 2,
  revenuePoints: 0,
  monthlyCosts: 0,
  period: 24,
}

const DEFAULT_EARLY_RETURN = {
  enabled: false,
  amount: 20000,
  month: 6,
}

function App() {
  const [values, setValues] = useState(DEFAULT)
  const [earlyReturn, setEarlyReturn] = useState(DEFAULT_EARLY_RETURN)

  const inputs = {
    initialInvestment: Number(values.initialInvestment) || 0,
    apr: Number(values.apr) || 0,
    points: Number(values.points) || 0,
    revenuePoints: Number(values.revenuePoints) || 0,
    monthlyCosts: Number(values.monthlyCosts) || 0,
    period: values.period,
    earlyReturn,
  }

  const { base, early } = calculateROI(inputs)

  return (
    <div className="app">
      <header className="app-header">
        <h1>ROI Calculator</h1>
        <p>Enter your investment parameters to see projected returns</p>
      </header>
      <main className="app-layout">
        <div className="col-left">
          <InputForm
            values={values}
            onChange={setValues}
            earlyReturn={earlyReturn}
            onEarlyReturnChange={setEarlyReturn}
          />
        </div>
        <div className="col-right">
          <Results base={base} early={early} />
          <CashFlowChart base={base.cashFlowData} early={early?.cashFlowData ?? null} />
          <MonthlyTable base={base.cashFlowData} early={early?.cashFlowData ?? null} />
        </div>
      </main>
    </div>
  )
}

export default App
