import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

const roles = [
    { id: 'Analyst', label: 'Bank Analyst', icon: '📈', name: 'Priya Sharma', desc: 'Analytics & Reports' },
    { id: 'Relationship Manager', label: 'Relationship Mgr', icon: '🤝', name: 'Arjun Mehta', desc: 'Customer Outreach' },
    { id: 'Admin', label: 'Admin', icon: '⚙️', name: 'Sunita Rao', desc: 'System Management' },
];

export default function Login() {
    const [selectedRole, setSelectedRole] = useState('Analyst');
    const [email, setEmail] = useState('analyst@finpulse.ai');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleRoleSelect = (roleId) => {
        setSelectedRole(roleId);
        const roleEmails = {
            Analyst: 'analyst@finpulse.ai',
            'Relationship Manager': 'rm@finpulse.ai',
            Admin: 'admin@finpulse.ai',
        };
        setEmail(roleEmails[roleId]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            const role = roles.find(r => r.id === selectedRole);
            login({ role: selectedRole, name: role.name, email });
            navigate('/dashboard');
        }, 1000);
    };

    return (
        <div className="login-page">
            <div className="login-bg-grid"></div>

            {/* Floating decorative elements */}
            <div style={{ position: 'absolute', top: '10%', left: '5%', width: 300, height: 300, background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '15%', right: '8%', width: 250, height: 250, background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

            <div className="login-container fade-in">
                {/* Header text */}
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 20, padding: '4px 12px', fontSize: 11, color: 'var(--accent-cyan)', marginBottom: 8 }}>
                        <span style={{ width: 6, height: 6, background: 'var(--accent-green)', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px var(--accent-green)' }}></span>
                        AI Models Online · Predictive Engine Active
                    </div>
                </div>

                <div className="login-card">
                    <div className="login-logo">
                        <div className="login-brand-icon">📊</div>
                        <div className="login-title">FinPulse AI</div>
                        <div className="login-subtitle">Predictive Customer Engagement Platform</div>
                        <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-muted)' }}>Powered by RandomForest + XGBoost ML Models</div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 20 }}>
                            <label className="form-label">Select Your Role</label>
                            <div className="role-selector">
                                {roles.map(r => (
                                    <button
                                        key={r.id}
                                        type="button"
                                        className={`role-btn ${selectedRole === r.id ? 'selected' : ''}`}
                                        onClick={() => handleRoleSelect(r.id)}
                                    >
                                        <span className="role-icon">{r.icon}</span>
                                        <span className="role-label">{r.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                className="form-input"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Enter email..."
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Enter password (any for demo)..."
                            />
                        </div>

                        <button type="submit" className="login-submit" disabled={loading}>
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}></span>
                                    Authenticating...
                                </span>
                            ) : `Sign In as ${roles.find(r => r.id === selectedRole)?.label}`}
                        </button>
                    </form>

                    {/* Demo info */}
                    <div style={{ marginTop: 20, padding: '12px', background: 'rgba(99,102,241,0.08)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(99,102,241,0.2)' }}>
                        <div style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700, marginBottom: 4 }}>🎯 HACKATHON DEMO MODE</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>Click any role above and press Sign In. No real credentials needed. Simulated AI predictions and customer data will be loaded automatically.</div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: 16, fontSize: 11, color: 'var(--text-muted)' }}>
                    © 2026 FinPulse AI · Enterprise Banking Analytics Platform · v3.2.1
                </div>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}
