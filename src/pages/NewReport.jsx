import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeIssue, generateComplaint } from '../lib/aiAgent';
import { Bot, FileText, Send, CheckCircle, Warning, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const NewReport = () => {
    const [step, setStep] = useState(1);
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [letter, setLetter] = useState('');

    const handleAnalyze = async () => {
        if (!description) return;
        setIsProcessing(true);
        const result = await analyzeIssue(description);
        setAnalysis(result);
        setIsProcessing(false);
        setStep(2);
    };

    const handleDraft = async () => {
        setIsProcessing(true);
        const draft = await generateComplaint({ ...analysis, description, location });
        setLetter(draft);
        setIsProcessing(false);
        setStep(3);
    };

    const handleSubmit = async () => {
        setIsProcessing(true);
        await new Promise(r => setTimeout(r, 1000)); // Mock network request
        // Here we would save to local storage or backend
        const reports = JSON.parse(localStorage.getItem('reports') || '[]');
        reports.push({
            id: Date.now(),
            category: analysis.category,
            severity: analysis.severity,
            date: new Date().toLocaleDateString(),
            status: 'Submitted'
        });
        localStorage.setItem('reports', JSON.stringify(reports));

        setIsProcessing(false);
        setStep(4);
    };

    return (
        <div className="container" style={{ maxWidth: '800px', marginTop: '2rem' }}>
            <StepsIndicator currentStep={step} />

            <div className="glass-panel" style={{ minHeight: '400px', position: 'relative', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <Step1
                            key="step1"
                            desc={description}
                            setDesc={setDescription}
                            loc={location}
                            setLoc={setLocation}
                            onNext={handleAnalyze}
                            loading={isProcessing}
                        />
                    )}
                    {step === 2 && (
                        <Step2
                            key="step2"
                            analysis={analysis}
                            onNext={handleDraft}
                            onBack={() => setStep(1)}
                            loading={isProcessing}
                        />
                    )}
                    {step === 3 && (
                        <Step3
                            key="step3"
                            letter={letter}
                            setLetter={setLetter}
                            onSubmit={handleSubmit}
                            loading={isProcessing}
                        />
                    )}
                    {step === 4 && (
                        <Step4 key="step4" />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

/* --- Sub Components --- */

const StepsIndicator = ({ currentStep }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', padding: '0 2rem' }}>
        {[1, 2, 3, 4].map(s => (
            <div key={s} style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: s <= currentStep ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)',
                color: s <= currentStep ? 'var(--color-bg-dark)' : 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 'bold',
                transition: 'all 0.3s'
            }}>
                {s < currentStep ? <CheckCircle size={20} /> : s}
            </div>
        ))}
    </div>
);

const Step1 = ({ desc, setDesc, loc, setLoc, onNext, loading }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
    >
        <h2>Describe the Issue</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Tell our AI Agent what you see. We'll handle the technical details.</p>

        <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Location</label>
            <div style={{ position: 'relative' }}>
                <MapPin size={20} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
                <input
                    type="text"
                    placeholder="e.g., 123 Main St, Central Park"
                    className="glass-input" // need to add this style
                    value={loc}
                    onChange={e => setLoc(e.target.value)}
                    style={{ width: '100%', paddingLeft: '40px' }}
                />
            </div>
        </div>

        <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
            <textarea
                placeholder="e.g., There is a large pothole causing traffic jams..."
                className="glass-input"
                style={{ minHeight: '150px', width: '100%' }}
                value={desc}
                onChange={e => setDesc(e.target.value)}
            />
        </div>

        <button className="primary-btn" onClick={onNext} disabled={loading || !desc}>
            {loading ? 'Analyzing...' : <>Analyze with AI <Bot size={20} /></>}
        </button>
    </motion.div>
);

const Step2 = ({ analysis, onNext, onBack, loading }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center' }}
    >
        <h2>AI Analysis Complete</h2>

        <div className="glass-panel" style={{
            background: 'rgba(0, 255, 195, 0.1)',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-around',
            border: '1px solid var(--color-primary)'
        }}>
            <div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Detected Category</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>{analysis.category}</div>
            </div>
            <div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Severity Level</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: analysis.severity === 'High' ? 'var(--color-accent)' : 'white' }}>
                    {analysis.severity}
                </div>
            </div>
        </div>

        <p>Our agent is ready to draft a formal complaint letter for this issue.</p>

        <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
            <button onClick={onBack} style={{ background: 'transparent', border: '1px solid white', color: 'white', padding: '12px', borderRadius: '8px', cursor: 'pointer', flex: 1 }}>
                Back
            </button>
            <button className="primary-btn" onClick={onNext} disabled={loading} style={{ flex: 1, justifyContent: 'center' }}>
                {loading ? 'Drafting...' : <>Generate Letter <FileText size={20} /></>}
            </button>
        </div>
    </motion.div>
);

const Step3 = ({ letter, setLetter, onSubmit, loading }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
    >
        <h2>Review & Submit</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Review the AI-generated letter before sending.</p>

        <textarea
            value={letter}
            onChange={e => setLetter(e.target.value)}
            className="glass-input"
            style={{ minHeight: '300px', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.5' }}
        />

        <button className="primary-btn" onClick={onSubmit} disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Sending...' : <>Submit Report <Send size={20} /></>}
        </button>
    </motion.div>
);

const Step4 = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '1.5rem', textAlign: 'center', padding: '3rem' }}
    >
        <CheckCircle size={80} color="var(--color-primary)" />
        <h1>Report Submitted!</h1>
        <p>Your issue has been successfully logged and sent to the relevant authorities.</p>

        <Link to="/dashboard" className="primary-btn">
            View in Dashboard
        </Link>
    </motion.div>
);

export default NewReport;
