import styles from './OrderCTA.module.css'

export default function OrderCTA() {
  return (
    <section className={styles.section} id="order" aria-label="Order call to action">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGlow} />
        <div className={styles.bgPattern} />
      </div>

      <div className="container">
        <div className={styles.inner}>
          <p className="section-label" style={{ justifyContent: 'center' }}>Ready?</p>
          <h2 className={styles.title}>
            Your Perfect Burger<br />
            <span className={styles.titleAccent}>Awaits You</span>
          </h2>
          <p className={styles.subtitle}>
            Order online for pickup or delivery. Fresh, hot, and handcrafted
            just for you — ready in under 20 minutes.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#" className={styles.ctaPrimary} id="cta-order-delivery-btn">
              <span>🛵</span> Order Delivery
            </a>
            <a href="#" className={styles.ctaSecondary} id="cta-order-pickup-btn">
              <span>🏪</span> Order Pickup
            </a>
          </div>

          <div className={styles.features}>
            {[
              { icon: '⚡', text: 'Ready in 20 min' },
              { icon: '🌿', text: 'Fresh daily' },
              { icon: '🔒', text: 'Secure payment' },
            ].map((f) => (
              <div key={f.text} className={styles.feature}>
                <span aria-hidden="true">{f.icon}</span>
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
