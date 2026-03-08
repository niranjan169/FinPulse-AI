import React, { useState } from 'react';
import { getSimulationResult } from '../utils/recommendationEngine';
import { campaignTargets } from '../data/campaigns';
import { PlayCircle, PieChart as PieIcon, ArrowRight, DollarSign, Users } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function Simulator() {
    const [segment, setSegment] = useState('High Risk');
    const [action, setAction] = useState('Cashback Rewards');
    const [population, setPopulation] = useState(100);
    const [result, setResult] = useState(null);

    const actions = ['Cashback Rewards', 'Loan Upgrade Offer', 'Product Bundle', 'Digital Onboarding', 'Loyalty Benefits', 'RM Intervention', 'Win-back Campaign'];

    const runSimulation = (e) => {
        e.preventDefault();
        const res = getSimulationResult(segment, action, population);
        setResult(res);
    };

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Engagement Strategy Simulator</h1>
                <p className="page-subtitle">Test 'What-If' scenarios using historical retention models to predict campaign ROI</p>
            </div>

            <div className="grid-2">
                {/* Simulation Form */}
                <div className="card">
                    <div className="card-header border-b pb-3 mb-4" style={{ borderBottom: '1px solid var(--border)' }}>
                        <div className="card-title">Configure Scenario</div>
                    </div>
                    <form onSubmit={runSimulation}>
                        <div className="form-group">
                            <label className="form-label">Target Segment</label>
                            <select className="form-select" value={segment} onChange={e => setSegment(e.target.value)}>
                                {campaignTargets.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Proposed Action / Offer</label>
                            <select className="form-select" value={action} onChange={e => setAction(e.target.value)}>
                                {actions.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Target Population Size</label>
                            <input type="number" className="form-input" min="10" max="10000" value={population} onChange={e => setPopulation(Number(e.target.value))} />
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Number of customers to include in the simulation</div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}>
                            <PlayCircle size={16} /> Run AI Simulation
                        </button>
                    </form>

                    <div className="ai-insight mt-4">
                        <div className="ai-insight-header">How this works</div>
                        <div className="ai-insight-text" style={{ fontSize: 11 }}>
                            The simulator uses causal inference models trained on past campaign data. It accounts for segment elasticity — e.g., Youth segments respond better to cashback, while Senior segments respond to RM intervention.
                        </div>
                    </div>
                </div>

                {/* Simulation Results */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="card-header border-b pb-3 mb-0" style={{ borderBottom: '1px solid var(--border)' }}>
                        <div className="card-title">Predicted Outcome</div>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '20px 0' }}>
                        {!result ? (
                            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                                <PieIcon size={48} style={{ opacity: 0.2, margin: '0 auto 12px' }} />
                                <div>Configure and run simulation to view projected ROI</div>
                            </div>
                        ) : (
                            <div className="fade-in">
                                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                                    <div style={{ fontSize: 48, fontWeight: 900, color: 'var(--accent-green)', lineHeight: 1 }}>{result.retentionRate}%</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>Predicted Retention Rate</div>
                                </div>

                                <div className="grid-2 mb-4">
                                    <div style={{ background: 'rgba(34,197,94,0.05)', padding: 16, borderRadius: 12, border: '1px solid rgba(34,197,94,0.2)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-green)', marginBottom: 8 }}>
                                            <Users size={16} /> <span style={{ fontSize: 12, fontWeight: 600 }}>Customers Saved</span>
                                        </div>
                                        <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>{result.retained} <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>/ {population}</span></div>
                                    </div>

                                    <div style={{ background: 'rgba(59,130,246,0.05)', padding: 16, borderRadius: 12, border: '1px solid rgba(59,130,246,0.2)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-blue)', marginBottom: 8 }}>
                                            <DollarSign size={16} /> <span style={{ fontSize: 12, fontWeight: 600 }}>Est. Revenue Saved</span>
                                        </div>
                                        <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>₹{(result.revenueImpact / 1000).toFixed(1)}k</div>
                                    </div>
                                </div>

                                <div style={{ height: 160, position: 'relative' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={[
                                                    { name: 'Retained', value: result.retained, color: '#22c55e' },
                                                    { name: 'Likely Churn', value: result.lost, color: '#ef4444' }
                                                ]}
                                                cx="50%" cy="50%"
                                                innerRadius={50} outerRadius={70}
                                                paddingAngle={2}
                                                dataKey="value"
                                            >
                                                <Cell fill="#22c55e" />
                                                <Cell fill="#ef4444" opacity={0.3} />
                                            </Pie>
                                            <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>ROI Multiple</div>
                                        <div style={{ fontSize: 16, fontWeight: 800 }}>{result.roiMultiple}x</div>
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
