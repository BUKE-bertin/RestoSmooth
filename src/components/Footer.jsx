import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} id="locations" aria-label="Footer">
      <div className={styles.topBorder} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>🍔</span>
              <span className={styles.logoText}>CRAVE</span>
            </div>
            <p className={styles.brandTagline}>
              Every Ingredient Matters.<br />
              Every Bite Counts.
            </p>
            <div className={styles.socials}>
              {[
                { label: 'Instagram', href: '#', icon: '📸' },
                { label: 'TikTok',    href: '#', icon: '🎵' },
                { label: 'Twitter',   href: '#', icon: '🐦' },
              ].map((s) => (
                <a key={s.label} href={s.href} className={styles.socialBtn} aria-label={s.label} id={`footer-${s.label.toLowerCase()}`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Menu links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Menu</h3>
            <ul className={styles.colList}>
              {['Classic Burgers', 'Premium Selection', 'Chicken & Crispy', 'Plant-Based', 'Sides & Fries', 'Drinks & Shakes'].map(item => (
                <li key={item}><a href="#" className={styles.colLink}>{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Company</h3>
            <ul className={styles.colList}>
              {['Our Story', 'Careers', 'Press', 'Sustainability', 'Franchise', 'Contact Us'].map(item => (
                <li key={item}><a href="#" className={styles.colLink}>{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Location + hours */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Find Us</h3>
            <div className={styles.location}>
              <p className={styles.locationName}>Downtown</p>
              <p className={styles.locationAddr}>142 Burger Lane, NY 10001</p>
              <p className={styles.locationHours}>Mon–Sun: 11am – 11pm</p>
            </div>
            <div className={styles.location}>
              <p className={styles.locationName}>Midtown</p>
              <p className={styles.locationAddr}>87 Fifth Ave, NY 10021</p>
              <p className={styles.locationHours}>Mon–Sun: 10am – 12am</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2025 CRAVE Burger Co. All rights reserved.</p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
            <a href="#" className={styles.legalLink}>Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
