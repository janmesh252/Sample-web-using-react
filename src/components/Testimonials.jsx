import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
    {
        name: 'Sarah Chen',
        role: 'CTO at Stripe',
        avatar: 'SC',
        color: '#7c6cfc',
        stars: 5,
        text: "Nexus completely transformed how our engineering team operates. We ship 3× more features per sprint and rollbacks went from 2 hours to 30 seconds. It's not just a tool — it's a superpower.",
    },
    {
        name: 'Marcus Johnson',
        role: 'VP Engineering at Vercel',
        avatar: 'MJ',
        color: '#e96cff',
        stars: 5,
        text: "We evaluated 12 platforms before choosing Nexus. The AI-powered automation alone saved us 400+ developer hours last quarter. The team adoption was instant — everyone loves it.",
    },
    {
        name: 'Priya Patel',
        role: 'Head of Product at Linear',
        avatar: 'PP',
        color: '#06d6a0',
        stars: 5,
        text: "The real-time analytics dashboard changed how we make decisions. Instead of gut-feeling choices, we now have live data powering every product decision. Absolutely essential.",
    },
    {
        name: 'James Wu',
        role: 'Founder at Notion',
        avatar: 'JW',
        color: '#f7b731',
        stars: 5,
        text: "Nexus's global edge network cut our p99 latency from 400ms to 18ms. Our users noticed within hours. Customer satisfaction scores jumped by 22 points. Simply incredible product.",
    },
]

export default function Testimonials() {
    const [idx, setIdx] = useState(0)
    const prev = () => setIdx(i => (i - 1 + testimonials.length) % testimonials.length)
    const next = () => setIdx(i => (i + 1) % testimonials.length)
    const t = testimonials[idx]

    return (
        <section className="section testi" id="testimonials">
            <div className="container">
                <p className="section-eyebrow">Testimonials</p>
                <h2 className="section-title">Loved by <span className="gradient-text">50,000+ teams</span></h2>
                <p className="section-sub">Don't take our word for it. Hear from the builders who use Nexus every day.</p>

                <div className="testi__cards">
                    {testimonials.map((t2, i) => (
                        <div
                            key={i}
                            className={`testi__card card ${i === idx ? 'active' : ''}`}
                            onClick={() => setIdx(i)}
                        >
                            <div className="testi__stars">
                                {Array.from({ length: t2.stars }).map((_, s) => <Star key={s} size={14} fill="#f7b731" color="#f7b731" />)}
                            </div>
                            <p className="testi__text">"{t2.text}"</p>
                            <div className="testi__author">
                                <div className="testi__avatar" style={{ background: t2.color + '33', border: `2px solid ${t2.color}`, color: t2.color }}>
                                    {t2.avatar}
                                </div>
                                <div>
                                    <div className="testi__name">{t2.name}</div>
                                    <div className="testi__role">{t2.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="testi__nav">
                    <button className="testi__btn" onClick={prev}><ChevronLeft size={20} /></button>
                    {testimonials.map((_, i) => (
                        <button key={i} className={`testi__dot ${i === idx ? 'active' : ''}`} onClick={() => setIdx(i)} />
                    ))}
                    <button className="testi__btn" onClick={next}><ChevronRight size={20} /></button>
                </div>
            </div>
        </section>
    )
}
