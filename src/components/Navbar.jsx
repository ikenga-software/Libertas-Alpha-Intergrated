import { useState, useEffect } from 'react'
import { Link, useLocation } from 'wouter'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/whitepaper', label: 'Whitepaper' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About Us' },
]

export default function Navbar({ children, showAuthButtons = true, showDefaultNav = true }) {
    const [location] = useLocation()
    const [visible, setVisible] = useState(true)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY
            if (currentScrollY < 50) {
                setVisible(true)
            } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setVisible(false)
            } else if (currentScrollY < lastScrollY) {
                setVisible(true)
            }
            setLastScrollY(currentScrollY)
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : 'unset'
        return () => { document.body.style.overflow = 'unset' }
    }, [mobileOpen])

    return (
        <motion.header
            initial={{ y: 0 }}
            animate={{ y: visible ? 0 : -100 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 50,
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(12px)',
                background: 'rgba(10, 6, 40, 0.8)',
            }}
        >
            <nav className="container" style={{
                height: '5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'relative',
            }}>
                {/* Logo */}
                <div style={{ flexShrink: 0, zIndex: 10 }}>
                    <Link href="/" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                    }}>
                        <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: '0.75rem',
                            background: 'linear-gradient(135deg, var(--purple-600), var(--blue-600))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '1.25rem',
                            color: 'white',
                        }}>
                            Lα
                        </div>
                        <span style={{
                            fontWeight: 700,
                            fontSize: '1.125rem',
                            letterSpacing: '-0.02em',
                        }}>Libertas Alpha</span>
                    </Link>
                </div>

                {/* Desktop Nav */}
                {showDefaultNav && (
                    <div style={{
                        display: 'none',
                        alignItems: 'center',
                        gap: '2rem',
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }} className="desktop-nav">
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    color: location === link.href ? 'white' : 'rgba(255,255,255,0.7)',
                                    fontWeight: 500,
                                    transition: 'color 0.2s',
                                    fontSize: '0.9375rem',
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}

                {/* Right side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 10 }}>
                    {children}
                    {showAuthButtons && (
                        <div className="desktop-only">
                            <button className="btn btn-primary" disabled>
                                Get Started
                            </button>
                        </div>
                    )}
                    {/* Mobile menu button */}
                    <div className="mobile-only">
                        <button
                            className="btn-ghost"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            style={{ color: 'white', padding: '0.5rem' }}
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && showDefaultNav && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            width: '100%',
                            background: 'rgba(10, 6, 40, 0.95)',
                            backdropFilter: 'blur(20px)',
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                        }}
                        className="mobile-only-block"
                    >
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                style={{
                                    display: 'block',
                                    padding: '0.75rem 0',
                                    textAlign: 'center',
                                    color: location === link.href ? 'white' : 'rgba(255,255,255,0.7)',
                                    fontWeight: 500,
                                    transition: 'color 0.2s',
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {showAuthButtons && (
                            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                <button className="btn btn-primary" style={{ width: '100%' }} disabled>
                                    Get Started
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        .desktop-nav { display: none !important; }
        .desktop-only { display: none !important; }
        .mobile-only { display: block; }
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .desktop-only { display: block !important; }
          .mobile-only { display: none; }
          .mobile-only-block { display: none !important; }
        }
      `}</style>
        </motion.header>
    )
}
