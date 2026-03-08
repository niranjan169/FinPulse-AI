import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { enrichedCustomers } from '../utils/churnEngine';
import { Search, Filter, ChevronUp, ChevronDown, Eye } from 'lucide-react';

export default function CustomerRisk() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [filterRisk, setFilterRisk] = useState('All');
    const [filterSegment, setFilterSegment] = useState('All');
    const [sortBy, setSortBy] = useState('churnScore');
    const [sortDir, setSortDir] = useState('desc');

    const filtered = enrichedCustomers
        .filter(c => {
            const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.id.includes(search);
            const matchRisk = filterRisk === 'All' || c.riskCategory === filterRisk;
            const matchSeg = filterSegment === 'All' || c.segment === filterSegment;
            return matchSearch && matchRisk && matchSeg;
        })
        .sort((a, b) => {
            const dir = sortDir === 'asc' ? 1 : -1;
            if (typeof a[sortBy] === 'string') return a[sortBy].localeCompare(b[sortBy]) * dir;
            return (a[sortBy] - b[sortBy]) * dir;
        });

    const toggleSort = (col) => {
        if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortBy(col); setSortDir('desc'); }
    };

    const SortIcon = ({ col }) => sortBy === col
        ? (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />)
        : <ChevronDown size={12} style={{ opacity: 0.3 }} />;

    const riskCounts = {
        All: enrichedCustomers.length,
        Critical: enrichedCustomers.filter(c => c.riskCategory === 'Critical').length,
        High: enrichedCustomers.filter(c => c.riskCategory === 'High').length,
        Medium: enrichedCustomers.filter(c => c.riskCategory === 'Medium').length,
        Low: enrichedCustomers.filter(c => c.riskCategory === 'Low').length,
    };

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Customer Risk Hub</h1>
                <p className="page-subtitle">AI-powered churn risk scores for all {enrichedCustomers.length} customers · Click any row to view 360° profile</p>
            </div>

            {/* Quick Risk Filter Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                {['All', 'Critical', 'High', 'Medium', 'Low'].map(r => {
                    const colors = { All: '#3b82f6', Critical: '#ef4444', High: '#f97316', Medium: '#eab308', Low: '#22c55e' };
                    return (
                        <button
                            key={r}
                            onClick={() => setFilterRisk(r)}
                            style={{
                                padding: '6px 16px', borderRadius: 20, border: `1px solid ${filterRisk === r ? colors[r] : 'var(--border)'}`,
                                background: filterRisk === r ? `${colors[r]}20` : 'transparent',
                                color: filterRisk === r ? colors[r] : 'var(--text-secondary)',
                                cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', gap: 6
                            }}
                        >
                            {r !== 'All' && <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[r], display: 'inline-block' }}></span>}
                            {r} <span style={{ opacity: 0.7 }}>({riskCounts[r]})</span>
                        </button>
                    );
                })}
            </div>

            <div className="card">
                {/* Filters */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                    <div className="search-wrap" style={{ flex: 2, minWidth: 200 }}>
                        <Search size={14} className="search-icon" />
                        <input
                            className="form-input"
                            style={{ paddingLeft: 34 }}
                            placeholder="Search by name or customer ID..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <select className="form-select" style={{ flex: 1, minWidth: 130 }} value={filterSegment} onChange={e => setFilterSegment(e.target.value)}>
                        <option value="All">All Segments</option>
                        {['HNI', 'Premium', 'Mass', 'Youth', 'Senior'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
                        <Filter size={14} /> {filtered.length} results
                    </div>
                </div>

                {/* Table */}
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('segment')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Segment <SortIcon col="segment" /></span>
                                </th>
                                <th>Account</th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('churnScore')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Churn Score <SortIcon col="churnScore" /></span>
                                </th>
                                <th>Risk Level</th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('daysSinceLogin')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Last Active <SortIcon col="daysSinceLogin" /></span>
                                </th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('transactionFrequency')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Txn Freq <SortIcon col="transactionFrequency" /></span>
                                </th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('complaints')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Complaints <SortIcon col="complaints" /></span>
                                </th>
                                <th style={{ cursor: 'pointer' }} onClick={() => toggleSort('engagementScore')}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Engagement <SortIcon col="engagementScore" /></span>
                                </th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(c => (
                                <tr key={c.id} onClick={() => navigate(`/customers/${c.id}`)}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div style={{ width: 30, height: 30, borderRadius: '50%', background: `${c.riskColor}20`, border: `1px solid ${c.riskColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: c.riskColor, flexShrink: 0 }}>
                                                {c.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>{c.name}</div>
                                                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span className={`tag ${c.segment === 'HNI' ? 'tag-purple' : c.segment === 'Premium' ? 'tag-blue' : c.segment === 'Youth' ? 'tag-cyan' : c.segment === 'Senior' ? 'tag-yellow' : 'tag-green'}`}>{c.segment}</span></td>
                                    <td style={{ fontSize: 12 }}>{c.accountType}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div>
                                                <div style={{ fontSize: 16, fontWeight: 800, color: c.riskColor }}>{c.churnScore}</div>
                                                <div className="progress-bar-wrap" style={{ marginTop: 4 }}>
                                                    <div className="progress-bar-fill" style={{ width: `${c.churnScore}%`, background: c.riskColor }} />
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span className={`risk-badge ${c.riskCategory}`}>{c.riskCategory}</span></td>
                                    <td style={{ fontSize: 12, color: c.daysSinceLogin > 60 ? 'var(--accent-red)' : c.daysSinceLogin > 30 ? 'var(--accent-yellow)' : 'var(--text-secondary)' }}>
                                        {c.daysSinceLogin}d ago
                                    </td>
                                    <td style={{ fontSize: 12, color: c.transactionFrequency <= 3 ? 'var(--accent-red)' : 'var(--text-secondary)' }}>
                                        {c.transactionFrequency}/mo
                                    </td>
                                    <td style={{ fontSize: 12, color: c.complaints >= 3 ? 'var(--accent-red)' : 'var(--text-secondary)' }}>
                                        {c.complaints > 0 ? `⚠️ ${c.complaints}` : '✓ 0'}
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div className="progress-bar-wrap" style={{ width: 50 }}>
                                                <div className="progress-bar-fill" style={{ width: `${c.engagementScore}%`, background: c.engagementScore > 50 ? 'var(--accent-green)' : c.engagementScore > 25 ? 'var(--accent-yellow)' : 'var(--accent-red)' }} />
                                            </div>
                                            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.engagementScore}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <button className="btn btn-outline btn-sm" onClick={e => { e.stopPropagation(); navigate(`/customers/${c.id}`); }} style={{ padding: '4px 10px' }}>
                                            <Eye size={12} /> View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
