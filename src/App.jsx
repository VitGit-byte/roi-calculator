import { useState } from 'react'
import InputForm from './components/InputForm'
import Results from './components/Results'
import CashFlowChart from './components/CashFlowChart'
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

function App() {
  const [values, setValues] = useState(DEFAULT)

  const inputs = {
    initialInvestment: Number(values.initialInvestment) || 0,
    apr: Number(values.apr) || 0,
    points: Number(values.points) || 0,
    revenuePoints: Number(values.revenuePoints) || 0,
    monthlyCosts: Number(values.monthlyCosts) || 0,
    period: values.period,
  }

  const result = calculateROI(inputs)

  return (
    <div className="app">
      <header className="app-header">
        <h1>ROI Calculator</h1>
        <p>Enter your investment parameters to see projected returns</p>
      </header>
      <main className="app-layout">
        <div className="col-left">
          <InputForm values={values} onChange={setValues} />
        </div>
        <div className="col-right">
          <Results {...result} />
          <CashFlowChart data={result.cashFlowData} />
        </div>
      </main>
    </div>
  )
}

export default App
