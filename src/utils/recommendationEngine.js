// AI Next-Best Action Recommendation Engine
export function getRecommendations(customer) {
    const actions = [];
    const { churnScore, riskCategory, complaints, transactionFrequency, digitalActivity, productCount, avgMonthlyBalance, segment, tenure, daysSinceLogin } = customer;

    if (riskCategory === 'Critical' || riskCategory === 'High') {
        actions.push({ id: 'RM_CALL', priority: 'Urgent', action: 'Assign Relationship Manager', icon: '👤', description: 'Immediate personal outreach by dedicated RM to understand pain points', expectedImpact: '+42% retention probability', channel: 'RM Call' });
    }

    if (complaints >= 3) {
        actions.push({ id: 'COMPLAINT_RESOLVE', priority: 'High', action: 'Priority Complaint Resolution', icon: '🎯', description: `Resolve ${complaints} pending complaints via dedicated support team. Offer service recovery gift.`, expectedImpact: '+35% satisfaction improvement', channel: 'RM Call' });
    }

    if (transactionFrequency < 5) {
        actions.push({ id: 'CASHBACK', priority: 'High', action: 'Offer Cashback Rewards', icon: '💰', description: 'Provide 5% cashback on next 10 transactions to incentivize re-engagement', expectedImpact: '+28% transaction reactivation', channel: 'SMS' });
    }

    if (digitalActivity < 20) {
        actions.push({ id: 'DIGITAL_ONBOARD', priority: 'Medium', action: 'Digital Banking Onboarding', icon: '📱', description: 'Personalized demo of mobile banking features with ₹500 cashback for digital activation', expectedImpact: '+22% digital engagement', channel: 'Email' });
    }

    if (productCount <= 2 && avgMonthlyBalance > 10000) {
        actions.push({ id: 'PRODUCT_CROSS_SELL', priority: 'Medium', action: 'Personalized Product Bundle Offer', icon: '🎁', description: `Recommend ${segment === 'HNI' ? 'wealth management & Demat account' : segment === 'Senior' ? 'senior FD with higher interest rates' : 'SIP investment plan or credit card'} tailored to profile`, expectedImpact: '+18% product stickiness', channel: 'Email' });
    }

    if (churnScore >= 50 && tenure > 5) {
        actions.push({ id: 'LOYALTY', priority: 'High', action: 'Loyalty Benefits & Milestone Reward', icon: '🏆', description: `Celebrate ${tenure}-year banking relationship with exclusive loyalty benefits and premium tier upgrade`, expectedImpact: '+31% emotional engagement', channel: 'Push Notification' });
    }

    if (avgMonthlyBalance > 30000 && productCount < 4) {
        actions.push({ id: 'LOAN_UPGRADE', priority: 'Medium', action: 'Pre-approved Loan / Credit Upgrade Offer', icon: '💳', description: 'Targeted pre-approved personal loan or credit limit increase based on balance history', expectedImpact: '+24% revenue & retention', channel: 'SMS' });
    }

    if (daysSinceLogin > 60) {
        actions.push({ id: 'REACTIVATE', priority: 'Urgent', action: 'Account Reactivation Campaign', icon: '🔔', description: 'Send win-back campaign with exclusive 3-month fee waiver offer to reactivate dormant customer', expectedImpact: '+38% reactivation rate', channel: 'SMS' });
    }

    if (segment === 'Senior') {
        actions.push({ id: 'SENIOR_CARE', priority: 'Medium', action: 'Senior-Specific Banking Support', icon: '🤝', description: 'Offer dedicated senior banking helpline, doorstep banking, and senior FD schemes', expectedImpact: '+27% senior segment satisfaction', channel: 'RM Call' });
    }

    if (actions.length === 0) {
        actions.push({ id: 'MONITOR', priority: 'Low', action: 'Continue Monitoring', icon: '📊', description: 'Customer is relatively stable. Continue regular engagement and quarterly check-ins.', expectedImpact: 'Maintain current retention', channel: 'Email' });
    }

    return actions.sort((a, b) => {
        const priorityOrder = { Urgent: 0, High: 1, Medium: 2, Low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
}

export function getSimulationResult(segment, action, customerCount) {
    const baseRates = {
        'Cashback Rewards': { retention: 28, revenue: 15 },
        'Loan Upgrade Offer': { retention: 24, revenue: 32 },
        'Product Bundle': { retention: 18, revenue: 25 },
        'Digital Onboarding': { retention: 22, revenue: 10 },
        'Loyalty Benefits': { retention: 31, revenue: 8 },
        'RM Intervention': { retention: 42, revenue: 20 },
        'Win-back Campaign': { retention: 38, revenue: 18 },
    };
    const rate = baseRates[action] || { retention: 20, revenue: 12 };
    const retained = Math.round(customerCount * (rate.retention / 100));
    const revenueImpact = Math.round(retained * 2500);
    return {
        retained,
        lost: customerCount - retained,
        retentionRate: rate.retention,
        revenueImpact,
        roiMultiple: (rate.revenue / 5).toFixed(1),
    };
}
