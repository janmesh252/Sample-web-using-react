import { ArrowRight, Play, ChevronDown } from 'lucide-react'
import './Hero.css'

export default function Hero() {
    return (
        <section className="hero noise">
            {/* Orbs */}
            <div className="orb orb-purple" style={{ width: 700, height: 700, top: '-20%', left: '-10%' }} />
            <div className="orb orb-pink" style={{ width: 500, height: 500, top: '10%', right: '-15%' }} />
            <div className="orb orb-green" style={{ width: 300, height: 300, bottom: '0', left: '40%' }} />

            {/* Grid lines */}
            <div className="hero__grid" />

            <div className="container hero__inner">
                {/* Badge */}
                <div className="badge animate-fadeUp" style={{ animationDelay: '0s' }}>
                    <span className="badge__dot" />
                    Introducing Nexus AI 3.0 — Now in Beta
                    <ArrowRight size={13} />
                </div>

                {/* Headline */}
                <h1 className="hero__h1 animate-fadeUp" style={{ animationDelay: '.1s' }}>
                    The Platform That<br />
                    <span className="gradient-text">Powers Modern Teams</span>
                </h1>

                {/* Sub */}
                <p className="hero__sub animate-fadeUp" style={{ animationDelay: '.2s' }}>
                    Ship features 10× faster with AI-driven workflows, real-time collaboration,
                    and an analytics suite that turns data into decisions.
                </p>

                {/* CTAs */}
                <div className="hero__btns animate-fadeUp" style={{ animationDelay: '.3s' }}>
                    <a href="#pricing" className="btn btn-primary btn-lg">
                        Start Building Free <ArrowRight size={17} />
                    </a>
                    <button className="btn btn-outline btn-lg">
                        <span className="hero__play"><Play size={14} fill="currentColor" /></span>
                        Watch Demo
                    </button>
                </div>

                {/* Trust row */}
                <p className="hero__trust animate-fadeUp" style={{ animationDelay: '.4s' }}>
                    No credit card · Free forever · 2-min setup
                </p>

                {/* Dashboard mockup */}
                <div className="hero__mockup animate-fadeUp" style={{ animationDelay: '.5s' }}>
                    <div className="hero__mockup-bar">
                        <span /><span /><span />
                        <div className="hero__mockup-url">app.nexus.io/dashboard</div>
                    </div>
                    <div className="hero__mockup-body">
                        {/* Sidebar */}
                        <div className="mock-sidebar">
                            {['Dashboard', 'Analytics', 'Projects', 'Team', 'Settings'].map(i => (
                                <div key={i} className={`mock-sidebar-item ${i === 'Dashboard' ? 'active' : ''}`}>{i}</div>
                            ))}
                        </div>
                        {/* Main */}
                        <div className="mock-main">
                            <div className="mock-kpis">
                                {[
                                    { label: 'Revenue', val: '$128.4K', up: true, delta: '+12.5%' },
                                    { label: 'Users', val: '48,291', up: true, delta: '+8.3%' },
                                    { label: 'Uptime', val: '99.98%', up: true, delta: '+0.1%' },
                                    { label: 'Latency', val: '1.8 ms', up: false, delta: '-22%' },
                                ].map(k => (
                                    <div key={k.label} className="mock-kpi">
                                        <span className="mock-kpi-label">{k.label}</span>
                                        <span className="mock-kpi-val">{k.val}</span>
                                        <span className={`mock-kpi-delta ${k.up ? 'up' : 'down'}`}>{k.delta}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mock-chart">
                                {[45, 70, 55, 80, 65, 90, 75, 95, 72, 88, 60, 100].map((h, i) => (
                                    <div key={i} className="mock-bar" style={{ height: `${h}%`, animationDelay: `${i * 0.05}s` }} />
                                ))}
                            </div>
                            <div className="mock-rows">
                                {['Feature release v2.4', 'AI model fine-tuned', 'CDN edges expanded'].map(r => (
                                    <div key={r} className="mock-row">
                                        <div className="mock-row-dot" />
                                        <span>{r}</span>
                                        <span className="badge badge-green" style={{ fontSize: '.65rem', padding: '.1rem .6rem' }}>✓ Done</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <a href="#features" className="hero__scroll">
                    <ChevronDown size={20} />
                </a>
            </div>
        </section>
    )
}
