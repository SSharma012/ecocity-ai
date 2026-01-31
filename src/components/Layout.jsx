import { Link } from 'react-router-dom';
import { Leaf, List, House } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <nav className="glass-panel" style={{
                position: 'fixed',
                top: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '1200px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1000,
                padding: '0.75rem 2rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--color-primary)' }}>
                    <Leaf weight="fill" /> EcoCity AI
                </div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-main)' }}>
                        <House size={18} /> Home
                    </Link>
                    <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-main)' }}>
                        <List size={18} /> Dashboard
                    </Link>
                    <Link to="/new-report" className="primary-btn" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                        Report Issue
                    </Link>
                </div>
            </nav>

            <main style={{ paddingTop: '100px', minHeight: 'calc(100vh - 100px)', paddingBottom: '4rem' }}>
                {children}
            </main>

            <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                <p>&copy; 2026 EcoCity AI. Empowering Simple Civic Action.</p>
            </footer>
        </div>
    );
};

export default Layout;
