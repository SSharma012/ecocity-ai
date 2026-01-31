import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('reports') || '[]');
        setReports(saved.sort((a, b) => b.id - a.id));
    }, []);

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0 }}>My Reports</h1>
                <Link to="/new-report" className="primary-btn" style={{ fontSize: '0.9rem' }}>
                    + New Report
                </Link>
            </div>

            <div className="grid-layout">
                {reports.length === 0 ? (
                    <div className="glass-panel" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem' }}>
                        <p style={{ color: 'var(--color-text-muted)' }}>No reports submitted yet.</p>
                        <Link to="/new-report" style={{ color: 'var(--color-primary)' }}>Start your first report</Link>
                    </div>
                ) : (
                    reports.map(report => (
                        <ReportCard key={report.id} report={report} />
                    ))
                )}
            </div>
        </div>
    );
};

const ReportCard = ({ report }) => {
    const isHighSeverity = report.severity === 'High';

    return (
        <motion.div
            className="glass-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{
                    background: isHighSeverity ? 'rgba(255, 215, 0, 0.2)' : 'rgba(32, 201, 151, 0.2)',
                    color: isHighSeverity ? 'var(--color-accent)' : 'var(--color-secondary)',
                    padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold'
                }}>
                    {report.severity} Severity
                </span>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>{report.date}</span>
            </div>

            <h3 style={{ margin: '0 0 0.5rem 0' }}>{report.category}</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: 'auto' }}>
                <CheckCircle size={16} /> Submitted
            </div>
        </motion.div>
    );
};

export default Dashboard;
