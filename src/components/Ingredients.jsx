import styles from './Ingredients.module.css'

const ingredients = [
  { emoji: '🥩', name: 'Wagyu Beef',       desc: 'Hand-selected A5 grade' },
  { emoji: '🧀', name: 'Aged Cheddar',     desc: 'Cave-aged 18 months' },
  { emoji: '🥬', name: 'Butter Lettuce',   desc: 'Locally hydroponic-grown' },
  { emoji: '🍅', name: 'Heirloom Tomato',  desc: 'Sun-ripened, farm fresh' },
  { emoji: '🧅', name: 'Caramelized Onion', desc: 'Slow-cooked 4 hours' },
  { emoji: '🫙', name: 'House Sauce',      desc: 'Secret recipe since 2018' },
]

export default function Ingredients() {
  return (
    <section className={styles.section} id="story" aria-label="Ingredients section">
      <div className="container">
        <div className={styles.layout}>

          {/* Left: text */}
          <div className={styles.textCol}>
            <p className="section-label">The Craft</p>
            <h2 className={styles.title}>
              Sourced with<br />
              <span className={styles.titleAccent}>Obsessive</span><br />
              Precision
            </h2>
            <p className={styles.body}>
              We don't settle for average. Every single ingredient is hand-picked
              from trusted local farmers and specialty suppliers who share our
              passion for exceptional quality.
            </p>
            <p className={styles.body}>
              From the first bite to the last, every flavor tells a story of care,
              craft, and uncompromising standards.
            </p>
            <div className={styles.stat}>
              <div className={styles.statItem}>
                <span className={styles.statNum}>100%</span>
                <span className={styles.statLabel}>Locally Sourced</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statNum}>0</span>
                <span className={styles.statLabel}>Preservatives</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statNum}>Daily</span>
                <span className={styles.statLabel}>Fresh Delivery</span>
              </div>
            </div>
          </div>

          {/* Right: ingredient grid */}
          <div className={styles.gridCol}>
            {ingredients.map((ing, i) => (
              <div
                key={ing.name}
                className={styles.ingCard}
                id={`ingredient-${i + 1}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className={styles.ingEmoji} aria-hidden="true">{ing.emoji}</span>
                <div>
                  <p className={styles.ingName}>{ing.name}</p>
                  <p className={styles.ingDesc}>{ing.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
