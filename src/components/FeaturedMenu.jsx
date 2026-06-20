import styles from './FeaturedMenu.module.css'

const menuItems = [
  {
    id: 'classic-smash',
    name: 'Classic Smash',
    desc: 'Double smash patty, American cheese, pickles, special sauce, brioche bun',
    price: '$14',
    tag: 'Best Seller',
    tagColor: 'orange',
    emoji: '🍔',
    calories: '780 kcal',
  },
  {
    id: 'truffle-black',
    name: 'Black Truffle',
    desc: 'Wagyu beef, truffle aioli, caramelized onions, aged cheddar, arugula',
    price: '$22',
    tag: 'Premium',
    tagColor: 'gold',
    emoji: '🖤',
    calories: '920 kcal',
  },
  {
    id: 'fire-crispy',
    name: 'Fire Crispy',
    desc: 'Crispy fried chicken, ghost pepper honey, coleslaw, dill pickles, toasted bun',
    price: '$16',
    tag: 'Spicy',
    tagColor: 'red',
    emoji: '🌶️',
    calories: '850 kcal',
  },
  {
    id: 'umami-mushroom',
    name: 'Umami Mushroom',
    desc: 'Portobello, Swiss cheese, miso glaze, crispy shallots, fresh herbs',
    price: '$15',
    tag: 'Plant-Based',
    tagColor: 'green',
    emoji: '🍄',
    calories: '640 kcal',
  },
]

export default function FeaturedMenu() {
  return (
    <section className={styles.section} id="menu" aria-label="Featured menu section">
      <div className={styles.bg} aria-hidden="true" />
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">Our Menu</p>
          <h2 className={styles.title}>
            Crafted for the<br />
            <em className={styles.titleItalic}>Bold & Curious</em>
          </h2>
          <p className={styles.subtitle}>
            Every burger is built from scratch, using only the finest ingredients
            sourced from local farms and artisan producers.
          </p>
        </div>

        <div className={styles.grid}>
          {menuItems.map((item) => (
            <article key={item.id} className={styles.card} id={`menu-item-${item.id}`}>
              <div className={styles.cardEmoji} aria-hidden="true">{item.emoji}</div>

              <div className={styles.cardTag} data-color={item.tagColor}>
                {item.tag}
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{item.name}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
                <div className={styles.cardFooter}>
                  <div>
                    <span className={styles.cardPrice}>{item.price}</span>
                    <span className={styles.cardCalories}>{item.calories}</span>
                  </div>
                  <button className={styles.addBtn} aria-label={`Add ${item.name} to cart`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.cardGlow} aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className={styles.viewAll}>
          <a href="#full-menu" className={styles.viewAllBtn} id="view-full-menu-btn">
            View Full Menu
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
