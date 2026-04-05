function computeScenario({ initialInvestment, apr, points, revenuePoints, monthlyCosts, period, earlyReturnAmount, earlyReturnMonth }) {
  const monthlyRate = apr / 100 / 12
  const revenueMonthlyRate = revenuePoints / 100 / 12
  const pointsAmount = initialInvestment * (points / 100)
  const effectiveLoan = initialInvestment - pointsAmount

  // Phase 1: interest on full principal; Phase 2: interest on reduced principal after early return
  const monthlyRevenuePhase1 = initialInvestment * monthlyRate
  const monthlyRevenuePhase2 = (initialInvestment - earlyReturnAmount) * monthlyRate
  const monthlyNetPhase1 = monthlyRevenuePhase1 - monthlyCosts
  const monthlyNetPhase2 = monthlyRevenuePhase2 - monthlyCosts

  const splitMonth = earlyReturnAmount > 0 ? earlyReturnMonth : 0

  // Revenue share accrues on outstanding balance over time (annual rate, time-weighted)
  const revenueShareAmount = splitMonth === 0
    ? initialInvestment * revenueMonthlyRate * period
    : initialInvestment * revenueMonthlyRate * splitMonth
      + (initialInvestment - earlyReturnAmount) * revenueMonthlyRate * (period - splitMonth)

  const totalInterest = splitMonth > 0
    ? monthlyNetPhase1 * splitMonth + monthlyNetPhase2 * (period - splitMonth)
    : monthlyNetPhase1 * period

  const totalNetProfit = totalInterest + pointsAmount + revenueShareAmount
  const roiPercent = effectiveLoan > 0 ? (totalNetProfit / effectiveLoan) * 100 : 0
  const paybackPeriod = totalNetProfit >= 0 ? period : null

  const cashFlowData = Array.from({ length: period }, (_, i) => {
    const month = i + 1
    const isFinalMonth = month === period
    const isEarlyReturnMonth = splitMonth > 0 && month === splitMonth
    const remainingPrincipal = initialInvestment - earlyReturnAmount

    // Base interest for this month
    const interestThisMonth = splitMonth > 0 && month > splitMonth
      ? monthlyRevenuePhase2
      : monthlyRevenuePhase1

    // Total cash received this month: interest + any principal/revenue share due
    let monthlyInflow = interestThisMonth
    if (isEarlyReturnMonth) monthlyInflow += earlyReturnAmount
    if (isFinalMonth) monthlyInflow += (splitMonth > 0 ? remainingPrincipal : initialInvestment) + revenueShareAmount

    let value
    if (splitMonth === 0) {
      value = monthlyNetPhase1 * month - effectiveLoan
      if (isFinalMonth) value += initialInvestment + revenueShareAmount
    } else if (month < splitMonth) {
      value = monthlyNetPhase1 * month - effectiveLoan
    } else if (isEarlyReturnMonth) {
      value = monthlyNetPhase1 * month + earlyReturnAmount - effectiveLoan
    } else if (!isFinalMonth) {
      value = monthlyNetPhase1 * splitMonth + earlyReturnAmount + monthlyNetPhase2 * (month - splitMonth) - effectiveLoan
    } else {
      value = monthlyNetPhase1 * splitMonth + earlyReturnAmount + monthlyNetPhase2 * (period - splitMonth) + remainingPrincipal + revenueShareAmount - effectiveLoan
    }

    return { month, monthlyRevenue: Math.round(monthlyInflow), value: Math.round(value) }
  })

  return {
    effectiveLoan,
    pointsAmount,
    revenueShareAmount,
    monthlyRevenue: monthlyRevenuePhase1,
    monthlyRevenueAfter: splitMonth > 0 ? monthlyRevenuePhase2 : null,
    monthlyNetProfit: monthlyNetPhase1,
    totalNetProfit,
    roiPercent,
    paybackPeriod,
    cashFlowData,
  }
}

export function calculateROI({ initialInvestment, apr, points, revenuePoints, monthlyCosts, period, earlyReturn }) {
  const shared = { initialInvestment, apr, points, revenuePoints, monthlyCosts, period }

  const base = computeScenario({ ...shared, earlyReturnAmount: 0, earlyReturnMonth: 0 })

  if (!earlyReturn?.enabled || !earlyReturn.amount) {
    return { base, early: null }
  }

  const early = computeScenario({
    ...shared,
    earlyReturnAmount: Number(earlyReturn.amount) || 0,
    earlyReturnMonth: Math.min(Number(earlyReturn.month) || 1, period - 1),
  })

  return { base, early }
}
