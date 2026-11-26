import AnimateOnScroll from '@/components/AnimateOnScroll';
import { DownloadButtons, FeezaPreview, HandyLinkPreview, handyLinkDescription } from '@/components/ProductContent';

export const metadata = {
  title: 'Projects | ALFA Global Ltd',
  description: 'Discover HandyLink Connect and FEEZA, an upcoming project from ALFA Global Ltd.',
};

export default function ProjectsPage() {
  return (
    <>
      {/* ══════ PAGE HEADER ══════ */}
      <section className="page-header bg-grid">
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(201,169,97,0.03), transparent)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-label animate-fade-in">Our Work</span>
          <h1 className="section-title animate-fade-in-up">
            Products &amp; <span className="text-gold-gradient">Ventures</span>
          </h1>
          <p className="section-text animate-fade-in-up" style={{ maxWidth: 640, margin: '0 auto', animationDelay: '0.15s' }}>
            Discover the platforms and solutions we&apos;re building to transform
            industries and empower communities across Africa.
          </p>
        </div>
      </section>

      {/* ══════ HANDYLINK CONNECT — LIVE PRODUCT ══════ */}
      <section id="product" className="section products-section" style={{ paddingTop: 96, paddingBottom: 96, background: 'linear-gradient(to bottom, var(--bg-navy) 0%, var(--navy-dark) 100%)' }}>
        <div className="container">
          <AnimateOnScroll>
            <div style={{ marginBottom: 56, textAlign: 'center' }}>
              <span className="section-label" style={{ color: 'var(--gold)', textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', letterSpacing: '2px' }}>Live Product</span>
              <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '700', letterSpacing: '-0.3px', color: 'var(--text-on-navy)', marginTop: 12, marginBottom: 28 }}>HandyLink Connect</h2>
              <p style={{ color: 'var(--text-on-navy)', fontSize: '17px', lineHeight: '1.75', maxWidth: '640px', margin: '0 auto' }}>Find local services, explore provider profiles, and request a booking through HandyLink Connect. For service providers, a monthly subscription offers a place to showcase their work and connect with customers.</p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="handylink-showcase">
              <div style={{ background: 'var(--bg-navy)', borderRadius: '20px', overflow: 'hidden', padding: '48px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HandyLinkPreview />
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150}>
            <div style={{ marginTop: 48, display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
              <DownloadButtons />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ══════ FEEZA — UPCOMING PROJECT ══════ */}
      <section id="feeza" className="section feeza-section" style={{ paddingTop: 96, paddingBottom: 96, background: 'var(--ivory)' }}>
        <div className="container">
          <AnimateOnScroll>
            <div style={{ marginBottom: 56, textAlign: 'center' }}>
              <span className="section-label" style={{ color: 'var(--navy)', textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', letterSpacing: '2px' }}>Upcoming Project</span>
              <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '700', letterSpacing: '-0.3px', color: 'var(--navy)', marginTop: 12 }}>Tuition clearance with a tap.</h2>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="feeza-showcase">
              <div className="feeza-showcase-left">
                <img 
                  src="/images/feeza-student-id.png" 
                  alt="FEEZA NFC Student ID Card" 
                  style={{ width: '100%', maxWidth: '320px', height: 'auto', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}
                />
              </div>
              <div className="feeza-showcase-right">
                <p style={{ color: 'var(--text-secondary)', fontSize: '17px', lineHeight: '1.8', marginBottom: '24px' }}>
                  FEEZA is an upcoming project from ALFA Global for Liberian schools. At the start of a clearance session, authorized staff would select the class, academic year, and semester once. Each student would then tap a school-issued ID so staff could check the student&apos;s identity, outstanding balance, and clearance status against the school&apos;s records.
                </p>
                
                <div style={{ marginBottom: '28px' }}>
                  <h4 style={{ color: 'var(--navy)', fontSize: '15px', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>How it works:</h4>
                  <ol style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.8' }}>
                    <li style={{ marginBottom: '8px' }}>Staff select the class, academic year, and semester at session start</li>
                    <li style={{ marginBottom: '8px' }}>Student taps their NFC-enabled school ID</li>
                    <li style={{ marginBottom: '8px' }}>Staff immediately see the student&apos;s identity, balance, and clearance status</li>
                    <li>Schools retain full control over balances and clearance decisions</li>
                  </ol>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', marginBottom: '28px', fontStyle: 'italic' }}>
                  FEEZA is a verification and reporting tool in development. It does not process payments, is not yet deployed in schools, and has no confirmed school partners at this time.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', flexDirection: 'column' }}>
                  <a 
                    href="/assets/FEEZA-Project-Brief.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-gold"
                    style={{ display: 'inline-flex', textAlign: 'center' }}
                  >
                    Read the FEEZA project brief
                    <svg viewBox="0 0 16 16" fill="none" style={{ width: 16, height: 16 }}>
                      <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a 
                    href="mailto:alfagloballtd4@gmail.com?subject=FEEZA%20school%20inquiry"
                    className="btn-gold"
                    style={{ display: 'inline-flex', textAlign: 'center' }}
                  >
                    Bring FEEZA to your school
                    <svg viewBox="0 0 16 16" fill="none" style={{ width: 16, height: 16 }}>
                      <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ══════ WHAT'S NEXT ══════ */}
      <section className="section" style={{ paddingTop: 96, paddingBottom: 96, background: 'var(--bg)' }}>
        <div className="container">
          <AnimateOnScroll>
            <div className="section-center">
              <span className="section-label">What&apos;s Next</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', marginBottom: 16 }}>
                More to Come
              </h2>
              <p className="section-text" style={{ maxWidth: 520, margin: '0 auto' }}>
                HandyLink Connect is just the beginning. We have ambitious plans to build and acquire
                more innovative ventures across multiple sectors.
              </p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={150}>
            <div className="upcoming-grid">
              {[
                {
                  title: 'Real Estate',
                  description: 'Strategic property acquisition and development across key African markets.',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M3 21H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M5 21V11L12 6L19 11V21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                      <path d="M9 21V16H15V21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  title: 'Infrastructure',
                  description: 'Building digital and physical infrastructure for growing economies.',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="8" width="8" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" />
                      <rect x="13" y="3" width="8" height="18" rx="1" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M6 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M6 16H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M16 7H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M16 11H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  ),
                },
                {
                  title: 'Strategic Ventures',
                  description: 'Supporting high-impact commercial ventures that drive sustainable growth.',
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M4 20L9 13L14 16L20 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M16 4H20V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.title} className="upcoming-card">
                  <div className="upcoming-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="coming-soon">Coming Soon</div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
