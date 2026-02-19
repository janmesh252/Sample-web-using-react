import { CheckCircle2 } from 'lucide-react'
import './HowItWorks.css'

const steps = [
    {
        num: '01',
        title: 'Connect Your Stack',
        desc: 'Integrate with your existing tools in minutes using our pre-built connectors for GitHub, Jira, Slack, and 200+ more.',
        points: ['One-click OAuth', 'Bi-directional sync', 'Webhook support'],
    },
    {
        num: '02',
        title: 'Configure Your Workflow',
        desc: 'Use our visual workflow builder to automate anything — from code reviews to release pipelines and customer alerts.',
        points: ['Drag-and-drop builder', 'Custom triggers', 'Conditional logic'],
    },
    {
        num: '03',
        title: 'Ship & Scale',
        desc: 'Deploy with confidence. Real-time monitoring, auto-scaling, and AI-powered rollback keep your product running smoothly.',
        points: ['One-command deploy', 'Auto-healing infra', 'SLA guarantees'],
    },
]

export default function HowItWorks() {
    return (
        <section className="section hiw" id="how">
            <div className="orb orb-purple" style={{ width: 400, height: 400, right: '-10%', top: '50%', transform: 'translateY(-50%)' }} />
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <p className="section-eyebrow">How It Works</p>
                <h2 className="section-title">
                    From zero to <span className="gradient-text">production in minutes</span>
                </h2>
                <p className="section-sub">Three steps. No DevOps degree required.</p>

                <div className="hiw-grid">
                    {steps.map((s, i) => (
                        <div className="hiw-step" key={s.num}>
                            <div className="hiw-step__num">{s.num}</div>
                            <h3 className="hiw-step__title">{s.title}</h3>
                            <p className="hiw-step__desc">{s.desc}</p>
                            <ul className="hiw-step__pts">
                                {s.points.map(p => (
                                    <li key={p}>
                                        <CheckCircle2 size={15} color="var(--accent)" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            {i < steps.length - 1 && <div className="hiw-connector" />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
