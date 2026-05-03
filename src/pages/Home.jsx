import { useEffect, useRef, useState } from 'react'
import '../style/Home.css'

const BRAND = 'UrbanAxis'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Team', href: '#team' },
    { label: 'Properties', href: '#properties' },
]

const pillars = {
    mission: {
        kicker: 'Our Mission',
        title: 'Helping people find a place to truly belong.',
        desc: `At ${'UrbanAxis'}, our mission is to make premium real estate personal, transparent, and empowering. We guide every client through a confident, unhurried journey — from the first tour to the moment they receive the keys.`,
        points: [
            'Client-first advice, always',
            'Clear pricing and honest timelines',
            'Long-term relationships over one-time deals',
        ],
        img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=70',
    },
    vision: {
        kicker: 'Our Vision',
        title: 'Redefining how modern cities find their homes.',
        desc: `We envision a future where buying, selling, and investing in real estate feels as thoughtful as the spaces themselves — powered by expert advisors, smart technology, and a genuine commitment to every neighborhood we serve.`,
        points: [
            'A trusted address in every major metro',
            'Technology that simplifies, never replaces',
            'A portfolio defined by design and integrity',
        ],
        img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=70',
    },
}

// Replace each "name" value with the actual member name from your brochure.
// Designations follow a standard real-estate company profile structure.
// Team members sourced from the UrbanAxis company profile.
// Swap each `img` URL with your own headshot once available.
const team = [
    {
        name: 'Engr. Md Hachnayen Ahmed',
        role: 'Senior Civil Engineer',
        bio: 'B.Sc. Engg (Civil), M.Engg in DRR. Member of IEB, CDA and CoxDA enlisted. RAJUK-ECPS registered (RSE), Dhaka Cant. Board enlisted, GMICE (UK), and young engineer member of IABSE, Zurich.',
        img: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Engr. Rafiul Khan',
        role: 'Structural Engineer',
        bio: 'B.Sc. Engg (Civil), Member-IEB. Leads structural design and analysis for residential and commercial projects.',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Engr. Asmaul Hossain',
        role: 'Junior Structural Engineer',
        bio: 'B.Sc. Engg (Civil), Member-IEB. Supports structural calculations, drawings, and on-site verification.',
        img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Engr. Anik Sutradhar',
        role: 'Design Engineer',
        bio: 'B.Sc. Engg (Civil). Handles architectural detailing and produces construction documentation.',
        img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Md. Farhad Miah',
        role: 'Senior Consultant',
        bio: 'Bachelor of Architecture (B.Arch). Senior architectural consultant leading project planning and approvals.',
        img: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Ishrak Shalih Talukder',
        role: 'Architectural Consultant',
        bio: 'Bachelor of Architecture (B.Arch), Member-IAB. Consults on residential and commercial developments.',
        img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Abdullah Al Mamun',
        role: 'Junior Consultant',
        bio: 'Bachelor of Architecture (B.Arch). Assists on consulting engagements, drafting, and documentation.',
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Engr. Md Ashikur Rahman',
        role: 'Electrical Engineer',
        bio: 'B.Sc. in EEE. Member-IEB and MIEAIQ, DGHA certified, RAJUK-ECPS registered and GLB enlisted.',
        img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Md. Jahidul Haque',
        role: 'Project Manager',
        bio: 'Diploma in Civil Technology. Oversees day-to-day execution and on-site delivery for every project.',
        img: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Md. Habibullah',
        role: 'Construction Supervisor',
        bio: '1st Class Govt. Contractor. Manages site teams, schedules, and overall construction quality.',
        img: 'https://images.unsplash.com/photo-1542190891-2093d38760f2?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Ahsan Habib Ratul',
        role: 'Sr. Executive — Business Development',
        bio: 'Builds client relationships and leads growth initiatives across new and existing markets.',
        img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=500&q=70',
    },
    {
        name: 'Md. Mahfuzur Rahman Siam',
        role: 'Executive — Marketing',
        bio: 'Drives marketing campaigns, brand presence, and client outreach across digital channels.',
        img: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=500&q=70',
    },
]

const partnerLogos = [
    'Meridian',
    'Halcyon',
    'Crestwood',
    'Marquee',
    'Stellar',
    'Aurora',
    'Vantage',
    'Silvermark',
]

