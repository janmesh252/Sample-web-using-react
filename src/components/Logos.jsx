import './Logos.css'

const companies = [
    'Stripe', 'Vercel', 'Linear', 'Notion', 'Figma', 'Shopify', 'Atlassian', 'Twilio'
]

export default function Logos() {
    return (
        <section className="logos section-sm">
            <div className="container">
                <p className="logos__label">Trusted by teams at the world's best companies</p>
            </div>
            <div className="logos__track-wrap">
                <div className="logos__track">
                    {[...companies, ...companies].map((c, i) => (
                        <div key={i} className="logos__item">{c}</div>
                    ))}
                </div>
            </div>
        </section>
    )
}
