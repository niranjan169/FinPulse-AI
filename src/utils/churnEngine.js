// AI Churn Prediction Engine - Simulates ML model (Random Forest / XGBoost)
import { customers } from '../data/customers.js';

const today = new Date('2026-03-08');

function daysSince(dateStr) {
    if (!dateStr) return 999;
    const d = new Date(dateStr);
    return Math.floor((today - d) / (1000 * 60 * 60 * 24));
}

function getRiskCategory(score) {
    if (score >= 75) return 'Critical';
    if (score >= 50) return 'High';
    if (score >= 25) return 'Medium';
    return 'Low';
}

function getRiskColor(category) {
    switch (category) {
        case 'Critical': return '#ef4444';
        case 'High': return '#f97316';
        case 'Medium': return '#eab308';
        case 'Low': return '#22c55e';
        default: return '#6b7280';
    }
}

function computeChurnFactors(c) {
    const factors = [];
    const daysSinceLogin = daysSince(c.lastLogin);
    const daysSinceTransaction = daysSince(c.lastTransaction);

    if (daysSinceLogin > 60) factors.push({ factor: 'Long inactivity', weight: 25, description: `Last login was ${daysSinceLogin} days ago` });
    else if (daysSinceLogin > 30) factors.push({ factor: 'Reduced digital activity', weight: 12, description: `Last login ${daysSinceLogin} days ago` });

    if (c.transactionFrequency <= 3) factors.push({ factor: 'Very low transaction frequency', weight: 22, description: `Only ${c.transactionFrequency} transactions/month` });
    else if (c.transactionFrequency <= 7) factors.push({ factor: 'Declining transaction activity', weight: 10, description: `${c.transactionFrequency} transactions/month (below average)` });

    if (c.complaints >= 5) factors.push({ factor: 'High complaint volume', weight: 20, description: `${c.complaints} complaints filed — customer dissatisfied` });
    else if (c.complaints >= 2) factors.push({ factor: 'Multiple complaints', weight: 10, description: `${c.complaints} unresolved complaints` });

    if (c.digitalActivity <= 5) factors.push({ factor: 'Near-zero digital engagement', weight: 18, description: `Digital activity score: ${c.digitalActivity}/100` });
    else if (c.digitalActivity <= 20) factors.push({ factor: 'Low digital engagement', weight: 8, description: `Below-average digital usage (${c.digitalActivity}/100)` });

    if (c.productCount <= 1) factors.push({ factor: 'Single product usage', weight: 12, description: 'Customer uses only one product — low stickiness' });

    if (c.avgMonthlyBalance < 5000) factors.push({ factor: 'Low average balance', weight: 10, description: `Avg balance ₹${c.avgMonthlyBalance.toLocaleString()} — risk of account dormancy` });

    if (daysSinceTransaction > 90) factors.push({ factor: 'No recent transactions', weight: 20, description: `No transaction in ${daysSinceTransaction} days` });

    return factors;
}

function computeChurnScore(c) {
    const factors = computeChurnFactors(c);
    let rawScore = factors.reduce((sum, f) => sum + f.weight, 0);

    // Loyalty bonus (reduces risk)
    if (c.tenure > 10) rawScore -= 10;
    if (c.productCount >= 5) rawScore -= 8;
    if (c.digitalActivity > 60) rawScore -= 12;
    if (c.complaints === 0) rawScore -= 5;

    return Math.min(100, Math.max(0, Math.round(rawScore)));
}

export const enrichedCustomers = customers.map(c => {
    const churnScore = computeChurnScore(c);
    const riskCategory = getRiskCategory(churnScore);
    const factors = computeChurnFactors(c);
    const daysSinceLogin = daysSince(c.lastLogin);
    const engagementScore = Math.min(100, Math.round(
        (c.digitalActivity * 0.4) + (c.transactionFrequency * 1.5) + (c.productCount * 4) - (c.complaints * 5)
    ));

    // Life events detection
    const lifeEvents = [];
    if (c.avgMonthlyBalance > 200000 && c.transactionFrequency < 5) lifeEvents.push({ event: 'Possible Relocation', icon: '🏠', confidence: 72 });
    if (c.age >= 25 && c.age <= 35 && c.productCount >= 3) lifeEvents.push({ event: 'Possible Marriage/Family Milestone', icon: '💍', confidence: 65 });
    if (c.transactionFrequency > 20 && c.avgMonthlyBalance < 10000) lifeEvents.push({ event: 'Career Transition / Job Change', icon: '💼', confidence: 58 });
    if (c.age > 50 && c.complaints > 3) lifeEvents.push({ event: 'Medical Events / Health Priority', icon: '🏥', confidence: 61 });

    // Anomaly signals
    const anomalies = [];
    if (daysSinceLogin > 90 && c.avgMonthlyBalance > 50000) anomalies.push('Sudden inactivity with high balance');
    if (c.complaints > 5) anomalies.push('Unusual spike in complaints');
    if (c.transactionFrequency < 2 && c.tenure > 10) anomalies.push('Veteran customer disengagement');
    if (c.digitalActivity === 0) anomalies.push('Complete digital abandonment');

    return {
        ...c,
        churnScore,
        riskCategory,
        riskColor: getRiskColor(riskCategory),
        churnFactors: factors,
        engagementScore: Math.max(0, engagementScore),
        daysSinceLogin,
        lifeEvents,
        anomalies,
    };
});

export const getStats = () => {
    const total = enrichedCustomers.length;
    const atRisk = enrichedCustomers.filter(c => c.churnScore >= 25).length;
    const highRisk = enrichedCustomers.filter(c => c.churnScore >= 50).length;
    const critical = enrichedCustomers.filter(c => c.churnScore >= 75).length;
    const avgRetention = Math.round(100 - (highRisk / total * 100));

    return { total, atRisk, highRisk, critical, avgRetention };
};

export const getChurnDistribution = () => [
    { name: 'Low Risk', value: enrichedCustomers.filter(c => c.riskCategory === 'Low').length, color: '#22c55e' },
    { name: 'Medium Risk', value: enrichedCustomers.filter(c => c.riskCategory === 'Medium').length, color: '#eab308' },
    { name: 'High Risk', value: enrichedCustomers.filter(c => c.riskCategory === 'High').length, color: '#f97316' },
    { name: 'Critical Risk', value: enrichedCustomers.filter(c => c.riskCategory === 'Critical').length, color: '#ef4444' },
];

export const getMonthlyEngagementTrend = () => [
    { month: 'Oct', avgEngagement: 52, atRisk: 18 },
    { month: 'Nov', avgEngagement: 49, atRisk: 21 },
    { month: 'Dec', avgEngagement: 44, atRisk: 26 },
    { month: 'Jan', avgEngagement: 41, atRisk: 29 },
    { month: 'Feb', avgEngagement: 38, atRisk: 33 },
    { month: 'Mar', avgEngagement: 43, atRisk: 28 },
];

export { getRiskCategory, getRiskColor };
