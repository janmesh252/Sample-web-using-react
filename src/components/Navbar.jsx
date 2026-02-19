import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import './Navbar.css'

const links = [
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#how' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header className={`navbar glass ${scrolled ? 'navbar--scrolled' : ''}`}>
            <div className="container flex-between">
                {/* Logo */}
                <a className="navbar__logo" href="#">
                    <div className="navbar__logo-icon">
                        <Zap size={16} />
                    </div>
                    Nexus
                </a>

                {/* Desktop links */}
                <nav className="navbar__links hide-mobile">
                    {links.map(l => (
                        <a key={l.label} href={l.href} className="navbar__link">{l.label}</a>
                    ))}
                </nav>

                {/* Actions */}
                <div className="navbar__actions hide-mobile">
                    <a href="#" className="btn btn-ghost">Sign In</a>
                    <a href="#pricing" className="btn btn-primary">Get Started</a>
                </div>

                {/* Mobile Toggle */}
                <button className="navbar__toggle" onClick={() => setOpen(!open)}>
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="navbar__mobile glass">
                    {links.map(l => (
                        <a key={l.label} href={l.href} className="navbar__mobile-link" onClick={() => setOpen(false)}>
                            {l.label}
                        </a>
                    ))}
                    <a href="#pricing" className="btn btn-primary w-full text-center" onClick={() => setOpen(false)}>
                        Get Started
                    </a>
                </div>
            )}
        </header>
    )
}
