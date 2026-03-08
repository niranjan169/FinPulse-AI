import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { enrichedCustomers } from '../utils/churnEngine';
import { getRecommendations } from '../utils/recommendationEngine';
import { ArrowLeft, MapPin, Calendar, Package, CreditCard, AlertCircle } from 'lucide-react';

const mockTransactionTrend = [
    { month: 'Oct', txn: 18, balance: 48000 },
    { month: 'Nov', txn: 14, balance: 45000 },
    { month: 'Dec', txn: 10, balance: 40000 },
    { month: 'Jan', txn: 7, balance: 36000 },
    { month: 'Feb', txn: 4, balance: 31000 },
    { month: 'Mar', txn: 3, balance: 28000 },
];

export default function CustomerProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const customer = enrichedCustomers.find(c => c.id === id);
    const [activeTab, setActiveTab] = useState('overview');

    if (!customer) return (
        <div className="fade-in" style={{ textAlign: 'center', padding: 60 }}>
            <div style={{ fontSize: 40 }}>😕</div>
            <div style={{ fontSize: 18, color: 'var(--text-primary)', marginTop: 12 }}>Customer not found</div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/customers')}>Back to Customers</button>
        </div>
    );

    const recommendations = getRecommendations(customer);

    const radarData = [
        { metric: 'Digital Activity', value: customer.digitalActivity },
        { metric: 'Transaction Freq', value: Math.min(100, customer.transactionFrequency * 3) },
        { metric: 'Product Usage', value: customer.productCount * 12.5 },
        { metric: 'Balance Health', value: Math.min(100, customer.avgMonthlyBalance / 5000) },
        { metric: 'Tenure', value: Math.min(100, customer.tenure * 3.5) },
        { metric: 'Satisfaction', value: Math.max(0, 100 - customer.complaints * 15) },
    ];

    const transactionData = mockTransactionTrend.map((d, i) => ({
        ...d,
        txn: Math.max(1, customer.transactionFrequency + (3 - i) * 2),
        balance: Math.round(customer.avgMonthlyBalance * (1 + (5 - i) * 0.04)),
    }));

    const tabs = ['overview', 'transactions', 'insights', 'recommendations'];

    return (
        <div className="fade-in">
            {/* Back button + Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <button className="btn btn-outline btn-sm" onClick={() => navigate('/customers')}>
                    <ArrowLeft size={14} /> Back
                </button>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${customer.riskColor}25`, border: `2px solid ${customer.riskColor}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, color: customer.riskColor }}>
                            {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <h1 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)' }}>{customer.name}</h1>
                                <span className={`risk-badge ${customer.riskCategory}`}>{customer.riskCategory} Risk</span>
                                {customer.anomalies.length > 0 && <span className="tag tag-red">⚠️ Anomaly Detected</span>}
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                                {customer.id} · {customer.segment} · <MapPin size={10} style={{ display: 'inline' }} /> {customer.city}
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 40, fontWeight: 900, color: customer.riskColor, lineHeight: 1 }}>{customer.churnScore}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>CHURN SCORE</div>
                </div>
            </div>

            {/* Info Cards Row */}
            <div className="grid-4 mb-4">
                <div className="info-box">
                    <div className="info-box-label">Account Type</div>
                    <div className="info-box-value">{customer.accountType}</div>
                </div>
                <div className="info-box">
                    <div className="info-box-label">Tenure</div>
                    <div className="info-box-value">{customer.tenure} yrs</div>
                </div>
                <div className="info-box">
                    <div className="info-box-label">Avg Monthly Balance</div>
                    <div className="info-box-value">₹{customer.avgMonthlyBalance.toLocaleString()}</div>
                </div>
                <div className="info-box">
                    <div className="info-box-label">Engagement Score</div>
                    <div className="info-box-value" style={{ color: customer.engagementScore > 50 ? 'var(--accent-green)' : customer.engagementScore > 25 ? 'var(--accent-yellow)' : 'var(--accent-red)' }}>
                        {customer.engagementScore}/100
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 16, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
                {tabs.map(t => (
                    <button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        style={{
                            padding: '8px 18px', background: 'transparent', border: 'none',
                            borderBottom: `2px solid ${activeTab === t ? 'var(--accent-blue)' : 'transparent'}`,
                            cursor: 'pointer', fontSize: 13, fontWeight: 600,
                            color: activeTab === t ? 'var(--accent-blue)' : 'var(--text-muted)',
                            textTransform: 'capitalize', transition: 'all 0.2s',
                        }}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {/* Tab: Overview */}
            {activeTab === 'overview' && (
                <div className="grid-2 fade-in">
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title">📡 Behavioral Radar</div>
                            <div className="card-subtitle">6-dimension customer health profile</div>
                        </div>
                        <div style={{ height: 260 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 8 }} />
                                    <Radar name={customer.name} dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {/* Products */}
                        <div className="card">
                            <div className="card-header">
                                <div className="card-title"><Package size={14} style={{ display: 'inline', marginRight: 6 }} />Product Portfolio</div>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                {customer.products.map(p => (
                                    <span key={p} className="tag tag-blue">{p}</span>
                                ))}
                            </div>
                            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                                {customer.productCount} products · {customer.productCount >= 4 ? '✅ High stickiness' : customer.productCount >= 2 ? '⚠️ Medium stickiness' : '🔴 Low stickiness — cross-sell opportunity'}
                            </div>
                        </div>

                        {/* Churn Factors */}
                        <div className="card">
                            <div className="card-header">
                                <div className="card-title">🎯 Churn Risk Factors</div>
                            </div>
                            {customer.churnFactors.length === 0 ? (
                                <div style={{ fontSize: 13, color: 'var(--accent-green)' }}>✅ No significant risk factors identified</div>
                            ) : (
                                <div className="factor-list">
                                    {customer.churnFactors.map((f, i) => (
                                        <div key={i} className="factor-item" style={{ borderColor: f.weight > 18 ? 'var(--accent-red)' : f.weight > 10 ? 'var(--accent-yellow)' : 'var(--accent-blue)' }}>
                                            <div>
                                                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 12 }}>{f.factor}</div>
                                                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{f.description}</div>
                                            </div>
                                            <div style={{ fontSize: 13, fontWeight: 700, color: f.weight > 18 ? 'var(--accent-red)' : f.weight > 10 ? 'var(--accent-yellow)' : 'var(--accent-blue)', flexShrink: 0, marginLeft: 8 }}>
                                                -{f.weight}pts
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Tab: Transactions */}
            {activeTab === 'transactions' && (
                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title">Transaction Frequency Trend</div>
                            <div className="card-subtitle">Last 6 months · Declining trend detected</div>
                        </div>
                        <div style={{ height: 220 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={transactionData}>
                                    <defs>
                                        <linearGradient id="txnGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                    <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                                    <Area type="monotone" dataKey="txn" stroke="#3b82f6" fill="url(#txnGrad)" strokeWidth={2} name="Transactions/month" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-header">
                            <div className="card-title">Account Balance Trend</div>
                            <div className="card-subtitle">Monthly average balance · ₹ thousands</div>
                        </div>
                        <div style={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={transactionData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                                    <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={v => [`₹${v.toLocaleString()}`, 'Avg Balance']} />
                                    <Line type="monotone" dataKey="balance" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316', r: 4 }} name="Avg Balance" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}

            {/* Tab: Insights */}
            {activeTab === 'insights' && (
                <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="ai-insight">
                        <div className="ai-insight-header">🤖 AI Model Explanation (XGBoost)</div>
                        <div className="ai-insight-text">
                            {customer.name} has received a churn risk score of <strong>{customer.churnScore}/100</strong>, placing them in the <strong>{customer.riskCategory} Risk</strong> category.
                            {customer.churnFactors.length > 0 ? ` Key drivers include: ${customer.churnFactors.map(f => f.factor).join(', ')}.` : ' Customer shows minimal churn signals.'}
                            {' '}The model analyzed {customer.tenure} years of banking history, {customer.transactionFrequency} monthly transactions,
                            {customer.complaints} complaint records, and digital engagement score of {customer.digitalActivity}/100.
                        </div>
                    </div>

                    {customer.lifeEvents.length > 0 && (
                        <div className="card">
                            <div className="card-header">
                                <div className="card-title">🌟 Life Event Detection</div>
                                <div className="card-subtitle">AI-inferred life stage signals from spending patterns</div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {customer.lifeEvents.map((e, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: 'rgba(99,102,241,0.06)', borderRadius: 8, border: '1px solid rgba(99,102,241,0.2)' }}>
                                        <span style={{ fontSize: 26 }}>{e.icon}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{e.event}</div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>AI Confidence: {e.confidence}%</div>
                                        </div>
                                        <div className="progress-bar-wrap" style={{ width: 80 }}>
                                            <div className="progress-bar-fill" style={{ width: `${e.confidence}%`, background: 'var(--gradient-primary)' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {customer.anomalies.length > 0 && (
                        <div className="card">
                            <div className="card-header">
                                <div className="card-title"><AlertCircle size={14} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-red)' }} />Anomaly Signals</div>
                            </div>
                            {customer.anomalies.map((a, i) => (
                                <div key={i} className="alert-banner danger" style={{ marginBottom: 8 }}>
                                    <span>🚨</span> {a}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="card">
                        <div className="card-title" style={{ marginBottom: 12 }}>📊 Key Statistics</div>
                        <div className="grid-3" style={{ gap: 10 }}>
                            {[
                                { label: 'Days Since Login', value: `${customer.daysSinceLogin}d`, color: customer.daysSinceLogin > 60 ? 'var(--accent-red)' : 'var(--accent-green)' },
                                { label: 'Complaint Count', value: customer.complaints, color: customer.complaints >= 3 ? 'var(--accent-red)' : 'var(--accent-green)' },
                                { label: 'Product Count', value: customer.productCount, color: 'var(--accent-blue)' },
                                { label: 'Income Level', value: customer.incomeLevel, color: 'var(--accent-cyan)' },
                                { label: 'Customer Segment', value: customer.segment, color: 'var(--accent-indigo)' },
                                { label: 'City', value: customer.city, color: 'var(--text-primary)' },
                            ].map((s, i) => (
                                <div key={i} className="info-box" style={{ textAlign: 'center' }}>
                                    <div className="info-box-label">{s.label}</div>
                                    <div className="info-box-value" style={{ color: s.color }}>{s.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Tab: Recommendations */}
            {activeTab === 'recommendations' && (
                <div className="fade-in">
                    <div className="ai-insight" style={{ marginBottom: 16 }}>
                        <div className="ai-insight-header">🎯 AI Recommendation Engine</div>
                        <div className="ai-insight-text">Based on churn score of {customer.churnScore} and {customer.churnFactors.length} risk factors, the following {recommendations.length} personalized actions are recommended for {customer.name}.</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {recommendations.map(r => (
                            <div key={r.id} className="rec-card">
                                <div className="rec-icon">{r.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <div className={`rec-priority ${r.priority}`}>{r.priority} Priority · {r.channel}</div>
                                    <div className="rec-action">{r.action}</div>
                                    <div className="rec-desc">{r.description}</div>
                                    <div className="rec-impact">📈 Expected Impact: {r.expectedImpact}</div>
                                </div>
                                <button className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>Launch</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
