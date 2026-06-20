import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

// ── Configuration ──────────────────────────────────────────────
const TOTAL_FRAMES      = 40
const FRAME_PADDING     = 3    // "001", "002", …
const SCROLL_DURATION   = 5    // scroll-height multiplier in viewport-heights

function frameSrc(index) {
  const num = String(index + 1).padStart(FRAME_PADDING, '0')
  return `/images/ezgif-frame-${num}.jpg`
}

// ── Preloader ───────────────────────────────────────────────────
function preloadImages(onProgress) {
  return new Promise((resolve) => {
    const images = []
    let loaded = 0

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = frameSrc(i)
      img.onload = img.onerror = () => {
        loaded++
        onProgress(Math.round((loaded / TOTAL_FRAMES) * 100))
        if (loaded === TOTAL_FRAMES) resolve(images)
      }
      images.push(img)
    }
  })
}

// ── Component ───────────────────────────────────────────────────
export default function Hero() {
  const wrapperRef    = useRef(null)   // outer scroll-trigger element
  const sectionRef    = useRef(null)   // pinned viewport-height element
  const canvasRef     = useRef(null)
  const ctxRef        = useRef(null)
  const imagesRef     = useRef([])
  const frameIndexRef = useRef(0)
  const rafRef        = useRef(null)
  const stRef         = useRef(null)

  const [loadProgress, setLoadProgress] = useState(0)
  const [isLoaded, setIsLoaded]         = useState(false)
  const [heroVisible, setHeroVisible]   = useState(false)

  // ── Draw frame on canvas ──────────────────────────────────────
  const drawFrame = (index) => {
    const canvas = canvasRef.current
    const ctx    = ctxRef.current
    if (!canvas || !ctx) return

    const img = imagesRef.current[index]
    if (!img || !img.complete || img.naturalWidth === 0) return

    const { offsetWidth: cw, offsetHeight: ch } = canvas
    const dpr = window.devicePixelRatio || 1

    const ir = img.naturalWidth / img.naturalHeight
    const cr = cw / ch

    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight

    if (ir > cr) {
      sw = img.naturalHeight * cr
      sx = (img.naturalWidth - sw) / 2
    } else {
      sh = img.naturalWidth / cr
      sy = (img.naturalHeight - sh) / 2
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width / dpr, canvas.height / dpr)
  }

  // ── Resize canvas ─────────────────────────────────────────────
  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1

    canvas.width  = canvas.offsetWidth  * dpr
    canvas.height = canvas.offsetHeight * dpr

    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    ctxRef.current = ctx

    drawFrame(frameIndexRef.current)
  }

  // ── Setup GSAP ScrollTrigger ──────────────────────────────────
  const setupScrollTrigger = () => {
    if (stRef.current) { stRef.current.kill(); stRef.current = null }

    const wrapper = wrapperRef.current
    const section = sectionRef.current
    if (!wrapper || !section) return

    stRef.current = ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: () => `+=${window.innerHeight * SCROLL_DURATION}`,
      pin: section,
      anticipatePin: 1,
      scrub: 1,
      onUpdate: (self) => {
        const targetFrame = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(self.progress * TOTAL_FRAMES)
        )

        if (targetFrame !== frameIndexRef.current) {
          frameIndexRef.current = targetFrame
          if (rafRef.current) cancelAnimationFrame(rafRef.current)
          rafRef.current = requestAnimationFrame(() => drawFrame(frameIndexRef.current))
        }
      },
    })

    // Fade out hero copy as user begins to scroll
    gsap.to(`.${styles.heroContent}`, {
      opacity: 0,
      y: -30,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: `+=${window.innerHeight * 0.6}`,
        scrub: 0.8,
      },
    })
  }

  // ── Mount ────────────────────────────────────────────────────
  useEffect(() => {
    preloadImages(setLoadProgress).then((imgs) => {
      imagesRef.current = imgs
      setIsLoaded(true)

      requestAnimationFrame(() => {
        resizeCanvas()
        drawFrame(0)
        setHeroVisible(true)
        setupScrollTrigger()
      })
    })

    const onResize = () => {
      resizeCanvas()
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('resize', onResize)
      ScrollTrigger.getAll().forEach(t => t.kill())
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    /* Wrapper provides the scroll distance */
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      style={{ height: `${(SCROLL_DURATION + 1) * 100}vh` }}
    >
      {/* Pinned section — stays viewport-height */}
      <section
        ref={sectionRef}
        className={styles.hero}
        id="hero"
        aria-label="Hero — scroll to explore the burger"
      >
        {/* Ambient glows */}
        <div className={styles.glowOrange} aria-hidden="true" />
        <div className={styles.glowRed}    aria-hidden="true" />

        {/* Loader */}
        {!isLoaded && (
          <div className={styles.loader} aria-live="polite">
            <div className={styles.loaderInner}>
              <div className={styles.loaderEmoji}>🍔</div>
              <div className={styles.loaderBarTrack}>
                <div className={styles.loaderBarFill} style={{ width: `${loadProgress}%` }} />
              </div>
              <p className={styles.loaderText}>Crafting your experience… {loadProgress}%</p>
            </div>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className={`${styles.canvas} ${heroVisible ? styles.canvasVisible : ''}`}
          aria-hidden="true"
        />

        {/* Vignette */}
        <div className={styles.vignette} aria-hidden="true" />

        {/* Hero copy */}
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Premium Handcrafted Burgers</p>

          <h1 className={styles.headline}>
            Every Ingredient<br />
            <span className={styles.headlineAccent}>Matters</span>
          </h1>

          <p className={styles.subheadline}>
            Fresh ingredients. Perfectly crafted.<br />Unforgettable taste.
          </p>

          <div className={styles.ctaGroup}>
            <a href="#order" className={styles.ctaPrimary} id="hero-order-btn">
              <span>Order Now</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#menu" className={styles.ctaSecondary} id="hero-menu-btn">View Menu</a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className={`${styles.scrollHint} ${isLoaded ? styles.scrollHintVisible : ''}`} aria-hidden="true">
          <span className={styles.scrollHintText}>Scroll to explore</span>
          <div className={styles.scrollMouse}>
            <div className={styles.scrollDot} />
          </div>
        </div>
      </section>
    </div>
  )
}
