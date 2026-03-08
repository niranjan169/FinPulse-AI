import React from 'react';
import { useNavigate } from 'react-router-dom';
import { enrichedCustomers } from '../utils/churnEngine';
import { ShieldAlert, Activity, Eye, AlertTriangle } from 'lucide-react';

export default function FraudSignals() {
    const navigate = useNavigate();

    // Aggregate all anomalies from customers
    const allAnomalies = [];
    enrichedCustomers.forEach(c => {
        c.anomalies.forEach(a => {
            allAnomalies.push({ customer: c, anomaly: a });
        });
    });

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Anomaly & Risk Detection</h1>
                <p className="page-subtitle">AI-flagged deviations from baseline behavioral patterns</p>
            </div>

            <div className="grid-3 mb-4">
                <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.4)' }}>
                    <div className="card-title mb-2"><ShieldAlert size={16} style={{ display: 'inline', marginRight: 6, color: '#ef4444' }} /> Anomalies Detected</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--accent-red)' }}>{allAnomalies.length}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Requiring immediate review</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2"><Activity size={16} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-blue)' }} /> Pattern Scans</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)' }}>12,450</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Daily transaction nodes analyzed</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2"><AlertTriangle size={16} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-orange)' }} /> High Risk Volume</div>
                    <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)' }}>
                        ₹{(allAnomalies.reduce((sum, item) => sum + item.customer.avgMonthlyBalance, 0) / 1000).toFixed(0)}k
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total balance in volatile states</div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <div className="card-title">🚨 Active Security & Behavioral Alerts</div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Flagged Behavior Segment</th>
                            <th>AI Risk Description</th>
                            <th>Risk Delta</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allAnomalies.map((item, i) => (
                            <tr key={i} onClick={() => navigate(`/customers/${item.customer.id}`)}>
                                <td>
                                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.customer.name}</div>
                                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{item.customer.id}</div>
                                </td>
                                <td><span className="tag tag-red">{item.anomaly.split(' ')[0]} Anomaly</span></td>
                                <td style={{ minWidth: 200, color: '#fca5a5', fontSize: 12 }}>⚠️ {item.anomaly}</td>
                                <td style={{ color: 'var(--accent-red)', fontWeight: 600 }}>+{(item.customer.churnScore / 3).toFixed(1)}pts</td>
                                <td><span className="status-badge draft">Unreviewed</span></td>
                                <td>
                                    <button className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/customers/${item.customer.id}`) }}>
                                        Investigate <Eye size={12} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {allAnomalies.length === 0 && (
                            <tr><td colSpan="6" style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No behavioral anomalies detected.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
