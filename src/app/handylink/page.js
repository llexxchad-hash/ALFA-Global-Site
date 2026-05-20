import Link from 'next/link';

export const metadata = {
  title: 'HandyLink — Find Local Services | ALFA Global',
  description: 'HandyLink connects you with trusted local service providers for home repairs, cleaning, electrical work, and more. Download on iOS and Android.',
};

export default function HandyLinkMarketingPage() {
  return (
    <>
      {/* ══════ HERO ══════ */}
      <section className="page-header bg-grid">
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(201,168,76,0.05), transparent)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-label animate-fade-in">ALFA Global Ltd</span>
          <h1 className="section-title animate-fade-in-up">
            HandyLink <span className="text-gold-gradient">Connect</span>
          </h1>
          <p className="section-text animate-fade-in-up" style={{ maxWidth: 600, margin: '0 auto 2rem', animationDelay: '0.15s' }}>
            Find trusted local service providers for any job — home repairs, cleaning, electrical,
            plumbing, and more. Book in minutes, pay securely.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.3s' }} className="animate-fade-in-up">
            <a
              href="https://apps.apple.com/app/handylink-connect/id6745811663"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Download on iOS
            </a>
            <Link href="/support" className="btn btn-outline">
              Get Support
            </Link>
          </div>
        </div>
      </section>

      {/* ══════ FEATURES ══════ */}
      <section className="section" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">Features</span>
            <h2 className="section-title">Everything you need, <span className="text-gold-gradient">in one app</span></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Verified Providers',
                desc: 'Every service provider goes through identity and document verification before being listed.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Easy Booking',
                desc: 'Browse providers, check availability, and send a booking request — all in a few taps.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'In-App Messaging',
                desc: 'Chat directly with your service provider to coordinate details before and after booking.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Ratings & Reviews',
                desc: 'Read honest reviews from previous clients to choose the right provider with confidence.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Secure Payments',
                desc: 'Pay securely within the app. Earnings are released to providers only after job completion.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: 32, height: 32 }}>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Real-Time Updates',
                desc: 'Get instant notifications on booking confirmations, messages, and job status changes.',
              },
            ].map((f) => (
              <div key={f.title} className="feature-card" style={{ padding: '2rem' }}>
                <div style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--color-muted)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ CTA ══════ */}
      <section className="section" style={{ paddingTop: 64, paddingBottom: 96, textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Get Started</span>
          <h2 className="section-title" style={{ maxWidth: 560, margin: '0 auto 1rem' }}>
            Ready to find a <span className="text-gold-gradient">trusted professional</span>?
          </h2>
          <p className="section-text" style={{ maxWidth: 480, margin: '0 auto 2rem' }}>
            Join thousands of clients and service providers already using HandyLink.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://apps.apple.com/app/handylink-connect/id6745811663"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Download on the App Store
            </a>
            <Link href="/support" className="btn btn-outline">
              Support
            </Link>
          </div>
          <p style={{ marginTop: '1.5rem', color: 'var(--color-muted)', fontSize: '0.875rem' }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            {' · '}
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </p>
        </div>
      </section>
    </>
  );
}
