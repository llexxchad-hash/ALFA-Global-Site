export const metadata = {
  title: 'Support | HandyLink',
  description: 'Get help and support for the HandyLink mobile application.',
};

export default function HandyLinkSupportPage() {
  return (
    <>
      {/* ══════ PAGE HEADER ══════ */}
      <section className="page-header bg-grid">
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(201,168,76,0.03), transparent)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-label animate-fade-in">HandyLink</span>
          <h1 className="section-title animate-fade-in-up">
            App <span className="text-gold-gradient">Support</span>
          </h1>
          <p className="section-text animate-fade-in-up" style={{ maxWidth: 640, margin: '0 auto', animationDelay: '0.15s' }}>
            Need help with HandyLink? We&apos;re here to assist you.
          </p>
        </div>
      </section>

      {/* ══════ SUPPORT CONTENT ══════ */}
      <section className="section" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="container">
          <div className="legal-card">
            <div className="legal-header">
              <div className="legal-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 8V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M12 16H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h2>HandyLink Support</h2>
                <p className="legal-date">ALFA Global Ltd</p>
              </div>
            </div>

            <div className="legal-section">
              <div className="legal-attribution-banner">
                <span className="legal-banner-icon">🔗</span>
                <span>
                  <strong>HandyLink</strong> is a mobile application owned and operated by{' '}
                  <a href="/">ALFA Global Ltd</a>.
                  For support, please contact us using the details below.
                </span>
              </div>
            </div>

            <div className="legal-section">
              <h3>Contact Support</h3>
              <p>
                If you are experiencing issues with the HandyLink app, have questions about your
                account, or need help with a booking, please reach out to us:
              </p>
              <ul>
                <li>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:support@alfaglobal.com">support@alfaglobal.com</a>
                </li>
                <li>
                  <strong>Response time:</strong> We aim to respond within 24–48 hours on business days.
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h3>Frequently Asked Questions</h3>

              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>How do I create an account?</h4>
              <p>
                Download HandyLink from the App Store or Google Play, open the app, and tap
                &quot;Get Started&quot;. You can register as a client looking for services or as a
                service provider offering your skills.
              </p>

              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>How do I book a service?</h4>
              <p>
                Search or browse service categories, select a provider, view their profile and
                ratings, then tap &quot;Book Now&quot; to send a booking request. The provider will
                confirm your request.
              </p>

              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>How do I become a service provider?</h4>
              <p>
                Register with the &quot;Service Provider&quot; account type, complete your profile,
                submit your verification documents, and set your availability. Once verified,
                clients can find and book you.
              </p>

              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>How do payments work?</h4>
              <p>
                Payments are handled securely within the app. Service providers receive earnings
                after a booking is completed. For payment disputes or issues, please contact our
                support team.
              </p>

              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>How do I delete my account?</h4>
              <p>
                You can request account deletion from within the app under Settings → Account →
                Delete Account, or by emailing{' '}
                <a href="mailto:support@alfaglobal.com">support@alfaglobal.com</a> with your
                registered phone number.
              </p>
            </div>

            <div className="legal-section">
              <h3>Report a Problem</h3>
              <p>
                To report a bug, inappropriate content, or a safety concern, please email us at{' '}
                <a href="mailto:support@alfaglobal.com">support@alfaglobal.com</a> with a
                description of the issue and, if possible, screenshots.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
