import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar} id="navbar">
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🍔</span>
        <span className={styles.logoText}>CRAVE</span>
      </div>

      <ul className={styles.navLinks}>
        <li><a href="#menu" className={styles.navLink}>Menu</a></li>
        <li><a href="#story" className={styles.navLink}>Our Story</a></li>
        <li><a href="#specials" className={styles.navLink}>Specials</a></li>
        <li><a href="#locations" className={styles.navLink}>Locations</a></li>
      </ul>

      <div className={styles.navActions}>
        <a href="#order" className={styles.ctaBtn} id="nav-order-btn">Order Now</a>
      </div>
    </nav>
  )
}
