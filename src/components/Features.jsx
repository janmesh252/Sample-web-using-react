import { Cpu, BarChart2, Globe, Users, ShieldCheck, Layers } from 'lucide-react'
import './Features.css'

const features = [
    {
        icon: <Cpu size={24} />,
        color: '#7c6cfc',
        title: 'AI-Powered Automation',
        desc: 'Let our AI handle repetitive workflows so your team can focus on what truly matters — building great products.',
        tag: 'New',
    },
    {
        icon: <BarChart2 size={24} />,
        color: '#e96cff',
        title: 'Real-Time Analytics',
        desc: 'Deep insight dashboards with live data streams, custom metrics, and predictive trend analysis built-in.',
        tag: null,
    },
    {
        icon: <Globe size={24} />,
        color: '#06d6a0',
        title: 'Global Edge Network',
        desc: '300+ PoPs across 6 continents. Sub-millisecond latency no matter where your users are in the world.',
        tag: null,
    },
    {
        icon: <Users size={24} />,
        color: '#f7b731',
        title: 'Team Collaboration',
        desc: 'Multiplayer workspaces with role-based access, live cursors, comments, approvals, and audit logs.',
        tag: null,
    },
    {
        icon: <ShieldCheck size={24} />,
        color: '#ff4d6d',
        title: 'Enterprise Security',
        desc: 'SOC 2 Type II, ISO 27001 certified with end-to-end encryption, SSO, MFA, and custom data residency.',
        tag: null,
    },
    {
        icon: <Layers size={24} />,
        color: '#00b4d8',
        title: '200+ Integrations',
        desc: 'Connect Slack, GitHub, Jira, Figma and hundreds of other tools in one click via our integration hub.',
        tag: null,
    },
]

export default function Features() {
    return (
        <section className="section" id="features">
            <div className="container">
                <p className="section-eyebrow">Features</p>
                <h2 className="section-title">
                    Everything your team <span className="gradient-text">needs to ship</span>
                </h2>
                <p className="section-sub">
                    One unified platform — from idea to production. No duct tape, no vendor sprawl.
                </p>

                <div className="features-grid">
                    {features.map((f) => (
                        <div className="feat-card card" key={f.title}>
                            <div className="feat-card__icon" style={{ color: f.color, background: f.color + '18' }}>
                                {f.icon}
                            </div>
                            <div className="feat-card__head">
                                <h3 className="feat-card__title">{f.title}</h3>
                                {f.tag && <span className="badge" style={{ fontSize: '.68rem', padding: '.15rem .6rem' }}>{f.tag}</span>}
                            </div>
                            <p className="feat-card__desc">{f.desc}</p>
                            <div className="feat-card__bar" style={{ background: f.color }} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
