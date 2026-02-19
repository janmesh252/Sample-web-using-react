import './Stats.css'

const stats = [
    { val: '50K+', label: 'Customers worldwide', sub: 'across 120 countries' },
    { val: '99.98%', label: 'Uptime SLA', sub: 'last 12 months' },
    { val: '1.8ms', label: 'Avg. response time', sub: '300+ edge locations' },
    { val: '$2.4B', label: 'Customer revenue powered', sub: 'and growing' },
]

export default function Stats() {
    return (
        <section className="section-sm stats-section">
            <div className="container">
                <div className="stats-grid">
                    {stats.map(s => (
                        <div className="stat-item" key={s.label}>
                            <div className="stat-val">{s.val}</div>
                            <div className="stat-label">{s.label}</div>
                            <div className="stat-sub">{s.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
