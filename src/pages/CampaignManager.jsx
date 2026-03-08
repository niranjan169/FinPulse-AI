import React, { useState } from 'react';
import { campaigns, campaignTargets, campaignChannels } from '../data/campaigns';
import { Megaphone, Plus, Search, Filter, PlayCircle, BarChart2 } from 'lucide-react';

export default function CampaignManager() {
    const [data, setData] = useState(campaigns);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);

    const [newCamp, setNewCamp] = useState({ name: '', target: 'High Risk', channel: 'Email', budget: '' });

    const filtered = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.target.toLowerCase().includes(search.toLowerCase()));

    const handleLaunch = (e) => {
        e.preventDefault();
        if (!newCamp.name) return;
        const newEntry = {
            id: `CMP00${data.length + 1}`,
            name: newCamp.name,
            target: newCamp.target,
            channel: newCamp.channel,
            status: 'Active',
            launched: new Date().toISOString().split('T')[0],
            reach: 0, opened: 0, converted: 0,
            budget: parseInt(newCamp.budget) || 10000
        };
        setData([newEntry, ...data]);
        setShowModal(false);
        setNewCamp({ name: '', target: 'High Risk', channel: 'Email', budget: '' });
    };

    return (
        <div className="fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="page-title">Outreach Campaign Manager</h1>
                    <p className="page-subtitle">Launch and monitor retention and cross-sell campaigns</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <Plus size={16} /> New Campaign
                </button>
            </div>

            <div className="grid-3 mb-4">
                <div className="card">
                    <div className="card-title mb-2">Active Campaigns</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-green)' }}>{data.filter(c => c.status === 'Active').length}</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2">Total Reach</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-blue)' }}>{data.reduce((sum, c) => sum + c.reach, 0).toLocaleString()}</div>
                </div>
                <div className="card">
                    <div className="card-title mb-2">Avg Conversion Rate</div>
                    <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent-indigo)' }}>
                        {Math.round((data.reduce((sum, c) => sum + c.converted, 0) / Math.max(1, data.reduce((sum, c) => sum + c.reach, 0))) * 100)}%
                    </div>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                    <div className="search-wrap" style={{ flex: 1, maxWidth: 300 }}>
                        <Search size={14} className="search-icon" />
                        <input className="form-input" style={{ paddingLeft: 34 }} placeholder="Search campaigns..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Campaign Name</th>
                            <th>Target Segment</th>
                            <th>Channel</th>
                            <th>Status</th>
                            <th>Performance</th>
                            <th>Budget</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(c => (
                            <tr key={c.id}>
                                <td>
                                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>{c.name}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.id} · Launched: {c.launched || 'N/A'}</div>
                                </td>
                                <td><span className="tag tag-blue">{c.target}</span></td>
                                <td>{c.channel}</td>
                                <td><span className={`status-badge ${c.status.toLowerCase()}`}>{c.status}</span></td>
                                <td>
                                    <div style={{ fontSize: 11 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Conv: {c.converted}/{c.reach}</span>
                                            <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>{c.reach > 0 ? Math.round((c.converted / c.reach) * 100) : 0}%</span>
                                        </div>
                                        <div className="progress-bar-wrap" style={{ height: 4 }}>
                                            <div className="progress-bar-fill" style={{ width: `${c.reach > 0 ? (c.converted / c.reach) * 100 : 0}%`, background: 'var(--accent-green)' }} />
                                        </div>
                                    </div>
                                </td>
                                <td style={{ fontSize: 12 }}>₹{c.budget.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content slide-in">
                        <div className="modal-header">
                            <div className="modal-title">Launch New Campaign</div>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleLaunch}>
                            <div className="form-group">
                                <label className="form-label">Campaign Name</label>
                                <input required className="form-input" value={newCamp.name} onChange={e => setNewCamp({ ...newCamp, name: e.target.value })} placeholder="e.g. Q4 HNI Retention Drive" />
                            </div>
                            <div className="grid-2">
                                <div className="form-group">
                                    <label className="form-label">Target Segment / Risk Level</label>
                                    <select className="form-select" value={newCamp.target} onChange={e => setNewCamp({ ...newCamp, target: e.target.value })}>
                                        {campaignTargets.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Outreach Channel</label>
                                    <select className="form-select" value={newCamp.channel} onChange={e => setNewCamp({ ...newCamp, channel: e.target.value })}>
                                        {campaignChannels.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Campaign Budget (₹)</label>
                                <input type="number" required className="form-input" value={newCamp.budget} onChange={e => setNewCamp({ ...newCamp, budget: e.target.value })} placeholder="50000" />
                            </div>

                            <div style={{ marginTop: 24, padding: 16, background: 'rgba(59,130,246,0.1)', borderRadius: 8, border: '1px solid rgba(59,130,246,0.2)' }}>
                                <div style={{ display: 'flex', gap: 10 }}>
                                    <PlayCircle size={20} color="var(--accent-blue)" />
                                    <div>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>AI Audience Selection</div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>The platform will automatically select customers matching the <strong>{newCamp.target}</strong> criteria and optimize send times using behavioral models.</div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Launch Campaign</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
