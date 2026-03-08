import React from 'react';
import { Settings, Database, Server, RefreshCw } from 'lucide-react';

export default function AdminPanel() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">System Admin Panel</h1>
                <p className="page-subtitle">Configure AI model parameters and verify system health</p>
            </div>

            <div className="grid-2">
                <div className="card">
                    <div className="card-header">
                        <div className="card-title"><Database size={16} style={{ display: 'inline', marginRight: 6 }} /> AI Model Health</div>
                    </div>
                    <div className="factor-list">
                        <div className="factor-item" style={{ borderColor: 'var(--accent-green)' }}>
                            <div><div style={{ fontWeight: 600 }}>RandomForest_v3.2</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Churn Prediction Kernel</div></div>
                            <div className="status-badge active">Online</div>
                        </div>
                        <div className="factor-item" style={{ borderColor: 'var(--accent-green)' }}>
                            <div><div style={{ fontWeight: 600 }}>XGBoost_Engagement_v1.0</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Behavioral Anomaly Scanner</div></div>
                            <div className="status-badge active">Online</div>
                        </div>
                        <div className="factor-item" style={{ borderColor: 'var(--accent-green)' }}>
                            <div><div style={{ fontWeight: 600 }}>NLP_Sentiment_Analyzer</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Complaint Text Classifier</div></div>
                            <div className="status-badge active">Online</div>
                        </div>
                        <div style={{ marginTop: 12 }}>
                            <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}><RefreshCw size={14} /> Retrain Models</button>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <div className="card-title"><Server size={16} style={{ display: 'inline', marginRight: 6 }} /> System Integrations</div>
                    </div>
                    <div className="factor-list">
                        <div className="factor-item" style={{ borderColor: 'var(--accent-blue)' }}>
                            <div><div style={{ fontWeight: 600 }}>Core Banking Data Warehouse</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Txn sync: -2 mins</div></div>
                            <div className="status-badge active">Connected</div>
                        </div>
                        <div className="factor-item" style={{ borderColor: 'var(--accent-blue)' }}>
                            <div><div style={{ fontWeight: 600 }}>CRM / Contact Center API</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Pushes RM actions automatically</div></div>
                            <div className="status-badge active">Connected</div>
                        </div>
                        <div className="factor-item" style={{ borderColor: 'var(--accent-orange)' }}>
                            <div><div style={{ fontWeight: 600 }}>SMS Gateway (Twilio)</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Rate limit approaching</div></div>
                            <div className="status-badge active" style={{ color: 'var(--accent-orange)', borderColor: 'var(--accent-orange)', background: 'transparent' }}>Warning</div>
                        </div>
                    </div>
                </div>

                <div className="card" style={{ gridColumn: '1 / -1' }}>
                    <div className="card-header">
                        <div className="card-title"><Settings size={16} style={{ display: 'inline', marginRight: 6 }} /> Engine Parameters (Global)</div>
                    </div>
                    <div className="grid-3">
                        <div className="form-group">
                            <label className="form-label">Critical Risk Threshold (Score)</label>
                            <input type="number" className="form-input" disabled value="75" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">High Risk Threshold (Score)</label>
                            <input type="number" className="form-input" disabled value="50" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Dormancy Definition (Days Active >)</label>
                            <input type="number" className="form-input" disabled value="90" />
                        </div>
                    </div>
                    <div className="alert-banner info mt-2">
                        <div>ℹ️ Modifying parameters requires Chief Risk Officer approval & model retraining. For hackathon demo, these are fixed.</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
