export const patients = [
  { id: 'p1', name: 'Alice M.', age: 58, region:'North', latestGlucose: 190, recentGlucose: [185, 188, 190], individualRiskIndex:82, riskTrendWeek: 5, riskSparkline:[72,74,76,78,80,81,82], predictedTrend:'DETERIORATING', anomalyDetected:true, alertStatus:'CRITICAL', lastAlertTime: 1, alertReason: '3-day glucose spike + fatigue', predictDeteriorateSoon: true, lastCheckIn: '2h ago', alertCount: 2, symptoms: ['fatigue', 'blurred vision', 'frequent urination'] },
  { id: 'p2', name: 'Bob T.', age: 46, region:'East', latestGlucose: 126, recentGlucose: [128, 127, 126], individualRiskIndex:45, riskTrendWeek: -2, riskSparkline:[48,47,46,45,44,45,45], predictedTrend:'STABLE', anomalyDetected:false, alertStatus:'NONE', lastAlertTime: null, alertReason: null, predictDeteriorateSoon: false, lastCheckIn: '5h ago', alertCount: 0, symptoms: [] },
  { id: 'p3', name: 'Chloe R.', age: 67, region:'North', latestGlucose: 210, recentGlucose: [200, 205, 210], individualRiskIndex:88, riskTrendWeek: 8, riskSparkline:[65,70,75,78,82,85,88], predictedTrend:'DETERIORATING', anomalyDetected:true, alertStatus:'CRITICAL', lastAlertTime: 3, alertReason: 'Persistent hyperglycemia + missed meds', predictDeteriorateSoon: true, lastCheckIn: '1h ago', alertCount: 3, symptoms: ['headache', 'thirst', 'numbness in feet'] },
  { id: 'p4', name: 'David K.', age: 55, region:'South', latestGlucose: 145, recentGlucose: [142, 144, 145], individualRiskIndex:58, riskTrendWeek: 3, riskSparkline:[52,53,54,56,57,58,58], predictedTrend:'STABLE', anomalyDetected:false, alertStatus:'NONE', lastAlertTime: null, alertReason: null, predictDeteriorateSoon: false, lastCheckIn: '20m ago', alertCount: 0, symptoms: ['mild fatigue'] }
]

export const communityRisk = [
  { locationRegion: 'North', communityRiskIndex:78, trend: 5, previousDayIndex: 73 },
  { locationRegion: 'East', communityRiskIndex:52, trend: -1, previousDayIndex: 53 },
  { locationRegion: 'South', communityRiskIndex:33, trend: 2, previousDayIndex: 31 }
]

export const riskDistribution = {
  low: 8,
  moderate: 12,
  high: 5,
  critical: 2
}

export const recentActivity = [
  { id: 'a1', type: 'ALERT_CREATED', patient: 'Alice M.', message: 'Critical alert created', time: '1h ago', severity: 'CRITICAL' },
  { id: 'a2', type: 'RISK_CHANGED', patient: 'Chloe R.', message: 'Risk increased from 85 to 88', time: '2h ago', severity: 'HIGH' },
  { id: 'a3', type: 'ALERT_ACKNOWLEDGED', patient: 'Bob T.', message: 'Alert acknowledged by clinician', time: '3h ago', severity: 'MODERATE' },
  { id: 'a4', type: 'CHECKIN', patient: 'David K.', message: 'Virtual assistant check-in completed', time: '20m ago', severity: 'LOW' }
]
