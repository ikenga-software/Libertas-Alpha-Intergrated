import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'wouter'
import { Sparkles, Filter, Calendar, User, Eye, ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const projects = [
    {
        id: 1,
        title: 'Libertas Water Project',
        slug: 'libertas-water-project',
        description: 'Bringing clean water access to underserved communities through the Micro Ventures Initiative',
        venture: 'Micro Ventures Initiative',
        image: 'https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=800&h=500&fit=crop',
        tags: 'water,sustainability,community',
        viewCount: 1250,
        publishedAt: '2025-01-15',
        author: 'Libertas Team',
    },
    {
        id: 2,
        title: 'Agricultural Tokenization Pilot',
        slug: 'agricultural-tokenization-pilot',
        description: 'Pioneering blockchain-based real estate tokenization for sustainable agricultural development',
        venture: 'Libertas Estate',
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=500&fit=crop',
        tags: 'blockchain,agriculture,tokenization',
        viewCount: 890,
        publishedAt: '2025-01-10',
        author: 'Libertas Team',
    },
    {
        id: 3,
        title: 'Community Trading Platform Launch',
        slug: 'community-trading-platform',
        description: 'Empowering local traders with innovative tools and sustainable value creation opportunities',
        venture: 'Tradex',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=500&fit=crop',
        tags: 'trading,commerce,platform',
        viewCount: 1520,
        publishedAt: '2025-01-05',
        author: 'Libertas Team',
    },
]

const ventures = ['Micro Ventures Initiative', 'Libertas Estate', 'Tradex']

export default function Projects() {
    const [filter, setFilter] = useState(null)
    const filtered = filter ? projects.filter(p => p.venture === filter) : projects

    return (
        <div className="page-container" style={{ background: 'linear-gradient(135deg, #0A0628, #1a0f3d, #0A0628)' }}>
            <div className="bg-blobs">
                <div className="blob blob-purple" style={{ top: '5rem', right: '2rem' }} />
                <div className="blob blob-blue" style={{ bottom: '5rem', left: '2rem' }} />
            </div>

            <Navbar />

            <main style={{ position: 'relative', flex: 1, padding: '1rem' }}>
                <div className="container" style={{ maxWidth: '72rem' }}>
                    {/* Hero */}
                    <section className="page-hero">
                        <div className="badge badge-purple" style={{ marginBottom: '1.5rem' }}>
                            <Sparkles size={16} /> Impact Stories & Initiatives
                        </div>
                        <h1><span className="gradient-text">Project Stories</span></h1>
                        <p>
                            Discover the impact stories and initiatives carried out by Libertas Alpha across our ventures.
                            Learn how we're creating sustainable value and empowering communities.
                        </p>
                    </section>

                    {/* Filters */}
                    <section style={{ marginBottom: '3rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <Filter size={20} style={{ color: 'var(--purple-400)' }} />
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Filter by Venture</h3>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                            <button
                                className={`btn ${filter === null ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => setFilter(null)}
                            >
                                All Projects
                            </button>
                            {ventures.map(v => (
                                <button
                                    key={v}
                                    className={`btn ${filter === v ? 'btn-primary' : 'btn-outline'}`}
                                    onClick={() => setFilter(v)}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Project Cards */}
                    <section>
                        {filtered.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <Sparkles size={40} style={{ color: 'var(--purple-400)' }} />
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>No projects found for this venture.</p>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>Try selecting a different filter</p>
                            </div>
                        ) : (
                            <div className="grid-3">
                                {filtered.map((p, i) => (
                                    <motion.div
                                        key={p.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div className="glass-card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                                            {/* Image */}
                                            <div style={{ height: '12rem', overflow: 'hidden', position: 'relative' }}>
                                                <img
                                                    src={p.image}
                                                    alt={p.title}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                                    onMouseOver={e => e.target.style.transform = 'scale(1.1)'}
                                                    onMouseOut={e => e.target.style.transform = 'scale(1)'}
                                                />
                                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0A0628, transparent, transparent)' }} />
                                            </div>

                                            {/* Content */}
                                            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                                <div style={{ marginBottom: '0.75rem' }}>
                                                    <span className="badge badge-purple" style={{ fontSize: '0.6875rem' }}>{p.venture}</span>
                                                </div>
                                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{p.title}</h3>
                                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, flex: 1, marginBottom: '1rem' }}>{p.description}</p>

                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <Calendar size={14} /> {new Date(p.publishedAt).toLocaleDateString()}
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <User size={14} /> {p.author}
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <Eye size={14} /> {p.viewCount.toLocaleString()} views
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--purple-400)', fontWeight: 600, fontSize: '0.875rem' }}>
                                                    Read Full Story <ArrowRight size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* CTA */}
                    {filtered.length > 0 && (
                        <section style={{ marginTop: '5rem' }}>
                            <div className="gradient-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>Want to Contribute?</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '36rem', margin: '0 auto 1.5rem' }}>
                                    Join our community and help us create more impactful projects that drive sustainable change.
                                </p>
                                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <Link href="/contact">
                                        <button className="btn btn-primary btn-lg" style={{ boxShadow: '0 4px 25px rgba(147,51,234,0.4)' }}>Get Involved</button>
                                    </Link>
                                    <Link href="/support">
                                        <button className="btn btn-outline btn-lg" style={{ backdropFilter: 'blur(10px)' }}>Contact Us</button>
                                    </Link>
                                </div>
                            </div>
                        </section>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    )
}
