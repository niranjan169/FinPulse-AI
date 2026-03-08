import React from 'react';
import { useNavigate } from 'react-router-dom';
import { enrichedCustomers } from '../utils/churnEngine';
import { getRecommendations } from '../utils/recommendationEngine';
import { TrendingUp, Users, ArrowRight, MousePointerClick } from 'lucide-react';

export default function Recommendations() {
    const navigate = useNavigate();

    // Aggregate recommendations for critical/high risk customers
    const atRiskCustomers = enrichedCustomers.filter(c => c.riskCategory === 'Critical' || c.riskCategory === 'High');

    const allRecs = [];
    atRiskCustomers.forEach(c => {
        const recs = getRecommendations(c);
        if (recs.length > 0) {
            allRecs.push({ customer: c, rec: recs[0] }); // Take the top priority recommendation for each
        }
    });

    // Group by priority
    const groupedRecs = {
        Urgent: allRecs.filter(r => r.rec.priority === 'Urgent'),
        High: allRecs.filter(r => r.rec.priority === 'High'),
    };

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Next-Best-Action Hub</h1>
                <p className="page-subtitle">AI-generated retention strategies for your highest risk customers</p>
            </div>

            <div className="grid-3 mb-4">
                <div className="card">
                    <div className="card-title mb-2">Total High-Risk Actions</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-blue)' }}>{allRecs.length}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pending outreach tasks</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2">Urgent Interventions</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-red)' }}>{groupedRecs.Urgent.length}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Require RM contact within 24h</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2">Projected Retention</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-green)' }}>+18.5%</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>If all actions are executed</div>
                </div>
            </div>

            <div className="grid-2">
                {/* Urgent Actions */}
                <div className="card">
                    <div className="card-header border-b pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
                        <div className="card-title" style={{ color: 'var(--accent-red)', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-red)', display: 'inline-block' }}></span>
                            Urgent Priority
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                        {groupedRecs.Urgent.map((item, i) => (
                            <div key={i} className="rec-card" style={{ padding: '12px 14px' }}>
                                <div className="customer-avatar" style={{ background: `${item.customer.riskColor}20`, color: item.customer.riskColor }}>
                                    {item.customer.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }} className="cursor-pointer hover:underline" onClick={() => navigate(`/customers/${item.customer.id}`)}>
                                                {item.customer.name} <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>({item.customer.segment})</span>
                                            </div>
                                            <div className="rec-action" style={{ fontSize: 12, marginTop: 4 }}>{item.rec.icon} {item.rec.action}</div>
                                            <div className="rec-desc" style={{ fontSize: 11, marginTop: 2 }}>{item.rec.description}</div>
                                            <div className="rec-impact" style={{ fontSize: 10 }}>{item.rec.expectedImpact}</div>
                                        </div>
                                        <button className="btn btn-primary btn-sm">Launch</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {groupedRecs.Urgent.length === 0 && <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)', fontSize: 12 }}>No urgent actions pending</div>}
                    </div>
                </div>

                {/* High Actions */}
                <div className="card">
                    <div className="card-header border-b pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
                        <div className="card-title" style={{ color: 'var(--accent-orange)', display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-orange)', display: 'inline-block' }}></span>
                            High Priority
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                        {groupedRecs.High.slice(0, 5).map((item, i) => (
                            <div key={i} className="rec-card" style={{ padding: '12px 14px' }}>
                                <div className="customer-avatar" style={{ background: `${item.customer.riskColor}20`, color: item.customer.riskColor }}>
                                    {item.customer.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }} className="cursor-pointer hover:underline" onClick={() => navigate(`/customers/${item.customer.id}`)}>
                                                {item.customer.name}
                                            </div>
                                            <div className="rec-action" style={{ fontSize: 12, marginTop: 4 }}>{item.rec.icon} {item.rec.action}</div>
                                        </div>
                                        <button className="btn btn-outline btn-sm">Review</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
