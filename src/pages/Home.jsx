import { Link } from 'react-router-dom';
import { ArrowRight, Bot, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="container">
            {/* Hero Section */}
            <section style={{
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: '2rem'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{
                        fontSize: '4rem',
                        background: 'linear-gradient(to right, var(--color-primary), var(--color-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: 0,
                        lineHeight: 1.1
                    }}>
                        Better Cities,<br />Powered by You.
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '1.5rem auto' }}>
                        Report civic issues in seconds. Let our AI analyze, categorize, and draft the perfect complaint so you don't have to.
                    </p>

                    <Link to="/new-report" className="primary-btn" style={{ fontSize: '1.1rem', padding: '16px 32px' }}>
                        Start Reporting <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="grid-layout" style={{ marginBottom: '8rem' }}>
                <FeatureCard
                    icon={<Bot size={32} color="var(--color-primary)" />}
                    title="AI Analysis"
                    description="Instant categorization of pot holes, waste, and electrical issues."
                />
                <FeatureCard
                    icon={<Zap size={32} color="var(--color-accent)" />}
                    title="Auto-Drafting"
                    description="We generate the formal complaint letter for you. Just review and submit."
                />
                <FeatureCard
                    icon={<ShieldCheck size={32} color="var(--color-secondary)" />}
                    title="Track Impact"
                    description="Get real-time updates and see how you improve your community."
                />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        className="glass-panel"
        whileHover={{ y: -5 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
    >
        <div>{icon}</div>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{title}</h3>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', lineHeight: '1.5' }}>{description}</p>
    </motion.div>
);

export default Home;
