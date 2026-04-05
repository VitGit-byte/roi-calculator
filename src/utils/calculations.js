export function calculateROI({ initialInvestment, apr, points, monthlyCosts, period }) {
  const monthlyRate = apr / 100 / 12

  // Lender sends out less (deducts points upfront), but interest and principal are on full amount
  const pointsAmount = initialInvestment * (points / 100)
  const effectiveLoan = initialInvestment - pointsAmount

  // Monthly revenue = interest on full face value
  const monthlyRevenue = initialInvestment * monthlyRate

  const monthlyNetProfit = monthlyRevenue - monthlyCosts

  // Total net profit: interest over period + points gain (principal returned > cash deployed)
  const totalNetProfit = monthlyNetProfit * period + pointsAmount

  // ROI based on actual cash deployed (effectiveLoan)
  const roiPercent = effectiveLoan > 0 ? (totalNetProfit / effectiveLoan) * 100 : 0

  // Payback: principal + points return at end covers the outlay
  const paybackPeriod = totalNetProfit >= 0 ? period : null

  // Cash flow: outlay is effectiveLoan, principal returned is full initialInvestment
  const cashFlowData = Array.from({ length: period }, (_, i) => {
    const month = i + 1
    const principalReturn = month === period ? initialInvestment : 0
    return {
      month,
      value: Math.round(monthlyNetProfit * month - effectiveLoan + principalReturn),
    }
  })

  return {
    effectiveLoan,
    pointsAmount,
    monthlyRevenue,
    monthlyNetProfit,
    totalNetProfit,
    roiPercent,
    paybackPeriod,
    cashFlowData,
  }
}
