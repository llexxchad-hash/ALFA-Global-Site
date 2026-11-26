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
      <section id="product" className="handylink-section">
        <div className="container">
          <div className="handylink-grid">
            {/* Left: Product Preview */}
            <AnimateOnScroll className="handylink-preview-wrapper">
              <div className="handylink-preview-box">
                <HandyLinkPreview />
              </div>
            </AnimateOnScroll>

            {/* Right: Product Info */}
            <AnimateOnScroll delay={100} className="handylink-content">
              <div>
                <span className="product-badge-live">
                  <span className="badge-dot"></span>
                  Live Product
                </span>
                <h2 className="handylink-title">HandyLink Connect</h2>
                <p className="handylink-description">{handyLinkDescription}</p>
              </div>

              <div className="handylink-features">
                <div className="feature-column">
                  <h4 className="feature-title">For Customers</h4>
                  <ul className="feature-list">
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Search and discover services
                    </li>
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Explore provider profiles
                    </li>
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Request a booking
                    </li>
                  </ul>
                </div>
                <div className="feature-column">
                  <h4 className="feature-title">For Professionals</h4>
                  <ul className="feature-list">
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Create a business profile
                    </li>
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Showcase your work
                    </li>
                    <li>
                      <svg viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M6 8L7.5 9.5L10 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Monthly subscription access
                    </li>
                  </ul>
                </div>
              </div>

              <DownloadButtons />
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ══════ FEEZA — UPCOMING PROJECT ══════ */}
      <section id="feeza" className="feeza-section">
        <div className="container">
          <div className="feeza-grid">
            {/* Left: Student ID Card */}
            <AnimateOnScroll className="feeza-card-wrapper">
              <div className="feeza-card-image">
                <img 
                  src="/images/feeza-student-id.png" 
                  alt="FEEZA NFC Student ID Card demonstration" 
                  loading="lazy"
                />
              </div>
            </AnimateOnScroll>

            {/* Right: Project Details */}
            <AnimateOnScroll delay={100} className="feeza-content">
              <div>
                <span className="product-badge-upcoming">
                  <span className="badge-dot-upcoming"></span>
                  Upcoming Project
                </span>
                <h2 className="feeza-title">Tuition clearance with a tap.</h2>
                <p className="feeza-description">
                  FEEZA is an upcoming project from ALFA Global for Liberian schools. At the start of a clearance session, authorized staff would select the class, academic year, and semester once. Each student would then tap a school-issued ID so staff could check the student&apos;s identity, outstanding balance, and clearance status against the school&apos;s records.
                </p>
              </div>

              <div className="feeza-process">
                <h4 className="process-title">How it works:</h4>
                <ol className="process-steps">
                  <li>
                    <span className="step-number">1</span>
                    <span className="step-text">Staff select the class, academic year, and semester at session start</span>
                  </li>
                  <li>
                    <span className="step-number">2</span>
                    <span className="step-text">Student taps their NFC-enabled school ID</span>
                  </li>
                  <li>
                    <span className="step-number">3</span>
                    <span className="step-text">Staff immediately see the student&apos;s identity, balance, and clearance status</span>
                  </li>
                  <li>
                    <span className="step-number">4</span>
                    <span className="step-text">Schools retain full control over balances and clearance decisions</span>
                  </li>
                </ol>
              </div>

              <p className="feeza-disclaimer">
                FEEZA is a verification and reporting tool in development. It does not process payments, is not yet deployed in schools, and has no confirmed school partners at this time.
              </p>

              <div className="feeza-actions">
                <a 
                  href="/assets/FEEZA-Project-Brief.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Read the FEEZA project brief
                  <svg viewBox="0 0 16 16" fill="none">
                    <path d="M6 2H3V14H13V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14 2L7 9M14 2H10M14 2V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a 
                  href="mailto:alfagloballtd4@gmail.com?subject=FEEZA%20school%20inquiry"
                  className="btn-outline"
                >
                  Bring FEEZA to your school
                  <svg viewBox="0 0 16 16" fill="none">
                    <path d="M2 4L8 9L14 4M2 2H14C14.5523 2 15 2.44772 15 3V13C15 13.5523 14.5523 14 14 14H2C1.44772 14 1 13.5523 1 13V3C1 2.44772 1.44772 2 2 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </AnimateOnScroll>
          </div>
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
