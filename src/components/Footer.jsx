import { Zap, Twitter, Github, Linkedin, Youtube } from 'lucide-react'
import './Footer.css'

const cols = [
    { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Security'] },
    { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] },
    { title: 'Resources', links: ['Docs', 'API Reference', 'Community', 'Status', 'OSS'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'DPA', 'Cookies', 'Licenses'] },
]

const socials = [
    { icon: <Twitter size={17} />, href: '#' },
    { icon: <Github size={17} />, href: '#' },
    { icon: <Linkedin size={17} />, href: '#' },
    { icon: <Youtube size={17} />, href: '#' },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">
                    {/* Brand */}
                    <div className="footer__brand">
                        <a className="navbar__logo footer__logo" href="#">
                            <div className="navbar__logo-icon">
                                <Zap size={16} />
                            </div>
                            Nexus
                        </a>
                        <p className="footer__tagline">
                            The platform modern teams choose to build, ship, and scale exceptional products.
                        </p>
                        <div className="footer__socials">
                            {socials.map((s, i) => (
                                <a key={i} href={s.href} className="footer__social">{s.icon}</a>
                            ))}
                        </div>
                    </div>

                    {/* Link cols */}
                    {cols.map(c => (
                        <div key={c.title} className="footer__col">
                            <h4 className="footer__col-title">{c.title}</h4>
                            <ul>
                                {c.links.map(l => (
                                    <li key={l}><a href="#" className="footer__link">{l}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <hr className="divider" />

                <div className="footer__bottom">
                    <p className="footer__copy">© 2026 Nexus Inc. All rights reserved.</p>
                    <p className="footer__copy">Built with ❤️ using React & Vite</p>
                </div>
            </div>
        </footer>
    )
}
