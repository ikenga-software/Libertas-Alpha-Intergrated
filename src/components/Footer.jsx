import { Link } from 'wouter'

export default function Footer({ minimal = false }) {
    if (minimal) {
        return (
            <footer className="footer">
                <div className="container" style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-ghost)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                        Architecting Freedom
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.1)', fontSize: '0.625rem' }}>
                        © 2026 Libertas Alpha Technologies. All rights reserved.
                    </p>
                </div>
            </footer>
        )
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            width: 32,
                            height: 32,
                            borderRadius: '0.5rem',
                            background: 'linear-gradient(135deg, var(--purple-600), var(--blue-600))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '0.875rem',
                            color: 'white',
                        }}>
                            Lα
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                            © 2026 Libertas Alpha Technologies
                        </span>
                    </div>
                    <div className="footer-links">
                        <Link href="/whitepaper">Whitepaper</Link>
                        <Link href="/projects">Projects</Link>
                        <Link href="/about">About</Link>
                        <Link href="/support">Support</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