const properties = [
    {
        price: '$1,250,000',
        title: 'Modern Hillside Villa',
        address: '1425 Ridgecrest Dr, Beverly Hills, CA',
        beds: 4,
        baths: 3,
        area: '3,200 sqft',
        img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=70',
    },
    {
        price: '$2,480,000',
        title: 'Oceanfront Retreat',
        address: '88 Coastal Blvd, Malibu, CA',
        beds: 5,
        baths: 4,
        area: '4,100 sqft',
        img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=70',
    },
    {
        price: '$980,000',
        title: 'Downtown Glass Loft',
        address: '210 Market St, San Francisco, CA',
        beds: 3,
        baths: 2,
        area: '2,150 sqft',
        img: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=70',
    },
]

const services = [
    {
        title: 'Property Buying',
        desc: 'Find and purchase your dream home with expert guidance every step of the way.',
    },
    {
        title: 'Property Selling',
        desc: 'Maximize your property value with our proven marketing and negotiation strategies.',
    },
    {
        title: 'Property Rentals',
        desc: 'Discover premium rental homes curated for comfort, style, and convenience.',
    },
    {
        title: 'Market Valuation',
        desc: 'Receive accurate, data-driven valuations backed by local market insights.',
    },
    {
        title: 'Investment Consulting',
        desc: 'Grow your portfolio with tailored advice on high-yield real estate opportunities.',
    },
    {
        title: 'Luxury Concierge',
        desc: 'White-glove services from private tours to relocation support for every client.',
    },
]

const advantages = [
    {
        title: 'Decades of Industry Expertise',
        desc: 'A seasoned team with over 20 years of proven success in luxury real estate.',
    },
    {
        title: 'Curated Portfolio of Homes',
        desc: 'Hand-picked listings that meet the highest standards of design and location.',
    },
    {
        title: 'Transparent, Trusted Process',
        desc: 'Clear communication, honest pricing, and no hidden fees — ever.',
    },
    {
        title: 'Dedicated Personal Advisor',
        desc: 'One point of contact from first tour to closing day and well beyond.',
    },
]

const reviews = [
    {
        name: 'Amelia Carter',
        role: 'Homeowner, Beverly Hills',
        text: `Working with ${BRAND} was effortless. They understood exactly what we were looking for and found us a home we didn't think was possible.`,
        avatar:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=70',
    },
    {
        name: 'Julian Reyes',
        role: 'Investor, New York',
        text: `Their market insight helped me acquire two income properties in under a year. Sharp, responsive, and always a step ahead.`,
        avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=70',
    },
    {
        name: 'Priya Singh',
        role: 'First-time Buyer',
        text: `I felt supported from day one. The team at ${BRAND} answered every question and made my first home purchase genuinely enjoyable.`,
        avatar:
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=300&q=70',
    },
]

const faqs = [
    {
        q: 'What makes UrbanAxis different from other real estate agencies?',
        a: `We combine deep market knowledge with a boutique, advisor-led experience. Every client is paired with a dedicated specialist who stays with them from the first showing to years after closing.`,
    },
    {
        q: 'Do you handle both residential and investment properties?',
        a: `Yes. We represent primary homes, second homes, and investment portfolios across luxury, mid-market, and rental segments.`,
    },
    {
        q: 'How do you value a property?',
        a: `Our valuations blend comparable sales, neighborhood trends, and in-person assessments, producing a data-driven estimate you can trust.`,
    },
    {
        q: 'Can you help with relocation and concierge services?',
        a: `Absolutely. Our concierge team coordinates moving, interior styling, school research, and local introductions to make your transition seamless.`,
    },
    {
        q: 'How do I get started?',
        a: `Reach out through the contact form or book a call. A specialist will respond within one business day to plan your next steps.`,
    },
]

const collections = [
    {
        title: 'Coastal Estates',
        desc: 'Beachfront residences with private access and panoramic ocean views.',
        img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=70',
    },
    {
        title: 'City Penthouses',
        desc: 'Sky-high living in the most sought-after neighborhoods in the country.',
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70',
    },
    {
        title: 'Countryside Estates',
        desc: 'Private retreats surrounded by nature, curated for timeless elegance.',
        img: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=70',
    },
]

