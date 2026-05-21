export const metadata = {
  title: 'Privacy Policy | HandyLink',
  description: 'Privacy Policy for the HandyLink Connect mobile application.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-header bg-grid">
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(201,168,76,0.03), transparent)' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-label animate-fade-in">HandyLink</span>
          <h1 className="section-title animate-fade-in-up">
            Privacy <span className="text-gold-gradient">Policy</span>
          </h1>
          <p className="section-text animate-fade-in-up" style={{ maxWidth: 640, margin: '0 auto', animationDelay: '0.15s' }}>
            Last updated: May 21, 2026
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>1. Introduction</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              HandyLink Connect (&quot;the App&quot;) is operated by ALFA Global Ltd (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). This Privacy Policy explains how we collect, use, and protect your personal information when you use our mobile application. HandyLink Connect is designed for use in Liberia.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>2. Information We Collect</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 12 }}>We collect the following types of information:</p>
            <ul style={{ lineHeight: 2, color: 'var(--text-secondary)', paddingLeft: 24 }}>
              <li><strong>Name</strong> — to identify your account and display on your profile</li>
              <li><strong>Phone Number</strong> — for OTP-based login and account verification (Liberian numbers only)</li>
              <li><strong>Email Address</strong> — for account communications and support</li>
              <li><strong>Coarse Location</strong> — to show nearby service providers and enable location-based search</li>
              <li><strong>Messages</strong> — chat messages exchanged between clients and service providers</li>
              <li><strong>Photos and Videos</strong> — profile pictures, job images, and business verification documents</li>
              <li><strong>User ID</strong> — to authenticate and link your data within the app</li>
              <li><strong>Business Documents</strong> — for business owner verification (e.g. business registration, ID)</li>
            </ul>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>3. How We Use Your Information</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 12 }}>All data is used solely for the purpose of operating the HandyLink Connect app, including:</p>
            <ul style={{ lineHeight: 2, color: 'var(--text-secondary)', paddingLeft: 24 }}>
              <li>Authenticating users and managing accounts</li>
              <li>Connecting clients with local service providers</li>
              <li>Enabling real-time messaging between users</li>
              <li>Verifying business owners and their credentials</li>
              <li>Improving app performance and reliability</li>
              <li>Providing customer support</li>
            </ul>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginTop: 12 }}>
              We do not use your data for third-party advertising, sell your data to third parties, or use it for tracking across other apps or websites.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>4. Data Storage and Security</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              Your data is stored securely using Supabase cloud infrastructure with row-level security policies. We implement industry-standard security measures to protect your personal information from unauthorised access, disclosure, or misuse.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>5. Data Sharing</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              We do not share your personal data with third parties except as necessary to operate the app (e.g. SMS OTP delivery for Liberian phone numbers). We do not share data with advertisers, data brokers, or analytics platforms.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>6. Your Rights</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              You may request to access, correct, or delete your personal data at any time by contacting us. To delete your account and associated data, please email us at support@alfaglobal.com.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>7. Children&apos;s Privacy</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              HandyLink Connect is not intended for use by children under the age of 13. We do not knowingly collect personal information from children.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>8. Changes to This Policy</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date.
            </p>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 12 }}>9. Contact Us</h2>
            <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              If you have any questions about this Privacy Policy, please contact us:<br /><br />
              <strong>ALFA Global Ltd</strong><br />
              Email: <a href="mailto:support@alfaglobal.com" style={{ color: 'var(--gold)' }}>support@alfaglobal.com</a><br />
              Phone: +231 761 018 060
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
