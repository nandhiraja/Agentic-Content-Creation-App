import React from 'react';
import { Sparkles, PenTool, Image as ImageIcon, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import './landingpage.css';
const Logo = '/Logo.png';
const LandingPage = ({ onGetStarted }) => {
    return (
        <div className="landing-page">
            <div className="landing-content">
                <header className="hero-section">
                    <div className="icon-wrapper" style={{ marginBottom: '2rem' }}>
                        <img src={Logo} alt="LOGO" width={240} height={150} />
                    </div>
                    <h1 className="landing-title">
                        Agentic Content Creation
                    </h1>
                    <p className="landing-description">
                        Unleash the power of AI to generate professional content and stunning visuals in seconds.
                        No emojis, just pure productivity.
                    </p>
                </header>

                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon">
                            <PenTool size={32} />
                        </div>
                        <span className="feature-text">Smart Writing</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">
                            <ImageIcon size={32} />
                        </div>
                        <span className="feature-text">Visual Generation</span>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">
                            <Zap size={32} />
                        </div>
                        <span className="feature-text">Instant Results</span>
                    </div>
                </div>

                <button className="cta-button" onClick={onGetStarted}>
                    Get Started <ArrowRight size={20} />
                </button>

                <footer style={{ marginTop: '4rem', color: '#94a3b8', fontSize: '0.875rem' }}>
                    <p>© 2026 Agentic AI Projects. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
};

export default LandingPage;
