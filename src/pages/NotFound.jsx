import { Link } from 'wouter'
import { Home } from 'lucide-react'
import Navbar from '../components/Navbar'

export default function NotFound() {
    return (
        <div className="page-container">
            <div className="bg-blobs">
                <div className="blob blob-purple" />
                <div className="blob blob-blue" />
            </div>

            <Navbar />

            <main style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 'calc(100vh - 12rem)',
                textAlign: 'center',
                padding: '2rem',
                position: 'relative',
                zIndex: 10,
            }}>
                <div>
                    <h1 style={{
                        fontSize: '8rem',
                        fontWeight: 900,
                        lineHeight: 1,
                        marginBottom: '1rem',
                    }}>
                        <span className="gradient-text">404</span>
                    </h1>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                        Page Not Found
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '24rem', margin: '0 auto 2rem' }}>
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    <Link href="/">
                        <button className="btn btn-primary btn-lg">
                            <Home size={18} /> Back to Home
                        </button>
                    </Link>
                </div>
            </main>
        </div>
    )
}