function Icon({ name, className = 'icon' }) {
    const paths = {
        bed: (
            <>
                <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6" />
                <path d="M3 14h18" />
                <path d="M7 10V7h4v3" />
            </>
        ),
        bath: (
            <>
                <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z" />
                <path d="M6 12V6a2 2 0 0 1 4 0" />
                <path d="M10 6l2 2" />
            </>
        ),
        area: (
            <>
                <path d="M4 4h6V3H3v7h1V4z" />
                <path d="M20 4v6h1V3h-7v1h6z" />
                <path d="M4 20h6v1H3v-7h1v6z" />
                <path d="M20 20h-6v1h7v-7h-1v6z" />
            </>
        ),
        check: <path d="M5 12l4 4L19 7" />,
        arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
        plus: (
            <>
                <path d="M12 5v14" />
                <path d="M5 12h14" />
            </>
        ),
        minus: <path d="M5 12h14" />,
        star: (
            <path d="M12 2l2.9 6.3 6.9.7-5.2 4.7 1.6 6.8L12 17.3 5.8 20.5l1.6-6.8L2.2 9l6.9-.7L12 2z" />
        ),
        quote: (
            <path d="M6 9c0-2 2-4 4-4v2c-1 0-2 1-2 2v1h3v6H5v-7zm8 0c0-2 2-4 4-4v2c-1 0-2 1-2 2v1h3v6h-6V9z" />
        ),
        home: <path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-6h-6v6H5a2 2 0 0 1-2-2v-9z" />,
        chart: (
            <>
                <path d="M3 3v18h18" />
                <path d="M7 14l4-4 3 3 5-6" />
            </>
        ),
        shield: <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z" />,
        users: (
            <>
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
                <circle cx="17" cy="7" r="2.5" />
                <path d="M15 13c3 0 6 1.5 6 5" />
            </>
        ),
        key: (
            <>
                <circle cx="7" cy="15" r="3" />
                <path d="M10 15h10l-2-2M17 13v4" />
            </>
        ),
        sparkle: (
            <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5zM19 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" />
        ),
        phone: (
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        ),
        mail: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
            </>
        ),
        pin: (
            <>
                <path d="M12 22s-7-7-7-12a7 7 0 1 1 14 0c0 5-7 12-7 12z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
    }

    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    )
}

function PaperPlaneIcon({ className = '' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
            <path
                fill="currentColor"
                d="m2 21 21-9L2 3v8l13 1-13 1v8Z"
            />
        </svg>
    )
}

function MeetTeamCta() {
    const MEET_MS = 2000
    const LETSGO_MS = 2000
    const LAUNCH_FALLBACK_MS = 1000

    const [phase, setPhase] = useState('meet')
    const innerRef = useRef(null)

    useEffect(() => {
        if (phase !== 'meet') return undefined
        const id = window.setTimeout(() => {
            const prefersReduce =
                typeof window !== 'undefined' &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches
            setPhase(prefersReduce ? 'letsgo' : 'launch')
        }, MEET_MS)
        return () => window.clearTimeout(id)
    }, [phase])

    useEffect(() => {
        if (phase !== 'launch') return undefined
        const inner = innerRef.current
        let disposed = false
        let timedId

        const finish = () => {
            if (disposed) return
            disposed = true
            window.clearTimeout(timedId)
            setPhase('letsgo')
        }

        timedId = window.setTimeout(finish, LAUNCH_FALLBACK_MS)

        const onAnimEnd = (e) => {
            if (
                inner &&
                e.target === inner &&
                String(e.animationName).includes('meet-content-exit')
            ) {
                finish()
            }
        }

        inner?.addEventListener('animationend', onAnimEnd)

        return () => {
            disposed = true
            window.clearTimeout(timedId)
            inner?.removeEventListener('animationend', onAnimEnd)
        }
    }, [phase])

    useEffect(() => {
        if (phase !== 'letsgo') return undefined
        const id = window.setTimeout(() => setPhase('meet'), LETSGO_MS)
        return () => window.clearTimeout(id)
    }, [phase])

    return (
        <a
            href="#team"
            className={`meet-cta meet-cta--persist ${phase === 'letsgo' ? 'meet-cta--done' : 'meet-cta--initial'} ${phase === 'launch' ? 'meet-cta--launching' : ''}`}
            aria-live="polite"
            aria-busy={phase === 'launch'}
            aria-label={
                phase === 'letsgo'
                    ? "Let's go — jump to meet our team"
                    : 'Meet with our team — link to team section'
            }
        >
            {phase === 'letsgo' ? (
                <span className="meet-cta__letsgo">Let&apos;s go!</span>
            ) : (
                <span ref={innerRef} className="meet-cta__inner">
                    <span className="meet-cta__plane-holder" aria-hidden="true">
                        <PaperPlaneIcon className="meet-cta__plane" />
                    </span>
                    <span className="meet-cta__label">Meet With Our Team</span>
                </span>
            )}
        </a>
    )
}

