import React, { useState } from 'react';
import jsPDF from 'jspdf';
import { enrichedCustomers, getStats } from '../utils/churnEngine';
import { Download, FileText, FileSpreadsheet, CheckCircle2 } from 'lucide-react';

export default function Reports() {
    const [downloading, setDownloading] = useState('');

    const handleExportPDF = (type) => {
        setDownloading(type);

        setTimeout(() => {
            const doc = new jsPDF();
            const stats = getStats();

            doc.setFontSize(22);
            doc.setTextColor(59, 130, 246);
            doc.text('FinPulse AI', 20, 20);

            doc.setFontSize(16);
            doc.setTextColor(40, 40, 40);
            doc.text(`${type} Report`, 20, 30);

            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 38);

            doc.setDrawColor(200, 200, 200);
            doc.line(20, 42, 190, 42);

            if (type === 'Critical Risk') {
                const critical = enrichedCustomers.filter(c => c.riskCategory === 'Critical');
                doc.setFontSize(12);
                doc.setTextColor(239, 68, 68);
                doc.text(`Total Critical Risk Customers: ${critical.length}`, 20, 52);

                doc.setTextColor(0, 0, 0);
                let y = 65;
                critical.slice(0, 15).forEach((c, i) => {
                    doc.text(`${i + 1}. ${c.name} (ID: ${c.id}) - Score: ${c.churnScore} - Segment: ${c.segment}`, 20, y);
                    y += 8;
                });
            } else if (type === 'Executive Summary') {
                doc.setFontSize(12);
                doc.setTextColor(0, 0, 0);
                doc.text(`Total Customers Base: ${stats.total}`, 20, 55);
                doc.text(`At Risk Population: ${stats.atRisk} (${Math.round(stats.atRisk / stats.total * 100)}%)`, 20, 65);
                doc.text(`Average Retention: ${stats.avgRetention}%`, 20, 75);
                doc.text(`Predicted Revenue Impact @ Risk: ₹${((stats.highRisk + stats.critical) * 25000 / 100000).toFixed(2)} Cr`, 20, 85);
            }

            doc.save(`FinPulse_${type.replace(' ', '_')}.pdf`);
            setDownloading('');
        }, 1500);
    };

    const reports = [
        { title: 'Executive Summary', desc: 'High-level predictive retention metrics for leadership', format: 'PDF' },
        { title: 'Critical Risk', desc: 'List of customers requiring immediate RM intervention', format: 'PDF' },
        { title: 'Campaign Performance', desc: 'ROI and conversion metrics for active outreach', format: 'CSV' },
        { title: 'AI Anomaly Log', desc: 'Raw behavioral anomalies detected in last 30 days', format: 'CSV' },
    ];

    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Reports & Export</h1>
                <p className="page-subtitle">Generate presentation-ready reports and raw data extracts</p>
            </div>

            <div className="grid-2">
                {reports.map((r, i) => (
                    <div key={i} className="card">
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', gap: 14 }}>
                                <div style={{ width: 44, height: 44, borderRadius: 10, background: r.format === 'PDF' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)', color: r.format === 'PDF' ? '#ef4444' : '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {r.format === 'PDF' ? <FileText size={24} /> : <FileSpreadsheet size={24} />}
                                </div>
                                <div>
                                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{r.title}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.desc}</div>
                                </div>
                            </div>
                        </div>

                        <div className="divider"></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="tag tag-blue">{r.format} Format</span>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => r.format === 'PDF' ? handleExportPDF(r.title) : setDownloading(r.title)}
                                disabled={downloading === r.title}
                            >
                                {downloading === r.title ? (
                                    <><span style={{ width: 12, height: 12, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}></span> Generating...</>
                                ) : (
                                    <><Download size={14} /> Download</>
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}
