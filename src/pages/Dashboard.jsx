import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAuth } from '../App';
import { enrichedCustomers, getStats, getChurnDistribution, getMonthlyEngagementTrend } from '../utils/churnEngine';
import { Users, AlertTriangle, TrendingDown, Shield, BarChart2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const complaintImpact = [
    { complaints: '0', retentionRate: 94, avgScore: 22 },
    { complaints: '1-2', retentionRate: 78, avgScore: 41 },
    { complaints: '3-4', retentionRate: 58, avgScore: 67 },
    { complaints: '5+', retentionRate: 32, avgScore: 88 },
];

const productUsage = [
    { name: 'Savings', count: 50 },
    { name: 'FD', count: 28 },
    { name: 'Credit Card', count: 22 },
    { name: 'Insurance', count: 19 },
    { name: 'SIP/MF', count: 16 },
    { name: 'Personal Loan', count: 13 },
    { name: 'Home Loan', count: 9 },
    { name: 'Demat', count: 7 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
            {payload.map((p, i) => (
                <div key={i} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</div>
            ))}
        </div>
    );
};

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const stats = getStats();
    const churnDist = getChurnDistribution();
    const trend = getMonthlyEngagementTrend();
    const [animateStats, setAnimateStats] = useState(false);

    useEffect(() => {
        setTimeout(() => setAnimateStats(true), 100);
    }, []);

    const criticalCustomers = enrichedCustomers
        .filter(c => c.riskCategory === 'Critical')
        .slice(0, 5);

    const recentAlerts = enrichedCustomers
        .filter(c => c.anomalies.length > 0)
        .slice(0, 4);

    return (
        <div className="fade-in">
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h1 className="page-title">Command Center</h1>
                        <p className="page-subtitle">Welcome back, {user.name} · AI models last updated: Today, 06:00 AM IST</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 8, padding: '8px 14px', fontSize: 12 }}>
                            <div style={{ color: 'var(--accent-green)', fontWeight: 700 }}>Model Accuracy</div>
                            <div style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: 18 }}>94.7%</div>
                        </div>
                        <div style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: 8, padding: '8px 14px', fontSize: 12 }}>
                            <div style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>Data Freshness</div>
                            <div style={{ color: 'var(--text-primary)', fontWeight: 800, fontSize: 18 }}>Live</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Critical Alert */}
            {stats.critical > 0 && (
                <div className="alert-banner danger mb-4">
                    <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                    <div>
                        <strong>⚠️ {stats.critical} customers are at Critical churn risk</strong>
                        <div style={{ fontSize: 12, marginTop: 2, opacity: 0.8 }}>Immediate RM intervention recommended. Click "AI Recommendations" for action plans.</div>
                    </div>
                    <button className="btn btn-danger btn-sm" style={{ marginLeft: 'auto', flexShrink: 0 }} onClick={() => navigate('/recommendations')}>
                        Take Action
                    </button>
                </div>
            )}

            {/* Stats Grid */}
            <div className="stat-grid">
                <div className="stat-card blue">
                    <div className="stat-icon blue"><Users size={20} color="var(--accent-blue)" /></div>
                    <div className={`stat-value blue ${animateStats ? 'fade-in' : ''}`}>{stats.total}</div>
                    <div className="stat-label">Total Customers</div>
                    <div className="stat-trend up"><ArrowUpRight size={12} /> +3 this month</div>
                </div>
                <div className="stat-card yellow">
                    <div className="stat-icon yellow"><TrendingDown size={20} color="var(--accent-yellow)" /></div>
                    <div className={`stat-value yellow ${animateStats ? 'fade-in' : ''}`}>{stats.atRisk}</div>
                    <div className="stat-label">Customers at Risk</div>
                    <div className="stat-trend down"><ArrowDownRight size={12} /> +4 since last week</div>
                </div>
                <div className="stat-card red">
                    <div className="stat-icon red"><AlertTriangle size={20} color="var(--accent-red)" /></div>
                    <div className={`stat-value red ${animateStats ? 'fade-in' : ''}`}>{stats.highRisk}</div>
                    <div className="stat-label">High + Critical Risk</div>
                    <div className="stat-trend down"><ArrowDownRight size={12} /> Needs intervention</div>
                </div>
                <div className="stat-card green">
                    <div className="stat-icon green"><Shield size={20} color="var(--accent-green)" /></div>
                    <div className={`stat-value green ${animateStats ? 'fade-in' : ''}`}>{stats.avgRetention}%</div>
                    <div className="stat-label">Retention Success Rate</div>
                    <div className="stat-trend up"><ArrowUpRight size={12} /> +2.1% vs last month</div>
                </div>
            </div>

            {/* Charts Row 1 */}
            <div className="charts-grid mb-4">
                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">Churn Risk Distribution</div>
                            <div className="card-subtitle">AI-computed risk segmentation across all customers</div>
                        </div>
                    </div>
                    <div className="chart-wrap" style={{ height: 240 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={churnDist} cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={3} dataKey="value">
                                    {churnDist.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                                <Legend formatter={(value) => <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{value}</span>} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                        {churnDist.map(d => (
                            <div key={d.name} style={{ flex: 1, minWidth: 80, background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: '8px 10px', textAlign: 'center', border: `1px solid ${d.color}25` }}>
                                <div style={{ fontSize: 18, fontWeight: 800, color: d.color }}>{d.value}</div>
                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{d.name}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">Monthly Engagement Trend</div>
                            <div className="card-subtitle">Average customer engagement vs at-risk count</div>
                        </div>
                    </div>
                    <div className="chart-wrap" style={{ height: 280 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="engagementGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="avgEngagement" stroke="#3b82f6" fill="url(#engagementGrad)" strokeWidth={2} name="Avg Engagement" />
                                <Area type="monotone" dataKey="atRisk" stroke="#ef4444" fill="url(#riskGrad)" strokeWidth={2} name="At-Risk Count" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="charts-grid mb-4">
                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">Complaint Impact Analysis</div>
                            <div className="card-subtitle">How complaints affect retention & churn score</div>
                        </div>
                    </div>
                    <div className="chart-wrap" style={{ height: 220 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={complaintImpact} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="complaints" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} label={{ value: 'Complaints Filed', position: 'insideBottom', offset: -2, fill: 'var(--text-muted)', fontSize: 10 }} />
                                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="retentionRate" fill="#22c55e" radius={[4, 4, 0, 0]} name="Retention Rate %" />
                                <Bar dataKey="avgScore" fill="#ef4444" radius={[4, 4, 0, 0]} name="Avg Churn Score" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">Product Usage Analytics</div>
                            <div className="card-subtitle">Distribution of banking products across customers</div>
                        </div>
                    </div>
                    <div className="chart-wrap" style={{ height: 220 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={productUsage} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} />
                                <YAxis dataKey="name" type="category" tick={{ fill: 'var(--text-primary)', fontSize: 11 }} axisLine={false} width={70} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="count" fill="#06b6d4" radius={[0, 4, 4, 0]} name="Customers" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid-2">
                {/* Critical Customers */}
                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">🚨 Critical Risk Customers</div>
                            <div className="card-subtitle">Require immediate attention</div>
                        </div>
                        <button className="btn btn-outline btn-sm" onClick={() => navigate('/customers')}>View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {criticalCustomers.map(c => (
                            <div
                                key={c.id}
                                onClick={() => navigate(`/customers/${c.id}`)}
                                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'rgba(239,68,68,0.05)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.15)', cursor: 'pointer', transition: 'all 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)'}
                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(239,68,68,0.15)'}
                            >
                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(239,68,68,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#ef4444' }}>
                                    {c.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.id} · {c.segment} · {c.daysSinceLogin}d inactive</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 18, fontWeight: 800, color: '#ef4444' }}>{c.churnScore}</div>
                                    <div style={{ fontSize: 9, color: 'var(--text-muted)', textAlign: 'center' }}>RISK</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Anomaly Alerts */}
                <div className="card">
                    <div className="card-header">
                        <div>
                            <div className="card-title">🔍 Anomaly Alerts</div>
                            <div className="card-subtitle">Unusual behavioral patterns detected</div>
                        </div>
                        <button className="btn btn-outline btn-sm" onClick={() => navigate('/fraud')}>View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {recentAlerts.map(c => (
                            <div key={c.id} style={{ padding: '10px 12px', background: 'rgba(234,179,8,0.04)', borderRadius: 8, border: '1px solid rgba(234,179,8,0.15)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</span>
                                    <span className={`risk-badge ${c.riskCategory}`}>{c.riskCategory}</span>
                                </div>
                                {c.anomalies.slice(0, 1).map((a, i) => (
                                    <div key={i} style={{ fontSize: 12, color: '#fde047', display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <span>⚠️</span> {a}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
