import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'wouter'
import {
    MessageCircle, Mail, Twitter, Globe, Instagram, Phone, Send,
    User, CheckCircle, ArrowRight,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import toast from 'react-hot-toast'

const socialLinks = [
    { icon: Twitter, href: 'https://x.com/LibertasAlpha', label: 'X (Twitter)' },
    { icon: MessageCircle, href: 'https://discord.gg/r4uT4jZsd', label: 'Discord' },
    { icon: Globe, href: 'https://www.linkedin.com/company/libertas-alpha', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/libertasalpha', label: 'Instagram' },
    { icon: Phone, href: 'https://wa.me/2347065779669', label: 'WhatsApp' },
]

const contactCards = [
    { icon: Mail, title: 'Email Us', value: 'libertasalpha@gmail.com', href: 'mailto:libertasalpha@gmail.com', sub: 'Official channel for all inquiries' },
    { icon: Twitter, title: 'X (Twitter)', value: '@LibertasAlpha', href: 'https://x.com/LibertasAlpha', sub: 'Real-time updates and community news' },
    { icon: Phone, title: 'WhatsApp Support', value: '+234 706 577 9669', href: 'https://wa.me/2347065779669', sub: 'Direct interaction via WhatsApp' },
]

export default function Contact() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        await new Promise(r => setTimeout(r, 1500))
        setLoading(false)
        setSuccess(true)
        toast.success('Message sent successfully! Our team will get back to you soon.')
    }

    return (
        <div className="page-container">
            <Navbar />

            <div className="bg-blobs">
                <div className="blob blob-purple" />
                <div className="blob blob-blue" />
            </div>

            <div className="container" style={{ padding: '5rem 1rem', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
                    {/* Hero */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div className="badge badge-purple" style={{ marginBottom: '1.5rem' }}>
                            <Phone size={14} /> GET IN TOUCH
                        </div>
                        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, marginBottom: '1.5rem' }}>
                            Connect with <span className="gradient-text">Libertas Alpha</span>
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '36rem', margin: '0 auto 2rem', lineHeight: 1.6 }}>
                            Have questions about our mission, interested in becoming a Human Node, or looking to partner? We're here to help.
                        </p>

                        {/* Social links */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                            {socialLinks.map((s, i) => (
                                <motion.a
                                    key={i}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="glass-card"
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '1rem' }}
                                >
                                    <s.icon size={20} />
                                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{s.label}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Two columns */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'start' }} className="contact-grid">
                        {/* Left - Contact cards */}
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {contactCards.map((c, i) => (
                                    <a key={i} href={c.href} target="_blank" rel="noopener noreferrer" className="glass-card" style={{ padding: '1.5rem', display: 'block' }}>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <div className="icon-box icon-box-glass">
                                                <c.icon size={20} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>{c.title}</h3>
                                                <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{c.value}</p>
                                                <p style={{ color: 'var(--text-faint)', fontSize: '0.875rem' }}>{c.sub}</p>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Nigerian Epicenter card */}
                            <div className="gradient-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>The Nigerian Epicenter</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                                    Strategically focused on Nigeria, the global hub for Real-World Asset innovation. Our team is local, accessible, and dedicated to impact.
                                </p>
                                <Link href="/whitepaper">
                                    <button className="btn btn-ghost" style={{ color: 'var(--purple-400)', padding: 0, fontSize: '0.875rem' }}>
                                        Read the Imperative <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
                                    </button>
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right - Contact form */}
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} style={{ position: 'relative' }}>
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(135deg, rgba(147,51,234,0.05), rgba(37,99,235,0.05))',
                                borderRadius: '1.5rem', filter: 'blur(40px)', zIndex: -1,
                            }} />
                            <div className="glass-card-no-hover" style={{ padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
                                {success ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ padding: '3rem 0', textAlign: 'center' }}>
                                        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                            <CheckCircle size={40} style={{ color: 'var(--green-500)' }} />
                                        </div>
                                        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>Message Received!</h2>
                                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '20rem', margin: '0 auto 2rem' }}>
                                            Thank you for reaching out. A department head will review your inquiry and respond within 24-48 hours.
                                        </p>
                                        <button className="btn btn-outline" onClick={() => setSuccess(false)}>Send another message</button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-row">
                                            <div>
                                                <label className="form-label" htmlFor="name">Your Name</label>
                                                <div style={{ position: 'relative' }}>
                                                    <User size={16} style={{ position: 'absolute', left: '1rem', top: '0.875rem', color: 'var(--text-faint)' }} />
                                                    <input id="name" className="form-input form-input-icon" placeholder="John Doe" required style={{ height: '3rem' }} />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="form-label" htmlFor="email">Email Address</label>
                                                <div style={{ position: 'relative' }}>
                                                    <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '0.875rem', color: 'var(--text-faint)' }} />
                                                    <input id="email" type="email" className="form-input form-input-icon" placeholder="john@example.com" required style={{ height: '3rem' }} />
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label" htmlFor="type">Inquiry Type</label>
                                            <select id="type" className="form-input form-select" required style={{ height: '3rem' }}>
                                                <option value="">Select a category</option>
                                                <option value="node">Human Node Inquiry</option>
                                                <option value="partner">Strategic Partnership</option>
                                                <option value="liquidity">Liquidity Provider</option>
                                                <option value="general">General Question</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="form-label" htmlFor="message">Your Message</label>
                                            <textarea id="message" className="form-input form-textarea" placeholder="How can we help you realize freedom?" required />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="btn btn-primary btn-lg"
                                            style={{
                                                width: '100%',
                                                height: '3.5rem',
                                                borderRadius: '1rem',
                                                fontSize: '1.125rem',
                                                boxShadow: '0 4px 25px rgba(147,51,234,0.3)',
                                                background: 'linear-gradient(to right, var(--purple-600), var(--pink-500), var(--blue-600))',
                                            }}
                                        >
                                            {loading ? (
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <span className="spinner" /> Sending Message...
                                                </span>
                                            ) : (
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <Send size={20} /> Send Inquiry
                                                </span>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="footer" style={{ marginTop: '5rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-ghost)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                        Architecting Freedom
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.1)', fontSize: '0.625rem' }}>
                        © 2026 Libertas Alpha Technologies. All rights reserved.
                    </p>
                </div>
            </footer>

            <style>{`
        .contact-grid { grid-template-columns: 1fr; }
        .form-row { grid-template-columns: 1fr !important; }
        @media (min-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr 1fr; }
          .form-row { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
        </div>
    )
}