function Section({ id, kicker, title, subtitle, children, dark = false, className = '' }) {
    return (
        <section
            id={id}
            className={`section ${dark ? 'section--dark' : ''} ${className}`}
        >
            <div className="section__inner">
                {(kicker || title) && (
                    <header className="section__header">
                        {kicker && <span className="section__kicker">{kicker}</span>}
                        {title && <h2 className="section__title">{title}</h2>}
                        {subtitle && <p className="section__subtitle">{subtitle}</p>}
                    </header>
                )}
                {children}
            </div>
        </section>
    )
}

function Home() {
    const [openFaq, setOpenFaq] = useState(0)

    return (
        <div className="home">
            <header id="home" className="hero">
                <nav className="nav">
                    <a className="nav__logo" href="#home">
                        <span className="nav__logo-mark" aria-hidden="true">
                            <Icon name="sparkle" className="icon icon--sm" />
                        </span>
                        {BRAND}
                    </a>
                    <ul className="nav__links">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                    <a className="btn btn--outline-light nav__cta" href="#contact">
                        Contact Us
                    </a>
                </nav>

                <div className="hero__content">
                    <div className="hero__copy">
                        <h1 className="hero__title">
                            Discover Your Perfect
                            <br />
                            Luxury Property Today
                        </h1>
                        <p className="hero__text">
                            Curated estates, penthouses, and private retreats — hand-picked by
                            advisors who know every neighborhood worth knowing.
                        </p>
                        <div className="hero__ctas">
                            <a className="btn btn--primary" href="#properties">
                                Explore Properties
                            </a>
                            <MeetTeamCta />
                        </div>
                    </div>
                    <div className="hero__script" aria-hidden="true">
                        {BRAND}
                    </div>
                </div>
            </header>

            <Section
                id="about"
                kicker="— Introduction —"
                title="ENGINEERING SOLUTIONS FOR SAFETY & BETTER LIVING"
            >
                <div className="about">
                    <p className="about__text">
                        {BRAND} Design Studio is a multidisciplinary firm specializing in innovative design, strategic planning, and integrated development solutions. We bring together creativity,
                        technical expertise, and practical insight to
                        deliver projects that are functional,
                        sustainable, and visually compelling.
                        At UrbanAxis, we focus on transforming ideas
                        into well-structured realities—offering tailored
                        solutions in architectural design, engineering,
                        consultancy, and project development. Our
                        approach is driven by precision, efficiency, and
                        a deep understanding of modern urban needs.
                        With a commitment to quality and client
                        satisfaction, we aim to create spaces and
                        structures that not only meet expectations but
                        set new standards for better living
                    </p>
                    <div className="about__images">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=70"
                            alt="Realtor shaking hands with clients"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=70"
                            alt="Advisor discussing property plans"
                        />
                    </div>
                    <ul className="logo-strip" aria-label="Trusted by">
                        {partnerLogos.map((name) => (
                            <li key={name}>{name}</li>
                        ))}
                    </ul>
                </div>
            </Section>

            <section id="pillars" className="section pillars-section">
                <div className="section__inner">
                    <div className="pillars">
                        <article className="pillar">
                            <div className="pillar__media">
                                <img src={pillars.mission.img} alt="" />
                                <span className="pillar__badge">
                                    <Icon name="sparkle" />
                                </span>
                            </div>
                            <div className="pillar__body">
                                <span className="section__kicker">
                                    — {pillars.mission.kicker} —
                                </span>
                                <h2>{pillars.mission.title}</h2>
                                <p>{pillars.mission.desc}</p>
                                <ul className="pillar__points">
                                    {pillars.mission.points.map((pt) => (
                                        <li key={pt}>
                                            <span className="pillar__check">
                                                <Icon name="check" className="icon icon--sm" />
                                            </span>
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>

                        <article className="pillar pillar--alt">
                            <div className="pillar__media">
                                <img src={pillars.vision.img} alt="" />
                                <span className="pillar__badge">
                                    <Icon name="chart" />
                                </span>
                            </div>
                            <div className="pillar__body">
                                <span className="section__kicker">
                                    — {pillars.vision.kicker} —
                                </span>
                                <h2>{pillars.vision.title}</h2>
                                <p>{pillars.vision.desc}</p>
                                <ul className="pillar__points">
                                    {pillars.vision.points.map((pt) => (
                                        <li key={pt}>
                                            <span className="pillar__check">
                                                <Icon name="check" className="icon icon--sm" />
                                            </span>
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <Section
                id="properties"
                kicker="— Featured Listings —"
                title="Discover our exclusive luxury properties on sale"
            >
                <div className="grid grid--3">
                    {properties.map((p) => (
                        <article className="property" key={p.title}>
                            <div className="property__media">
                                <img src={p.img} alt={p.title} loading="lazy" />
                                <span className="property__price">{p.price}</span>
                            </div>
                            <div className="property__body">
                                <h3 className="property__title">{p.title}</h3>
                                <p className="property__address">{p.address}</p>
                                <ul className="property__meta">
                                    <li>
                                        <Icon name="bed" className="icon icon--sm" />
                                        {p.beds} Beds
                                    </li>
                                    <li>
                                        <Icon name="bath" className="icon icon--sm" />
                                        {p.baths} Baths
                                    </li>
                                    <li>
                                        <Icon name="area" className="icon icon--sm" />
                                        {p.area}
                                    </li>
                                </ul>
                                <a className="property__link" href="#contact">
                                    View Details
                                    <Icon name="arrow" className="icon icon--sm" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            <Section
                id="services"
                dark
                kicker="— What We Do —"
                title="A full suite of real estate services under one roof"
            >
                <div className="grid grid--3">
                    {services.map((s, i) => (
                        <article className="service" key={s.title}>
                            <div className="service__icon">
                                <Icon
                                    name={
                                        [
                                            'home',
                                            'key',
                                            'users',
                                            'chart',
                                            'sparkle',
                                            'shield',
                                        ][i % 6]
                                    }
                                />
                            </div>
                            <h3 className="service__title">{s.title}</h3>
                            <p className="service__desc">{s.desc}</p>
                        </article>
                    ))}
                </div>
            </Section>

            <Section
                id="advantages"
                kicker="— Why Choose Us —"
                title="Discover the advantages of working with us"
            >
                <div className="advantages">
                    <div className="advantages__media">
                        <img
                            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=70"
                            alt="Elegant modern home exterior"
                        />
                    </div>
                    <ul className="advantages__list">
                        {advantages.map((a) => (
                            <li key={a.title}>
                                <span className="advantages__check">
                                    <Icon name="check" className="icon icon--sm" />
                                </span>
                                <div>
                                    <h3>{a.title}</h3>
                                    <p>{a.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            <Section
                id="team"
                dark
                kicker="— Meet Our Team —"
                title="The advisors behind every successful address"
            >
                <div className="grid grid--4 team-grid">
                    {team.map((m) => (
                        <article className="team-card" key={m.name}>
                            <div className="team-card__media">
                                <img src={m.img} alt={m.name} loading="lazy" />
                            </div>
                            <div className="team-card__body">
                                <h3>{m.name}</h3>
                                <span className="team-card__role">{m.role}</span>
                                <p>{m.bio}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            <Section
                id="reviews"
                kicker="— Client Reviews —"
                title="Discover what our clients say about us"
            >
                <div className="grid grid--3">
                    {reviews.map((r) => (
                        <article className="review" key={r.name}>
                            <div className="review__stars" aria-label="5 star rating">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Icon key={i} name="star" className="icon icon--sm star" />
                                ))}
                            </div>
                            <p className="review__text">&ldquo;{r.text}&rdquo;</p>
                            <div className="review__author">
                                <img src={r.avatar} alt={r.name} />
                                <div>
                                    <strong>{r.name}</strong>
                                    <span>{r.role}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            <section className="cta-banner" id="contact">
                <div className="cta-banner__inner">
                    <span className="section__kicker">— Your Next Address —</span>
                    <h2>Start your journey to luxury living today</h2>
                    <p>
                        Book a private consultation with a {BRAND} advisor and explore
                        listings tailored to you.
                    </p>
                    <div className="cta-banner__actions">
                        <a className="btn btn--primary" href="#properties">
                            Browse Listings
                        </a>
                        <a className="btn btn--outline-light" href="mailto:hello@urbanaxis.co">
                            Contact Advisor
                        </a>
                    </div>
                </div>
            </section>

            <Section
                id="faq"
                kicker="— Frequently Asked —"
                title="Features &amp; added luxuries"
            >
                <ul className="faq">
                    {faqs.map((item, i) => {
                        const open = openFaq === i
                        return (
                            <li key={item.q} className={`faq__item ${open ? 'is-open' : ''}`}>
                                <button
                                    className="faq__q"
                                    onClick={() => setOpenFaq(open ? -1 : i)}
                                    aria-expanded={open}
                                >
                                    <span>{item.q}</span>
                                    <Icon name={open ? 'minus' : 'plus'} className="icon icon--sm" />
                                </button>
                                {open && <p className="faq__a">{item.a}</p>}
                            </li>
                        )
                    })}
                </ul>
            </Section>

            <Section
                id="collections"
                kicker="— Collections —"
                title="Discover our active real estate assets & collections"
            >
                <div className="grid grid--3">
                    {collections.map((c) => (
                        <article className="collection" key={c.title}>
                            <img src={c.img} alt={c.title} loading="lazy" />
                            <div className="collection__body">
                                <h3>{c.title}</h3>
                                <p>{c.desc}</p>
                                <a href="#contact">
                                    Explore
                                    <Icon name="arrow" className="icon icon--sm" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            <footer className="footer">
                <div className="footer__inner">
                    <div className="footer__brand">
                        <span className="footer__wordmark">{BRAND}</span>
                        <p>
                            Boutique real estate advisory for discerning buyers, sellers, and
                            investors.
                        </p>
                        <ul className="footer__contact">
                            <li>
                                <span className="footer__contact-icon">
                                    <Icon name="phone" className="icon icon--sm" />
                                </span>
                                <a href="tel:+8801980088939">+880 1980-088939</a>
                            </li>
                            <li>
                                <span className="footer__contact-icon">
                                    <Icon name="mail" className="icon icon--sm" />
                                </span>
                                <a href="mailto:uadsbd@gmail.com">uadsbd@gmail.com</a>
                            </li>
                            <li>
                                <span className="footer__contact-icon">
                                    <Icon name="pin" className="icon icon--sm" />
                                </span>
                                <span>House-0345-00, LGED Mor, Dewla, Tangail-1900</span>
                            </li>
                        </ul>
                    </div>
                    <div className="footer__cols">
                        <div>
                            <h4>Explore</h4>
                            <ul>
                                <li><a href="#properties">Properties</a></li>
                                <li><a href="#services">Services</a></li>
                                <li><a href="#collections">Collections</a></li>
                                <li><a href="#reviews">Reviews</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Company</h4>
                            <ul>
                                <li><a href="#about">About</a></li>
                                <li><a href="#team">Team</a></li>
                                <li><a href="#faq">FAQ</a></li>
                                <li><a href="#">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>Stay in touch</h4>
                            <form
                                className="footer__form"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <input type="email" placeholder="uadsbd@gmail.com" />
                                <button type="submit" className="btn btn--primary btn--sm">
                                    Subscribe
                                </button>
                            </form>

                        </div>
                    </div>
                </div>
                <div className="footer__base">
                    <span>
                        &copy; {new Date().getFullYear()} {BRAND}. All rights reserved.
                    </span>
                    <span>
                        <a href="#">Privacy</a> · <a href="#">Terms</a>
                    </span>
                </div>
            </footer>
        </div>
    )
}

export default Home
