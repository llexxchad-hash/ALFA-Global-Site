import Link from 'next/link';

export const handyLinkDescription = 'HandyLink Connect helps people in Liberia find and book services from local businesses and independent professionals. With the redesigned app, customers can browse services, explore provider profiles, and request a booking. Businesses can showcase their work and connect with customers through a monthly provider subscription.';

export function HandyLinkPreview() {
  return (
    <img
      src="/images/handylink-interface.png"
      alt="HandyLink Connect promotional image showing service discovery and a provider profile"
      className="handylink-interface"
      loading="lazy"
    />
  );
}

export function DownloadButtons() {
  return (
    <div className="product-actions">
      <a className="btn-gold" href="https://apps.apple.com/us/app/handylink-connect/id6771149716" target="_blank" rel="noopener noreferrer">
        Download on the App Store
      </a>
      <a className="btn-outline" href="https://play.google.com/store/apps/details?id=com.handylink.app" target="_blank" rel="noopener noreferrer">
        Get it on Google Play
      </a>
    </div>
  );
}

export function FeezaPreview({ detailed = false }) {
  return (
    <div className="product-card">
      <div className="product-card-glow" />
      <div className="product-card-inner">
        <div className="feeza-layout">
          <div className="feeza-logo-wrap">
            <img src="/images/logo/feeza-logo.jpeg" alt="FEEZA logo" className="feeza-logo" loading="lazy" />
          </div>
          <div>
            <span className="section-label">Upcoming project &middot; School research phase</span>
            <h2 className="product-title">FEEZA</h2>
            <p className="product-desc">
              FEEZA is an upcoming project from ALFA Global that aims to make tuition clearance faster for Liberian schools.
              With a tap of a school-issued student ID, authorized staff would be able to check a student&apos;s outstanding
              balance and clearance status for the selected semester.
            </p>
            {detailed ? (
              <>
                <div className="feeza-details">
                  <h3>How a school&apos;s scanning session would work</h3>
                  <ol>
                    <li>Staff sign in and select the class, academic year, and semester once at the start of the session.</li>
                    <li>Each student ID tap opens the corresponding record for that period using the school&apos;s verified finance data.</li>
                    <li>Staff check the student&apos;s identity, balance, and clearance status; unverified cards or balances are referred to the finance office.</li>
                  </ol>
                  <p>The school retains control over balances, exceptions, and clearance decisions. FEEZA is being developed for verification only; payments remain with the school&apos;s existing channels.</p>
                </div>
                <a className="btn-gold" href="mailto:alfagloballtd4@gmail.com?subject=FEEZA%20school%20inquiry">
                  Bring FEEZA to your school
                </a>
              </>
            ) : (
              <Link href="/projects#feeza" className="btn-outline">Explore FEEZA</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
