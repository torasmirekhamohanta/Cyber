import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import imgCyber from './assets/cyber security.png'
import imgAi from './assets/artificial intelligence.png'
import imgLegal from './assets/legal support.png'
import imgIt from './assets/it service.png'
import imgHero from './assets/hero.png'
import imgLogo from './assets/logo.png'

function App() {
  const navRef = useRef(null)
  const getRouteFromHash = useCallback(() => {
    const raw = String(window.location.hash || '')
    const m = raw.match(/^#\/(.*)$/)
    const path = m ? m[1] : ''
    return path.replace(/^\/+/, '').replace(/\/+$/, '')
  }, [])

  const [route, setRoute] = useState(() => getRouteFromHash())
  const isHome = route === '' || route === 'home'

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash())
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHashChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHashChange)
    }
  }, [getRouteFromHash])

  const navigate = useCallback((path) => {
    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    const p = String(path || '')
      .replace(/^\/+/, '')
      .replace(/\/+$/, '')
    const next = `#/${p}`
    if (window.location.hash === next) {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      return
    }
    window.location.hash = next
  }, [])

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    if (elements.length === 0) return

    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false

    if (reduce) {
      elements.forEach((el) => el.classList.remove('is-visible'))
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    elements.forEach((el) => el.classList.remove('is-visible'))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [route])

  const heroSlides = useMemo(
    () => [
      {
        chip: 'CYBER SECURITY',
        title: `Protecting India’s\nDigital Infrastructure`,
        description:
          'CR Cyber Crime Foundation safeguards government bodies, enterprises, and citizens through advanced cybersecurity operations, threat intelligence, and continuous monitoring.',
        ctaPrimary: 'Explore Services',
        ctaSecondary: 'Contact Support',
        mediaVariant: 'code',
      },
      {
        chip: 'ARTIFICIAL INTELLIGENCE',
        title: `AI-Driven Threat\nIntelligence`,
        description:
          'Our AI-powered systems detect anomalies, predict cyber threats, and help organizations respond proactively before damage occurs.',
        ctaPrimary: 'Explore Services',
        ctaSecondary: 'Contact Support',
        mediaVariant: 'ai',
      },
      {
        chip: 'IT SERVICES',
        title: `Secure IT & Software\nSolutions`,
        description:
          'We help organizations secure their IT and software services.',
        ctaPrimary: 'Explore Services',
        ctaSecondary: 'Contact Support',
        mediaVariant: 'it',
      },
      {
        chip: 'LEGAL SUPPORT',
        title: `Legal & Victim Support\nServices`,
        description:
          'We assist cyber crime victims with FIR filing, legal documentation, court procedures, and digital identity recovery.',
        ctaPrimary: 'Explore Services',
        ctaSecondary: 'Contact Support',
        mediaVariant: 'legal',
      },
    ],
    []
  )

  const marqueeItems = useMemo(
    () => [
      'AI-Driven Threat Intelligence',
      'Protecting India’s Digital Infrastructure',
      'Secure IT & Software Solutions',
      'Cyber Crime Investigation & Forensics',
      'Legal & Victim Support Services',
    ],
    []
  )

  const solutionCards = useMemo(
    () => [
      'Our Introduction',
      'Our Services',
      'Our Mission and Vision',
      'What We Do',
      'Legal and Compliance',
      'Our Departments',
      'Privacy Policy',
      'Data Protection Policy',
      'GDPR Compliance',
      'Our Terms and Conditions',
      'Our Rules and Regulations',
      'Our Guidelines',
    ],
    []
  )

  const referenceImages = useMemo(
    () => [imgCyber, imgAi, imgIt, imgLegal, imgHero],
    []
  )

  const navItems = useMemo(
    () => [
      { label: 'Home', path: '' },
      { label: 'About Us', path: 'about' },
      { label: 'Education', path: 'education' },
      { label: 'Gallery', path: 'gallery' },
      { label: 'IT Services', path: 'it-services' },
      { label: 'Resources', path: 'resources' },
      { label: 'Recruitment', path: 'recruitment' },
      { label: 'Contact', path: 'contact' },
    ],
    []
  )

  const footerLinksLeft = useMemo(
    () => [
      { label: 'Home', path: '' },
      { label: 'Education & Internship', path: 'education' },
      { label: 'Gallery', path: 'gallery' },
      { label: 'Report a Cyber Crime', href: 'https://cybercrime.gov.in/' },
      { label: 'Contact Us', path: 'contact' },
    ],
    []
  )

  const footerLinksRight = useMemo(
    () => [
      { label: 'About Us', path: 'about' },
      { label: 'IT and Software', path: 'it-services' },
      { label: 'Recruitment Process', path: 'recruitment' },
      { label: 'Resource and download', path: 'resources' },
    ],
    []
  )

  const [activeSlide, setActiveSlide] = useState(0)
  const [prevSlide, setPrevSlide] = useState(null)
  const [animPhase, setAnimPhase] = useState('idle')
  const activeSlideRef = useRef(activeSlide)
  const queuedSlideRef = useRef(null)
  const timeoutRef = useRef()
  const rafRef = useRef()
  const animPhaseRef = useRef(animPhase)
  const requestSlideRef = useRef()
  const transitionMs = 900

  useEffect(() => {
    activeSlideRef.current = activeSlide
  }, [activeSlide])

  useEffect(() => {
    animPhaseRef.current = animPhase
  }, [animPhase])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const requestSlide = useCallback((nextIndex) => {
    if (nextIndex === activeSlideRef.current) return
    queuedSlideRef.current = nextIndex
    if (animPhaseRef.current !== 'idle') return

    setPrevSlide(activeSlideRef.current)
    activeSlideRef.current = nextIndex
    setActiveSlide(nextIndex)
    setAnimPhase('prep')

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = window.requestAnimationFrame(() => {
      setAnimPhase('run')
    })

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      setAnimPhase('idle')
      setPrevSlide(null)
      timeoutRef.current = undefined
      const queued = queuedSlideRef.current
      if (queued !== null && queued !== activeSlideRef.current) {
        queuedSlideRef.current = null
        requestSlideRef.current?.(queued)
      }
    }, transitionMs)
  }, [])

  useEffect(() => {
    requestSlideRef.current = requestSlide
  }, [requestSlide])

  useEffect(() => {
    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
    if (reduce) return
    if (!isHome) return
    const id = window.setInterval(() => {
      const next = (activeSlideRef.current + 1) % heroSlides.length
      requestSlide(next)
    }, 5200)
    return () => window.clearInterval(id)
  }, [heroSlides.length, isHome, requestSlide])

  const slide = heroSlides[activeSlide]
  useEffect(() => {
    const navEl = navRef.current
    if (!navEl) return
    const root = document.documentElement

    const update = () => {
      const h = navEl.offsetHeight || 0
      root.style.setProperty('--promo-nav-h', `${h}px`)
    }

    update()

    let ro
    if (window.ResizeObserver) {
      ro = new ResizeObserver(update)
      ro.observe(navEl)
    }

    window.addEventListener('resize', update)
    return () => {
      ro?.disconnect?.()
      window.removeEventListener('resize', update)
    }
  }, [])

  const slugify = useCallback((s) => {
    return String(s || '')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }, [])

  const topics = useMemo(() => {
    return solutionCards.map((t) => ({ title: t, slug: slugify(t) }))
  }, [slugify, solutionCards])

  const activeNavLabel = useMemo(() => {
    const p = route.split('/')[0]
    const match = navItems.find((it) => it.path === p) || navItems.find((it) => it.path === '')
    return match?.label ?? 'Home'
  }, [navItems, route])

  const getRelative = (index) => {
    const n = heroSlides.length
    let r = index - activeSlide
    if (r > n / 2) r -= n
    if (r < -n / 2) r += n
    return r
  }

  const renderCinematic = (text, baseDelay = 0) => {
    const tokens = String(text).split(/(\n|\s+)/)
    let w = 0
    return tokens.map((tok, i) => {
      if (tok === '\n') return <br key={`br-${i}`} />
      if (/^\s+$/.test(tok)) return tok
      const style = { '--wd': `${baseDelay + w * 32}ms` }
      w += 1
      return (
        <span className="promo-word" style={style} key={`w-${i}`}>
          {tok}
        </span>
      )
    })
  }

  const PageHero = ({ kicker, title, subtitle, img }) => {
    return (
      <section className="promo-pageHero" aria-label={title}>
        <div className="promo-pageHero-inner reveal" style={img ? { '--img': `url(${img})` } : undefined}>
          <div className="promo-pageHero-copy">
            <div className="promo-kicker reveal" style={{ '--d': '0ms' }}>
              {kicker}
            </div>
            <h1 className="promo-pageTitle reveal" style={{ '--d': '90ms' }}>
              {title}
            </h1>
            <div className="promo-subkicker reveal" style={{ '--d': '160ms' }}>
              {subtitle}
            </div>
            <div className="promo-cta reveal" style={{ '--d': '240ms' }}>
              <a className="promo-btn promo-btn-primary" href="#/contact" onClick={(e) => e.preventDefault() || navigate('contact')}>
                Contact Now
                <span className="promo-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                className="promo-btn promo-btn-ghost"
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noreferrer"
              >
                Report Cyber Crime
              </a>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const AboutPage = () => (
    <div className="promo-page">
      <PageHero
        kicker="About Us"
        title="CR Cyber Crime Foundation"
        subtitle="We work to strengthen cyber safety through prevention, response guidance, and awareness."
        img={imgHero}
      />

      <section className="promo-about" aria-label="About content">
        <div className="promo-about-inner">
          <div className="promo-about-grid">
            <div className="promo-about-panel reveal" style={{ '--d': '120ms', '--img': `url(${imgHero})` }}>
              <div className="promo-about-panelTitle">Who We Are</div>
              <div className="promo-about-panelText">
                From threat intelligence to incident support, we help organizations and individuals navigate modern
                cyber risks with clarity and confidence.
              </div>
              <div className="promo-about-tags" aria-label="About highlights">
                {['Cyber Safety', 'Incident Support', 'Awareness'].map((t) => (
                  <span className="promo-about-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="promo-about-cards">
              {[
                { title: 'Prevention', text: 'Reduce risk with best practices and proactive guidance.', img: imgCyber },
                { title: 'Response', text: 'Support workflows for reporting and timely next steps.', img: imgAi },
                { title: 'Recovery', text: 'Help victims move forward with verified resources.', img: imgLegal },
              ].map((c, idx) => (
                <div
                  className="promo-about-card reveal"
                  key={c.title}
                  style={{
                    '--d': `${220 + idx * 90}ms`,
                    '--img': `url(${c.img})`,
                    '--g1': ['#3B82F6', '#7C3AED', '#06B6D4'][idx % 3],
                    '--g2': ['#60A5FA', '#A78BFA', '#67E8F9'][idx % 3],
                  }}
                >
                  <div className="promo-about-cardTitle">{c.title}</div>
                  <div className="promo-about-cardText">{c.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )

  const SimplePage = ({ kicker, title, subtitle, img, children }) => (
    <div className="promo-page">
      <PageHero kicker={kicker} title={title} subtitle={subtitle} img={img} />
      <section className="promo-pageBody reveal">
        <div className="promo-pageBody-inner">{children}</div>
      </section>
    </div>
  )

  const TopicPage = ({ title }) => (
    <SimplePage
      kicker="Comprehensive Cyber Solutions"
      title={title}
      subtitle="Explore resources, guidance, and structured information designed for cyber safety and compliance."
      img={referenceImages[0]}
    >
      <div className="promo-topicGrid">
        {[
          { h: 'Overview', t: 'A clear introduction to the topic and why it matters.' },
          { h: 'Key Points', t: 'What you should know and how to apply it safely.' },
          { h: 'Next Steps', t: 'Where to go next for support, reporting, or documentation.' },
        ].map((x, idx) => (
          <div className="promo-topicCard reveal" style={{ '--d': `${idx * 90}ms` }} key={x.h}>
            <div className="promo-topicCardTitle">{x.h}</div>
            <div className="promo-topicCardText">{x.t}</div>
          </div>
        ))}
      </div>
    </SimplePage>
  )

  const renderRoute = () => {
    if (isHome) return null
    const [seg, rest] = route.split('/')
    if (seg === 'about') return <AboutPage />
    if (seg === 'education')
      return (
        <SimplePage
          kicker="Education"
          title="Education & Internship"
          subtitle="Skill-building programs and structured learning paths in cybersecurity and modern IT."
          img={imgAi}
        >
          <div className="promo-topicGrid">
            {['Cyber Awareness', 'Practical Training', 'Internship Guidance'].map((t) => (
              <div className="promo-topicCard" key={t}>
                <div className="promo-topicCardTitle">{t}</div>
                <div className="promo-topicCardText">
                  Content and sections can be expanded as you provide the exact syllabus / details.
                </div>
              </div>
            ))}
          </div>
        </SimplePage>
      )
    if (seg === 'gallery')
      return (
        <SimplePage
          kicker="Gallery"
          title="Events & Activities"
          subtitle="A visual look at awareness drives, workshops, and community initiatives."
          img={imgHero}
        >
          <div className="promo-topicGrid">
            {referenceImages.map((src, i) => (
              <div className="promo-galleryCard reveal" key={src + i} style={{ '--img': `url(${src})`, '--d': `${i * 80}ms` }}>
                <div className="promo-galleryCardText">Gallery Item</div>
              </div>
            ))}
          </div>
        </SimplePage>
      )
    if (seg === 'it-services')
      return (
        <SimplePage
          kicker="IT Services"
          title="IT & Software Solutions"
          subtitle="Secure development, IT support, and technology services with a cyber-first approach."
          img={imgIt}
        >
          <div className="promo-topicGrid">
            {['Secure Development', 'IT Support', 'Digital Services'].map((t) => (
              <div className="promo-topicCard" key={t}>
                <div className="promo-topicCardTitle">{t}</div>
                <div className="promo-topicCardText">
                  We help organizations secure their IT and software services.
                </div>
              </div>
            ))}
          </div>
        </SimplePage>
      )
    if (seg === 'resources')
      return (
        <SimplePage
          kicker="Resources"
          title="Policies, Downloads & Guides"
          subtitle="Quick access to helpful documents and safe practices."
          img={imgCyber}
        >
          <div className="promo-topicGrid">
            {topics.slice(0, 6).map((t, idx) => (
              <a
                className="promo-topicCard promo-topicLink reveal"
                key={t.slug}
                href={`#/topic/${t.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(`topic/${t.slug}`)
                }}
                style={{ '--d': `${idx * 80}ms` }}
              >
                <div className="promo-topicCardTitle">{t.title}</div>
                <div className="promo-topicCardText">Open details</div>
              </a>
            ))}
          </div>
        </SimplePage>
      )
    if (seg === 'recruitment')
      return (
        <SimplePage
          kicker="Recruitment"
          title="Recruitment Process"
          subtitle="Transparent steps for joining our initiatives and programs."
          img={imgLegal}
        >
          <div className="promo-topicGrid">
            {['Apply', 'Review', 'Selection'].map((t) => (
              <div className="promo-topicCard" key={t}>
                <div className="promo-topicCardTitle">{t}</div>
                <div className="promo-topicCardText">
                  This section can be updated with your official process details.
                </div>
              </div>
            ))}
          </div>
        </SimplePage>
      )
    if (seg === 'contact')
      return (
        <SimplePage
          kicker="Contact"
          title="Get In Touch"
          subtitle="Reach us for support, services, and guidance."
          img={imgHero}
        >
          <div className="promo-contactGrid">
            <div className="promo-topicCard reveal" style={{ '--d': '0ms' }}>
              <div className="promo-topicCardTitle">Phone</div>
              <div className="promo-topicCardText">+91 9777999529</div>
            </div>
            <div className="promo-topicCard reveal" style={{ '--d': '90ms' }}>
              <div className="promo-topicCardTitle">Email</div>
              <div className="promo-topicCardText">hr@crcybercrime.org</div>
            </div>
            <div className="promo-topicCard reveal" style={{ '--d': '180ms' }}>
              <div className="promo-topicCardTitle">Address</div>
              <div className="promo-topicCardText">
                Head Office: Office No. 433, DLF Cyber City, Near Infocity, Chandaka Industrial Estate, Patia,
                Bhubaneswar – 751024, Odisha, India.
              </div>
            </div>
          </div>
        </SimplePage>
      )
    if (seg === 'topic') {
      const slug = String(rest || '').trim()
      const match = topics.find((t) => t.slug === slug)
      return <TopicPage title={match?.title || 'Resource'} />
    }

    return (
      <SimplePage
        kicker="CRCCF"
        title="Page Not Found"
        subtitle="This page is not available yet. Use the navigation to continue."
        img={imgHero}
      >
        <div className="promo-topicGrid">
          <a className="promo-topicCard promo-topicLink reveal" href="#/" onClick={(e) => e.preventDefault() || navigate('')}>
            <div className="promo-topicCardTitle">Go to Home</div>
            <div className="promo-topicCardText">Return to the landing page</div>
          </a>
        </div>
      </SimplePage>
    )
  }

  return (
    <div className="promo">
      <header className="promo-nav" ref={navRef}>
        <div className="promo-nav-inner">
          <div className="promo-brand">
            <span className="promo-brand-mark" aria-hidden="true">
              <img className="promo-brand-mark-img" src={imgLogo} alt="" />
            </span>
            <div className="promo-brand-text">
              <div className="promo-brand-name">CRCCF</div>
              <div className="promo-brand-sub">CR CYBER CRIME FOUNDATION</div>
            </div>
          </div>

          <nav className="promo-links" aria-label="Primary">
            {navItems.map(({ label, path }) => (
              <a
                className={`promo-link${activeNavLabel === label ? ' active' : ''}`}
                href={`#/${path}`}
                key={label}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(path)
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="promo-actions">
            <a
              className="promo-btn promo-btn-primary"
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noreferrer"
            >
              Report Crime
            </a>
          </div>
        </div>
      </header>

      <main className="promo-main">
        {isHome ? (
          <>
            <section className="promo-hero" data-anim={animPhase}>
              <div className="promo-hero-inner">
                <div className="promo-copy-host reveal">
                  <div className="promo-hero-copy">
                    <div className={`promo-chip promo-stack${prevSlide !== null ? ' has-prev' : ''}`}>
                      {prevSlide !== null ? (
                        <span className="promo-stack-item promo-stack-prev">
                          {heroSlides[prevSlide].chip}
                        </span>
                      ) : null}
                      <span className="promo-stack-item promo-stack-next" key={slide.chip}>
                        {slide.chip}
                      </span>
                    </div>

                    <h1 className={`promo-title promo-stack promo-stack-title${prevSlide !== null ? ' has-prev' : ''}`}>
                      {prevSlide !== null ? (
                        <span className="promo-stack-item promo-stack-prev">
                          {heroSlides[prevSlide].title}
                        </span>
                      ) : null}
                      <span className="promo-stack-item promo-stack-next" key={slide.title}>
                        {renderCinematic(slide.title, 40)}
                      </span>
                    </h1>

                    <p className={`promo-desc promo-stack promo-stack-desc${prevSlide !== null ? ' has-prev' : ''}`}>
                      {prevSlide !== null ? (
                        <span className="promo-stack-item promo-stack-prev">
                          {heroSlides[prevSlide].description}
                        </span>
                      ) : null}
                      <span className="promo-stack-item promo-stack-next" key={slide.description}>
                        {renderCinematic(slide.description, 140)}
                      </span>
                    </p>

                    <div className="promo-cta">
                      <a
                        className="promo-btn promo-btn-primary"
                        href="#/it-services"
                        onClick={(e) => {
                          e.preventDefault()
                          navigate('it-services')
                        }}
                      >
                        {slide.ctaPrimary}
                        <span className="promo-arrow" aria-hidden="true">
                          →
                        </span>
                      </a>
                      <a
                        className="promo-btn promo-btn-ghost"
                        href="#/contact"
                        onClick={(e) => {
                          e.preventDefault()
                          navigate('contact')
                        }}
                      >
                        {slide.ctaSecondary}
                      </a>
                    </div>

                    <div className="promo-verified">
                      <span className="promo-verified-dot" aria-hidden="true"></span>
                      <span>Cyber Security Verified</span>
                    </div>

                    <div className="promo-reels" aria-label="Auto-scrolling highlights">
                      <div className="promo-reels-viewport">
                        <div className="promo-reels-track" aria-hidden="true">
                          {marqueeItems.map((t) => (
                            <div className="promo-reel" key={`ra-${t}`}>
                              <span className="promo-reel-dot" aria-hidden="true"></span>
                              <span>{t}</span>
                            </div>
                          ))}
                          {marqueeItems.map((t) => (
                            <div className="promo-reel" key={`rb-${t}`}>
                              <span className="promo-reel-dot" aria-hidden="true"></span>
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="promo-hero-media reveal" aria-label="Hero image">
                  <div className="promo-carousel" aria-label="Auto carousel">
                    {heroSlides.map((s, i) => {
                      const r = getRelative(i)
                      const isActive = r === 0
                      const zIndex = 10 - Math.min(9, Math.abs(r))
                      const style = {
                        '--x': `${r * 220}px`,
                        '--s': isActive ? 1 : 0.88,
                        '--o': isActive ? 1 : 0.55,
                        '--b': isActive ? 1 : 0,
                        zIndex,
                      }
                      return (
                        <button
                          key={s.chip}
                          type="button"
                          className={`promo-cardMedia${isActive ? ' active' : ''}`}
                          onClick={() => requestSlide(i)}
                          style={style}
                          aria-label={`Open ${s.chip}`}
                        >
                          <span className={`promo-cardMedia-bg promo-media--${s.mediaVariant}`}></span>
                          <span className="promo-cardMedia-title">{s.chip}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="promo-stat promo-stat-fixed" aria-label="98% success rate">
                    <span className="promo-stat-icon" aria-hidden="true"></span>
                    <div className="promo-stat-text">
                      <div className="promo-stat-value">98%</div>
                      <div className="promo-stat-label">SUCCESS RATE</div>
                    </div>
                  </div>

                  <div className="promo-slider">
                    {heroSlides.map((s, i) => (
                      <button
                        key={s.chip}
                        type="button"
                        className={`promo-dot${i === activeSlide ? ' active' : ''}`}
                        aria-label={`Show ${s.chip}`}
                        onClick={() => requestSlide(i)}
                      ></button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="promo-marquee reveal" aria-label="Auto-scrolling headlines">
              <div className="promo-marquee-viewport">
                <div className="promo-marquee-track" aria-hidden="true">
                  {marqueeItems.map((t) => (
                    <span className="promo-marquee-item" key={`a-${t}`}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="promo-marquee-track">
                  {marqueeItems.map((t) => (
                    <span className="promo-marquee-item" key={`b-${t}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : null}

        {isHome ? (
          <>
            <section className="promo-highlights">
              <div className="promo-highlights-inner">
                <div className="promo-highlights-head reveal">
                  <div className="promo-kicker">Key Highlights</div>
                  <div className="promo-subkicker">
                    Fast response, verified guidance, and cyber safety awareness for everyone.
                  </div>
                </div>

                <div className="promo-highlight-grid">
                  <div className="promo-highlight reveal" style={{ '--d': '0ms' }}>
                    <div className="promo-highlight-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M12 2l7 4v6c0 5-3.4 9.4-7 10c-3.6-.6-7-5-7-10V6l7-4Z"
                          fill="currentColor"
                        />
                        <path
                          d="M10.2 12.8l-1.5-1.5a1 1 0 1 1 1.4-1.4l.8.8l3-3a1 1 0 1 1 1.4 1.4l-3.7 3.7a1 1 0 0 1-1.4 0Z"
                          fill="rgba(15,23,42,0.85)"
                        />
                      </svg>
                    </div>
                    <div className="promo-highlight-title">Verified Guidance</div>
                    <div className="promo-highlight-text">
                      Trusted best practices and support flow designed for cyber incident response.
                    </div>
                  </div>

                  <div className="promo-highlight reveal" style={{ '--d': '80ms' }}>
                    <div className="promo-highlight-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M12 2a7 7 0 0 1 7 7v3l1.4 2.3a1 1 0 0 1-.85 1.5H4.45a1 1 0 0 1-.85-1.5L5 12V9a7 7 0 0 1 7-7Zm0 20a2.4 2.4 0 0 0 2.4-2.4H9.6A2.4 2.4 0 0 0 12 22Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <div className="promo-highlight-title">Real-time Awareness</div>
                    <div className="promo-highlight-text">
                      Alerts, education, and prevention messaging to reduce cyber crime impact.
                    </div>
                  </div>

                  <div className="promo-highlight reveal" style={{ '--d': '160ms' }}>
                    <div className="promo-highlight-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          d="M21 7a2 2 0 0 1-2 2h-1v2h1a2 2 0 0 1 0 4h-1v2h1a2 2 0 0 1 0 4H5a2 2 0 0 1 0-4h1v-2H5a2 2 0 0 1 0-4h1V9H5a2 2 0 0 1 0-4h14a2 2 0 0 1 2 2Z"
                          fill="currentColor"
                        />
                        <path
                          d="M9 9h6v2H9V9Zm0 4h6v2H9v-2Zm0 4h6v2H9v-2Z"
                          fill="rgba(15,23,42,0.85)"
                        />
                      </svg>
                    </div>
                    <div className="promo-highlight-title">Resources & Policies</div>
                    <div className="promo-highlight-text">
                      Clear policies and guides (Privacy, Data Protection, GDPR) in one place.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="promo-grid">
              <div className="promo-section-head reveal">
                <div className="promo-kicker">Comprehensive Cyber Solutions</div>
              </div>

              <div className="promo-cardsStage" aria-label="Scroll to explore">
                <div className="promo-cardsStage-viewport">
                  <div className="promo-cardsStage-track">
                    {topics.map((t, idx) => (
                      <a
                        className="promo-mini promo-mini--stage reveal"
                        href={`#/topic/${t.slug}`}
                        key={t.slug}
                        onClick={(e) => {
                          e.preventDefault()
                          navigate(`topic/${t.slug}`)
                        }}
                        style={{
                          '--d': `${idx * 120}ms`,
                          '--g1': ['#3B82F6', '#7C3AED', '#EF4444', '#06B6D4'][idx % 4],
                          '--g2': ['#60A5FA', '#A78BFA', '#FB7185', '#67E8F9'][idx % 4],
                          '--img': `url(${referenceImages[idx % referenceImages.length]})`,
                        }}
                      >
                        <div className="promo-mini-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path
                              d="M12 2l8 4.5v9c0 5-3.5 9.2-8 10c-4.5-.8-8-5-8-10v-9L12 2Zm0 6.2a1 1 0 0 0-1 1V12a1 1 0 0 0 2 0V9.2a1 1 0 0 0-1-1Zm0 9.8a1.3 1.3 0 1 0 0-2.6a1.3 1.3 0 0 0 0 2.6Z"
                              fill="currentColor"
                              opacity={idx % 3 === 0 ? 1 : 0}
                            />
                            <path
                              d="M7.5 8.5a4.5 4.5 0 0 1 9 0v2h1a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1h1v-2Zm2 0v2h5v-2a2.5 2.5 0 0 0-5 0Z"
                              fill="currentColor"
                              opacity={idx % 3 === 1 ? 1 : 0}
                            />
                            <path
                              d="M6 17.5l3.2-3.2a1 1 0 0 1 1.4 0l1.6 1.6l3.9-3.9a1 1 0 1 1 1.4 1.4l-4.6 4.6a1 1 0 0 1-1.4 0l-1.6-1.6L7.4 18.9A1 1 0 1 1 6 17.5Z"
                              fill="currentColor"
                              opacity={idx % 3 === 2 ? 1 : 0}
                            />
                          </svg>
                        </div>
                        <div className="promo-mini-text">
                          <div className="promo-mini-title">{t.title}</div>
                          <div className="promo-mini-link">
                            <span>Open</span>
                            <span className="promo-mini-arrow" aria-hidden="true">
                              →
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="promo-cardsStage-hint" aria-hidden="true">
                  Scroll to view more
                </div>
              </div>
            </section>

            <section className="promo-cta2 reveal">
              <div className="promo-cta2-inner">
                <div className="promo-cta2-title">Ready to Secure Your Organization?</div>
                <a
                  className="promo-btn promo-btn-primary"
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate('contact')
                  }}
                >
                  Contact Now
                  <span className="promo-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </section>
          </>
        ) : (
          renderRoute()
        )}
      </main>

      <footer className="promo-footer" aria-label="Footer">
        <div className="promo-footer-inner">
          <div className="promo-footer-grid">
            <div className="promo-footer-brand">
              <div className="promo-footer-brandHead">
                <div className="promo-footer-logo" aria-hidden="true">
                  <img className="promo-footer-logo-img" src={imgLogo} alt="" />
                </div>
                <div className="promo-footer-brandText">
                  <div className="promo-footer-brandName">CRCCF</div>
                  <div className="promo-footer-brandSub">CR CYBER CRIME FOUNDATION</div>
                </div>
              </div>
              <div className="promo-footer-about">
                CR Cyber Crime Foundation is highly professional and efficient in their work. They not only create
                strong awareness against cybercrimes but also deliver excellent IT services like Java, Python, MERN
                stack development, SEO, and digital marketing.
              </div>
            </div>

            <div className="promo-footer-links">
              <div className="promo-footer-title">Useful Links</div>
              <div className="promo-footer-cols">
                <div className="promo-footer-col">
                  {footerLinksLeft.map((it) => (
                    <a
                      className="promo-footer-link"
                      href={it.href ? it.href : `#/${it.path ?? ''}`}
                      key={it.label}
                      target={it.href ? '_blank' : undefined}
                      rel={it.href ? 'noreferrer' : undefined}
                      onClick={
                        it.href
                          ? undefined
                          : (e) => {
                              e.preventDefault()
                              navigate(it.path ?? '')
                            }
                      }
                    >
                      {it.label}
                    </a>
                  ))}
                </div>
                <div className="promo-footer-col">
                  {footerLinksRight.map((it) => (
                    <a
                      className="promo-footer-link"
                      href={`#/${it.path}`}
                      key={it.label}
                      onClick={(e) => {
                        e.preventDefault()
                        navigate(it.path)
                      }}
                    >
                      {it.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="promo-footer-contact">
              <div className="promo-footer-title">Office Address</div>
              <div className="promo-footer-item">
                <span className="promo-footer-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 9a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>
                  Head Office: Office No. 433, DLF Cyber City, Near Infocity, Chandaka Industrial Estate, Patia,
                  Bhubaneswar – 751024, Odisha, India.
                </span>
              </div>
              <div className="promo-footer-item">
                <span className="promo-footer-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M6.6 10.8c1.6 3 3.6 5 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3c1.2.4 2.5.6 3.8.6c.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C11.5 21 3 12.5 3 2c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1c0 1.3.2 2.6.6 3.8c.1.4 0 .8-.3 1.1L6.6 10.8Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>+91 9777999529</span>
              </div>
              <div className="promo-footer-item">
                <span className="promo-footer-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm2.2 0L12 10.4L17.8 6H6.2ZM18 8.2l-6 4.6l-6-4.6V18h12V8.2Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>hr@crcybercrime.org</span>
              </div>
            </div>

            <div className="promo-footer-actions">
              <div className="promo-footer-title">Report Cyber Crime</div>
              <a
                className="promo-footer-btn"
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="promo-footer-btn-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M12 2 1 21h22L12 2Zm0 7a1 1 0 0 1 1 1l-.5 5a.5.5 0 0 1-1 0L11 10a1 1 0 0 1 1-1Zm0 10a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 12 19Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                Emergency Report
              </a>

              <div className="promo-footer-title promo-footer-title-sm">Review Us</div>
              <a className="promo-footer-btn promo-footer-btn-outline" href="#/contact" onClick={(e) => e.preventDefault() || navigate('contact')}>
                Add Your Review
              </a>

              <div className="promo-footer-title promo-footer-title-sm">Newsletter</div>
              <div className="promo-footer-newsText">Get cyber safety updates and alerts.</div>
              <form
                className="promo-footer-form"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <input className="promo-footer-input" type="email" placeholder="Email address" required />
                <button className="promo-footer-send" type="submit">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="promo-footer-bottom">
            <div>© 2026 CR CYBER CRIME FOUNDATION. All rights reserved.</div>
            <div className="promo-footer-social" aria-label="Social links">
              {['f', 't', 'in', 'ig', 'yt'].map((k) => (
                <a className="promo-social" href="#" key={k} aria-label={k}>
                  <span aria-hidden="true">{k}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
