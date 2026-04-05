export function calculateROI({ initialInvestment, apr, points, revenuePoints, monthlyCosts, period }) {
  const monthlyRate = apr / 100 / 12

  // Lender sends out less (deducts points upfront), but interest and principal are on full amount
  const pointsAmount = initialInvestment * (points / 100)
  const effectiveLoan = initialInvestment - pointsAmount

  // Monthly revenue = interest on full face value
  const monthlyRevenue = initialInvestment * monthlyRate

  const monthlyNetProfit = monthlyRevenue - monthlyCosts

  // Revenue sharing: borrower pays extra % of principal on return at end
  const revenueShareAmount = initialInvestment * (revenuePoints / 100)

  // Total net profit: interest + origination points + revenue share at end
  const totalNetProfit = monthlyNetProfit * period + pointsAmount + revenueShareAmount

  // ROI based on actual cash deployed (effectiveLoan)
  const roiPercent = effectiveLoan > 0 ? (totalNetProfit / effectiveLoan) * 100 : 0

  // Payback: principal + points + revenue share return at end covers the outlay
  const paybackPeriod = totalNetProfit >= 0 ? period : null

  // Cash flow: outlay is effectiveLoan, at end get back principal + revenue share
  const cashFlowData = Array.from({ length: period }, (_, i) => {
    const month = i + 1
    const principalReturn = month === period ? initialInvestment + revenueShareAmount : 0
    return {
      month,
      value: Math.round(monthlyNetProfit * month - effectiveLoan + principalReturn),
    }
  })

  return {
    effectiveLoan,
    pointsAmount,
    revenueShareAmount,
    monthlyRevenue,
    monthlyNetProfit,
    totalNetProfit,
    roiPercent,
    paybackPeriod,
    cashFlowData,
  }
}
