import React, { useState } from 'react';
import { useNavigate, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../App';
import {
    LayoutDashboard, Users, Bell, BarChart2, Megaphone,
    Brain, PlayCircle, AlertTriangle, Settings, FileText,
    TrendingUp, LogOut, ChevronDown
} from 'lucide-react';

const navItems = {
    Analyst: [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/customers', icon: Users, label: 'Customer Risk Hub' },
        { to: '/recommendations', icon: TrendingUp, label: 'AI Recommendations' },
        { to: '/insights', icon: Brain, label: 'AI Insights' },
        { to: '/fraud', icon: AlertTriangle, label: 'Fraud Signals' },
        { to: '/simulator', icon: PlayCircle, label: 'Strategy Simulator' },
        { to: '/reports', icon: FileText, label: 'Reports & Export' },
    ],
    'Relationship Manager': [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/customers', icon: Users, label: 'My Customers' },
        { to: '/recommendations', icon: TrendingUp, label: 'Outreach Actions' },
        { to: '/campaigns', icon: Megaphone, label: 'Campaigns' },
        { to: '/insights', icon: Brain, label: 'Customer Insights' },
        { to: '/reports', icon: FileText, label: 'Reports' },
    ],
    Admin: [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/customers', icon: Users, label: 'All Customers' },
        { to: '/campaigns', icon: Megaphone, label: 'Campaign Manager' },
        { to: '/insights', icon: Brain, label: 'AI Insights' },
        { to: '/simulator', icon: PlayCircle, label: 'Simulator' },
        { to: '/fraud', icon: AlertTriangle, label: 'Fraud Signals' },
        { to: '/reports', icon: FileText, label: 'Reports' },
        { to: '/admin', icon: Settings, label: 'Admin Panel' },
    ],
};

const roleAvatarColors = {
    Analyst: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    'Relationship Manager': 'linear-gradient(135deg, #22c55e, #16a34a)',
    Admin: 'linear-gradient(135deg, #f97316, #ef4444)',
};

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [demoMode, setDemoMode] = useState(false);
    const [demoToast, setDemoToast] = useState(null);
    const items = navItems[user.role] || navItems.Analyst;

    const handleDemo = () => {
        setDemoMode(!demoMode);
        setDemoToast({ title: '🚀 Demo Mode Activated', text: 'Simulating live customer behavior updates & churn triggers...' });
        setTimeout(() => setDemoToast(null), 4000);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="app-layout">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="brand-logo">
                        <div className="brand-icon">📊</div>
                        <span className="brand-name">FinPulse AI</span>
                    </div>
                    <div className="brand-subtitle">Predictive Engagement Platform</div>
                </div>

                <div className="sidebar-user" style={{ margin: '0 12px 16px' }}>
                    <div className="user-role-badge">{user.role}</div>
                    <div className="user-name">{user.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>Mumbai Branch</div>
                </div>

                <div className="sidebar-section-label">Navigation</div>
                {items.map(item => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={16} className="nav-icon" />
                        {item.label}
                    </NavLink>
                ))}

                <div style={{ marginTop: 'auto' }}>
                    <div
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                    </div>
                </div>
            </aside>

            {/* Main */}
            <div className="main-content">
                <header className="topbar">
                    <div className="topbar-left">
                        <span className="topbar-title">FinPulse AI</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>/ {user.role} Portal</span>
                    </div>
                    <div className="topbar-right">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--accent-green)' }}>
                            <span style={{ width: '6px', height: '6px', background: 'var(--accent-green)', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px var(--accent-green)' }}></span>
                            ML Model Active
                        </div>
                        <button className="demo-btn" onClick={handleDemo}>
                            ✨ {demoMode ? 'Stop Demo' : 'Run Demo'}
                        </button>
                        <div className="topbar-avatar" style={{ background: roleAvatarColors[user.role] }}>
                            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                    </div>
                </header>

                <main style={{ padding: '24px', flex: 1 }}>
                    <Outlet context={{ demoMode }} />
                </main>
            </div>

            {/* Demo Toast */}
            {demoToast && (
                <div className="demo-toast">
                    <div className="demo-toast-title">{demoToast.title}</div>
                    <div className="demo-toast-text">{demoToast.text}</div>
                </div>
            )}
        </div>
    );
}
