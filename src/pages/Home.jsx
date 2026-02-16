import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { ArrowRight, Rocket, Globe, Shield, Leaf, ExternalLink } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ventures = [
    {
        id: 'micro-ventures',
        title: 'Micro Ventures Initiative',
        status: 'LIVE',
        statusColor: 'green',
        description: 'Empowering grassroots entrepreneurs through blockchain tokenization and community-driven ventures.',
        mediumLink: 'https://medium.com/@libertasalpha_10290/introducing-micro-venture-initiative-mvi-tokenizing-sustainable-social-impact-72f9b67069bd',
    },
    {
        id: 'libertas-estate',
        title: 'Libertas Estate',
        status: 'COMING SOON',
        statusColor: 'amber',
        description: 'Real estate tokenization platform enabling asset development and sustainable growth through blockchain technology.',
        mediumLink: '#',
    },
    {
        id: 'tradex',
        title: 'Tradex',
        status: 'COMING SOON',
        statusColor: 'amber',
        description: 'A decentralized trading platform designed to empower Africa\'s next generation of digital entrepreneurs.',
        mediumLink: '#',
    },
]

const features = [
    { icon: Shield, title: 'Social Impact', description: 'Measurable outcomes aligned with UN SDGs' },
    { icon: Globe, title: 'Transparency', description: 'Multi-sig governance and open operations' },
    { icon: Rocket, title: 'Decentralization', description: 'Community-driven decision making' },
    { icon: Leaf, title: 'Sustainability', description: 'Long-term value creation' },
]

export default function Home() {
    return (
        <div className="page-container">
            <div className="bg-blobs">
                <div className="blob blob-purple" />
                <div className="blob blob-blue" />
            </div>

            <Navbar />

            <main className="container" style={{ position: 'relative', zIndex: 10 }}>
                {/* Hero */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        textAlign: 'center',
                        paddingTop: '6rem',
                        paddingBottom: '6rem',
                        maxWidth: '56rem',
                        margin: '0 auto',
                    }}
                >
                    <div className="badge badge-purple" style={{ marginBottom: '1.5rem' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green-500)', display: 'inline-block' }} />
                        Architecting Freedom Through Innovation
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                    }}>
                        <span style={{ fontStyle: 'italic' }}>Libertas Alpha: </span>
                        <span className="gradient-text">Decentralized Innovation</span>
                    </h1>

                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1.125rem',
                        lineHeight: 1.7,
                        maxWidth: '42rem',
                        margin: '0 auto 2.5rem',
                    }}>
                        A non-profit decentralized ecosystem strategically focused on Nigeria, leveraging blockchain technology,
                        RWA tokenization, and community-driven development to create measurable social impact aligned with the UN SDGs.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/whitepaper">
                            <button className="btn btn-primary btn-lg">
                                Read Whitepaper
                                <ArrowRight size={18} />
                            </button>
                        </Link>
                        <Link href="/about">
                            <button className="btn btn-outline btn-lg">
                                Learn More
                            </button>
                        </Link>
                    </div>
                </motion.section>

                {/* Ventures */}
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '8rem' }}
                >
                    <h2 className="section-title">
                        <span className="gradient-text-purple">Our Ventures</span>
                    </h2>

                    <div className="grid-3">
                        {ventures.map((v, i) => (
                            <motion.div
                                key={v.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass-card"
                                style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}
                            >
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, rgba(147,51,234,0) 0%, rgba(37,99,235,0) 100%)',
                                    transition: 'all 0.3s',
                                    borderRadius: '1rem',
                                }} />
                                <div style={{ position: 'relative' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{v.title}</h3>
                                        <span className={`badge badge-${v.statusColor}`} style={{ fontSize: '0.625rem', letterSpacing: '0.05em' }}>
                                            {v.status}
                                        </span>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                                        {v.description}
                                    </p>
                                    {v.mediumLink !== '#' ? (
                                        <a href={v.mediumLink} target="_blank" rel="noopener noreferrer"
                                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--purple-400)', fontSize: '0.875rem', fontWeight: 600 }}>
                                            Read on Medium <ExternalLink size={14} />
                                        </a>
                                    ) : (
                                        <span style={{ color: 'var(--text-faint)', fontSize: '0.875rem', fontStyle: 'italic' }}>
                                            Details coming soon
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Features */}
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '8rem' }}
                >
                    <h2 className="section-title">
                        <span className="gradient-text-purple">Core Values</span>
                    </h2>

                    <div className="grid-4">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass-card"
                                style={{ padding: '1.5rem', textAlign: 'center' }}
                            >
                                <f.icon size={32} style={{ color: 'var(--purple-400)', marginBottom: '1rem', margin: '0 auto 1rem' }} />
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{f.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* CTA */}
                <motion.section
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '5rem' }}
                >
                    <div className="gradient-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                        <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 700, marginBottom: '1rem' }}>
                            Join Our Movement
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '36rem', margin: '0 auto 2rem', lineHeight: 1.7 }}>
                            Whether you're a Human Node looking to contribute your skills, a strategic partner seeking collaboration,
                            or a liquidity provider wanting to fuel our mission, we invite you to be part of something transformative.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link href="/contact">
                                <button className="btn btn-primary btn-lg" style={{ boxShadow: '0 4px 25px rgba(147, 51, 234, 0.4)' }}>
                                    Get Involved
                                </button>
                            </Link>
                            <Link href="/whitepaper">
                                <button className="btn btn-outline btn-lg" style={{ backdropFilter: 'blur(10px)' }}>
                                    Read Whitepaper
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.section>
            </main>

            <Footer />
        </div>
    )
}
