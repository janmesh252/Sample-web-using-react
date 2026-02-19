import { ArrowRight, Sparkles } from 'lucide-react'
import './CTA.css'

export default function CTA() {
    return (
        <section className="section cta-section">
            <div className="container">
                <div className="cta-card noise">
                    <div className="orb orb-purple" style={{ width: 500, height: 500, top: '-50%', left: '-10%' }} />
                    <div className="orb orb-pink" style={{ width: 400, height: 400, bottom: '-50%', right: '-10%' }} />
                    <div className="cta-card__inner">
                        <span className="badge" style={{ marginBottom: '1.5rem' }}>
                            <Sparkles size={13} /> Limited time — get 3 months free on annual plans
                        </span>
                        <h2 className="cta-card__h2">
                            Ready to build the future?<br />
                            <span className="gradient-text">Start for free today.</span>
                        </h2>
                        <p className="cta-card__sub">
                            Join 50,000+ forward-thinking teams. No credit card required. Cancel anytime.
                        </p>
                        <div className="cta-card__btns">
                            <a href="#pricing" className="btn btn-accent btn-lg">
                                Get Started Free <ArrowRight size={17} />
                            </a>
                            <a href="#" className="btn btn-outline btn-lg" style={{ color: 'rgba(255,255,255,0.85)' }}>
                                Schedule a Demo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
