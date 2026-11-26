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
    <div className="download-buttons-wrapper">
      <a 
        className="download-button app-store" 
        href="https://apps.apple.com/us/app/handylink-connect/id6771149716" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Download HandyLink Connect on the App Store"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="store-icon">
          <path d="M18.71 19.71L12.41 12.41L18.71 5.11C18.8 4.98 18.86 4.83 18.86 4.67C18.86 4.33 18.59 4.06 18.25 4.06C18.09 4.06 17.94 4.12 17.81 4.21L11.41 10.61L5.11 4.31C4.98 4.18 4.83 4.12 4.67 4.12C4.33 4.12 4.06 4.39 4.06 4.73C4.06 4.89 4.12 5.04 4.21 5.17L10.51 11.47L4.21 17.77C4.12 17.9 4.06 18.05 4.06 18.21C4.06 18.55 4.33 18.82 4.67 18.82C4.83 18.82 4.98 18.76 5.11 18.67L11.41 12.37L17.71 18.67C17.84 18.76 17.99 18.82 18.15 18.82C18.49 18.82 18.76 18.55 18.76 18.21C18.76 18.05 18.7 17.9 18.61 17.77L12.31 11.47L18.61 5.17C18.7 5.04 18.76 4.89 18.76 4.73V4.73Z" />
        </svg>
        <div className="store-text">
          <span className="store-label">Download on the</span>
          <span className="store-name">App Store</span>
        </div>
      </a>
      
      <a 
        className="download-button google-play" 
        href="https://play.google.com/store/apps/details?id=com.handylink.app" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Get HandyLink Connect on Google Play"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="store-icon play-icon">
          <path d="M3 2L17.5 13L3 24V2M6.5 5.5L14 13L6.5 20.5V5.5M19 6L3 2V24L19 20V6Z" />
        </svg>
        <div className="store-text">
          <span className="store-label">Get it on</span>
          <span className="store-name">Google Play</span>
        </div>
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
