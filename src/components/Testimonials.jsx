import styles from './Testimonials.module.css'

const reviews = [
  {
    id: 'rev-1',
    name: 'Alex M.',
    location: 'New York, NY',
    rating: 5,
    text: "The Black Truffle burger is an absolute revelation. Burgers across three continents - this is the one I'll always come back to.",
    avatar: '&#x1F468;&#x200D;&#x1F4BC;',
  },
  {
    id: 'rev-2',
    name: 'Sofia R.',
    location: 'Los Angeles, CA',
    rating: 5,
    text: 'The quality is insane. Every ingredient is perfectly balanced. The house sauce is pure magic. 10/10 would recommend to literally everyone.',
    avatar: null,
  },
  {
    id: 'rev-3',
    name: 'James K.',
    location: 'Chicago, IL',
    rating: 5,
    text: "I'm not usually a burger person but CRAVE converted me. The Fire Crispy hits every note - crispy, juicy, spicy, and somehow elegant.",
    avatar: null,
  },
]

const avatarEmojis = ['👨‍💼', '👩‍🍳', '🧔']

export default function Testimonials() {
  return (
    <section className={styles.section} id="specials" aria-label="Customer testimonials">
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">Reviews</p>
          <h2 className={styles.title}>
            Loved by Food<br />
            <span className={styles.titleAccent}>Fanatics</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {reviews.map((rev, idx) => (
            <blockquote key={rev.id} className={styles.card} id={rev.id}>
              <div className={styles.stars} aria-label={`${rev.rating} stars`}>
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <span key={i} aria-hidden="true">&#9733;</span>
                ))}
              </div>
              <p className={styles.text}>"{rev.text}"</p>
              <footer className={styles.footer}>
                <span className={styles.avatarBox} aria-hidden="true">
                  {avatarEmojis[idx]}
                </span>
                <div>
                  <cite className={styles.name}>{rev.name}</cite>
                  <span className={styles.location}>{rev.location}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Social proof bar */}
        <div className={styles.proofBar}>
          <div className={styles.proofItem}>
            <span className={styles.proofNum}>4.9&#9733;</span>
            <span className={styles.proofLabel}>Google Rating</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <span className={styles.proofNum}>12K+</span>
            <span className={styles.proofLabel}>Happy Customers</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <span className={styles.proofNum}>#1</span>
            <span className={styles.proofLabel}>Burger in the City</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <span className={styles.proofNum}>5</span>
            <span className={styles.proofLabel}>Award-Winning Recipes</span>
          </div>
        </div>
      </div>
    </section>
  )
}
