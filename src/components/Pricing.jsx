import { useState } from 'react'
import { Check, Zap } from 'lucide-react'
import './Pricing.css'

const plans = [
    {
        name: 'Starter',
        price: { mo: 0, yr: 0 },
        desc: 'Perfect for indie makers and side projects.',
        features: ['5 projects', '10 GB storage', 'Community support', 'Basic analytics', '1 team member'],
        cta: 'Start Free',
        highlight: false,
    },
    {
        name: 'Pro',
        price: { mo: 49, yr: 39 },
        desc: 'For growing teams that need more power.',
        features: ['Unlimited projects', '100 GB storage', 'Priority support', 'Advanced analytics', 'Up to 10 members', 'AI assistant', 'Custom domains'],
        cta: 'Start 14-day Trial',
        highlight: true,
        badge: 'Most Popular',
    },
    {
        name: 'Enterprise',
        price: { mo: 149, yr: 119 },
        desc: 'For large-scale teams needing full control.',
        features: ['Unlimited everything', '1 TB storage', 'Dedicated support', 'Custom integrations', 'Unlimited members', 'Advanced security', 'SSO & SAML', 'SLA 99.99%'],
        cta: 'Talk to Sales',
        highlight: false,
    },
]

export default function Pricing() {
    const [annual, setAnnual] = useState(true)

    return (
        <section className="section pricing" id="pricing">
            <div className="orb orb-purple" style={{ width: 500, height: 500, left: '-15%', top: '30%' }} />
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <p className="section-eyebrow">Pricing</p>
                <h2 className="section-title">
                    Simple, <span className="gradient-text">transparent pricing</span>
                </h2>
                <p className="section-sub">Start free. Scale as you grow. Cancel anytime.</p>

                {/* Toggle */}
                <div className="pricing-toggle">
                    <span className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</span>
                    <button className={`toggle-switch ${annual ? 'on' : ''}`} onClick={() => setAnnual(!annual)}>
                        <span />
                    </button>
                    <span className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>
                        Annual
                        <span className="badge-warn badge" style={{ marginLeft: '.5rem', fontSize: '.7rem', padding: '.1rem .5rem' }}>Save 20%</span>
                    </span>
                </div>

                <div className="pricing-grid">
                    {plans.map(p => (
                        <div key={p.name} className={`pricing-card card ${p.highlight ? 'pricing-card--highlight' : ''}`}>
                            {p.highlight && (
                                <div className="pricing-card__ribbon">
                                    <Zap size={12} /> {p.badge}
                                </div>
                            )}
                            <div className="pricing-card__name">{p.name}</div>
                            <div className="pricing-card__price">
                                <span className="pricing-card__currency">$</span>
                                <span className="pricing-card__amount">{annual ? p.price.yr : p.price.mo}</span>
                                <span className="pricing-card__period">/ mo</span>
                            </div>
                            <p className="pricing-card__desc">{p.desc}</p>
                            <a href="#" className={`btn ${p.highlight ? 'btn-primary' : 'btn-outline'} w-full text-center`}>
                                {p.cta}
                            </a>
                            <ul className="pricing-card__features">
                                {p.features.map(f => (
                                    <li key={f}>
                                        <Check size={15} color="var(--accent)" /> {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
