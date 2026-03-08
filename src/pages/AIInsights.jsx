import React from 'react';
import { useNavigate } from 'react-router-dom';
import { enrichedCustomers } from '../utils/churnEngine';
import { Brain, Star, Clock, Target, ArrowRight } from 'lucide-react';

export default function AIInsights() {
    const navigate = useNavigate();

    // Aggregate all life events from customers
    const allEvents = [];
    enrichedCustomers.forEach(c => {
        c.lifeEvents.forEach(e => {
            allEvents.push({ customer: c, event: e });
        });
    });

    // Sort by confidence
    allEvents.sort((a, b) => b.event.confidence - a.event.confidence);

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">AI Life Event Insights</h1>
                <p className="page-subtitle">Predictive models detecting major customer life stages based on transaction and balance behavior</p>
            </div>

            <div className="ai-insight mb-4">
                <div className="ai-insight-header"><Brain size={14} /> Model Context (Random Forest Classifier)</div>
                <div className="ai-insight-text">
                    Life event detection runs nightly, analyzing spending spikes, geographical transaction changes, and balance shifts.
                    Use these insights to proactively offer relevant financial products (e.g., home loan for relocation, joint accounts for marriage)
                    BEFORE the customer seeks them from competitors.
                </div>
            </div>

            <div className="grid-3 mb-4">
                <div className="card" style={{ borderColor: 'rgba(99, 102, 241, 0.4)' }}>
                    <div className="card-title mb-2"><Target size={16} style={{ display: 'inline', marginRight: 6, color: '#6366f1' }} /> Detected Events</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)' }}>{allEvents.length}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Actionable life stages identified</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2"><Star size={16} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-yellow)' }} /> Avg Confidence</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)' }}>
                        {Math.round(allEvents.reduce((s, e) => s + e.event.confidence, 0) / (allEvents.length || 1))}%
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Prediction accuracy score</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2"><Clock size={16} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-green)' }} /> Time to Action</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)' }}>{'<'} 14d</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Optimal outreach window</div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <div className="card-title">Priority Opportunities</div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Detected Life Event</th>
                            <th>AI Confidence</th>
                            <th>Recommended Cross-Sell</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allEvents.map((item, i) => {
                            // Map events to theoretical products
                            let product = 'Pre-approved Personal Loan';
                            if (item.event.event.includes('Marriage')) product = 'Joint Account / Wealth Plan';
                            if (item.event.event.includes('Relocation')) product = 'Home Loan Pre-approval';
                            if (item.event.event.includes('Career')) product = 'Salary Account Upgrade / Credit Card';
                            if (item.event.event.includes('Medical')) product = 'Health Insurance Top-up';

                            return (
                                <tr key={i} onClick={() => navigate(`/customers/${item.customer.id}`)}>
                                    <td>
                                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.customer.name}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{item.customer.segment} · {item.customer.age} yrs</div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span style={{ fontSize: 20 }}>{item.event.icon}</span>
                                            <span style={{ fontSize: 13, fontWeight: 500 }}>{item.event.event}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div className="progress-bar-wrap" style={{ width: 60 }}>
                                                <div className="progress-bar-fill" style={{ width: `${item.event.confidence}%`, background: item.event.confidence > 70 ? 'var(--accent-green)' : 'var(--accent-yellow)' }} />
                                            </div>
                                            <span style={{ fontSize: 11, fontWeight: 600, color: item.event.confidence > 70 ? 'var(--accent-green)' : 'var(--accent-yellow)' }}>
                                                {item.event.confidence}%
                                            </span>
                                        </div>
                                    </td>
                                    <td><span className="tag tag-purple">{product}</span></td>
                                    <td>
                                        <button className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/customers/${item.customer.id}`) }}>
                                            View Profile <ArrowRight size={12} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
