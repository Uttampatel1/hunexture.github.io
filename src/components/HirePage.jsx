import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaUserCheck, FaWhatsapp } from 'react-icons/fa'
import { hireData, getHireBySlug, hireSteps, hireWhy } from '../data/hireData'
import { guidesForHire } from '../data/related'
import RelatedLinks from './RelatedLinks'
import { engagementModels, contactDetails } from '../data/companyData'
import BrandTitle from './BrandMark'
import NotFound from './NotFound'
import './PageKit.css'
import './brand.css'
import './HirePage.css'

const waLink = (text) => `https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(text)}`

const useGoContact = () => {
  const navigate = useNavigate()
  return () => {
    navigate('/')
    setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 200)
  }
}

const Cta = ({ title, text, wa }) => {
  const goContact = useGoContact()
  return (
    <section className="pk-cta">
      <div className="pk-wrap">
        <div className="pk-cta-card" data-reveal>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="pk-actions">
            <button type="button" className="pk-btn pk-btn--primary brand-btn-primary" onClick={goContact}>Get a free proposal</button>
            <a className="pk-btn hire-wa" href={waLink(wa)} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  )
}

const HireIndex = () => (
  <main className="theme-ai pk-main">
    <header className="pk-hero" aria-labelledby="hire-title">
      <div className="pk-wrap">
        <p className="pk-eyebrow">Hire developers</p>
        <h1 id="hire-title" className="pk-title brand-title brand-fade-up"><BrandTitle text="Hire developers who ship" /></h1>
        <p className="pk-lede brand-fade-up brand-delay-1">
          Add engineers to your team or hand us the whole product. Hunexture in Ahmedabad, India, provides web, mobile,
          backend, cloud and AI developers for startups and businesses worldwide. NDA first, free 30-minute call, written proposal within 48 hours.
        </p>
      </div>
    </header>
    <section className="pk-section" aria-labelledby="hire-roles">
      <div className="pk-wrap">
        <div className="pk-head" data-reveal>
          <h2 id="hire-roles">Who you can hire</h2>
          <p>Each page lists the skills, what the developers build and how hiring works.</p>
        </div>
        <ul className="pk-grid" data-reveal data-reveal-stagger>
          {hireData.map((h) => (
            <li key={h.slug}>
              <Link to={`/hire/${h.slug}/`} className="pk-tile hire-card brand-card">
                <h3>{h.name}</h3>
                <p>{h.description.split('. ')[0]}.</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <Steps />
    <Cta title="Not sure which role you need?" text="Describe the product. We will suggest the team and send a proposal within 48 hours." wa="Hi Hunexture, I want to hire developers for my project." />
  </main>
)

const Steps = () => (
  <section className="pk-section pk-section--sunk" aria-labelledby="hire-how">
    <div className="pk-wrap">
      <div className="pk-head" data-reveal>
        <h2 id="hire-how">How hiring works</h2>
        <p>From first message to first demo, in five steps.</p>
      </div>
      <ol className="hire-steps" data-reveal data-reveal-stagger>
        {hireSteps.map((s, i) => (
          <li key={s.title} className="pk-tile">
            <span className="pk-num" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

const HirePage = () => {
  const { slug } = useParams()
  const [openFaq, setOpenFaq] = useState(0)
  const goContact = useGoContact()
  if (!slug) return <HireIndex />
  const h = getHireBySlug(slug)
  if (!h) return <NotFound />
  const others = hireData.filter((x) => x.slug !== slug).slice(0, 6)
  const wa = `Hi Hunexture, I want to hire ${h.role}s for my project.`

  return (
    <main className="theme-ai pk-main">
      <header className="pk-hero" aria-labelledby="hire-title">
        <div className="pk-wrap">
          <nav className="pk-eyebrow pk-crumbs" aria-label="Breadcrumb">
            <Link to="/hire/" className="brand-link">Hire developers</Link><span aria-hidden="true">/</span><span>{h.name}</span>
          </nav>
          <span className="pk-icon-lg" aria-hidden="true"><FaUserCheck /></span>
          <h1 id="hire-title" className="pk-title brand-title brand-fade-up"><BrandTitle text={h.h1} /></h1>
          <p className="pk-lede brand-fade-up brand-delay-1">{h.intro}</p>
          <div className="pk-actions brand-fade-up brand-delay-2">
            <button type="button" className="pk-btn pk-btn--primary brand-btn-primary" onClick={goContact}>Get a free proposal</button>
            <a className="pk-btn hire-wa" href={waLink(wa)} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp us</a>
          </div>
          <ul className="pk-tags hire-promises" aria-label="What you get">
            <li>NDA before discussion</li><li>Free 30-minute call</li><li>Proposal in 48 hours</li><li>Demo every 2 weeks</li>
          </ul>
        </div>
      </header>

      <section className="pk-section" aria-labelledby="hire-skills">
        <div className="pk-wrap pk-duo">
          <div data-reveal>
            <h2 id="hire-skills">Skills</h2>
            <ul className="pk-list">{h.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div data-reveal data-reveal-delay="1">
            <h2>What they build</h2>
            <ul className="pk-list">{h.builds.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="hire-more"><Link className="brand-link" to={`${h.service}/`}>See the full service</Link></p>
          </div>
        </div>
      </section>

      <section className="pk-section pk-section--sunk" aria-labelledby="hire-why">
        <div className="pk-wrap">
          <div className="pk-head" data-reveal>
            <h2 id="hire-why">Why hire through Hunexture</h2>
          </div>
          <ul className="pk-grid" data-reveal data-reveal-stagger>
            {hireWhy.map((w) => <li key={w.title}><div className="pk-tile"><h3>{w.title}</h3><p>{w.description}</p></div></li>)}
          </ul>
        </div>
      </section>

      <section className="pk-section" aria-labelledby="hire-models">
        <div className="pk-wrap">
          <div className="pk-head" data-reveal>
            <h2 id="hire-models">Ways to engage</h2>
            <p>Pick the model that fits how settled your scope is.</p>
          </div>
          <ul className="pk-grid" data-reveal data-reveal-stagger>
            {engagementModels.map((m) => (
              <li key={m.key}><div className="pk-tile"><h3>{m.name}</h3><p>{m.howItWorks}</p><p><b>Best for:</b> {m.bestFor}. <b>Pricing:</b> {m.pricing}.</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <Steps />

      <section className="pk-section" aria-labelledby="hire-faq">
        <div className="pk-wrap">
          <div className="pk-head pk-head--solo" data-reveal><h2 id="hire-faq">Questions about hiring {`${h.role}s`}</h2></div>
          <div className="pk-acc pk-acc-narrow" data-reveal>
            {h.faq.map((f, i) => (
              <div key={f.q} className={`pk-acc-item${openFaq === i ? ' is-open' : ''}`}>
                <h3>
                  <button type="button" className="pk-acc-btn" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span className="pk-acc-title">{f.q}</span><span className="pk-chev" aria-hidden="true" />
                  </button>
                </h3>
                <div className="pk-acc-panel"><div><p>{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pk-section pk-section--sunk" aria-labelledby="hire-other">
        <div className="pk-wrap">
          <div className="pk-head pk-head--solo" data-reveal><h2 id="hire-other">Other developers you can hire</h2></div>
          <ul className="pk-grid" data-reveal data-reveal-stagger>
            {others.map((o) => <li key={o.slug}><Link to={`/hire/${o.slug}/`} className="pk-card brand-card"><span>{o.name}</span></Link></li>)}
          </ul>
        </div>
      </section>

      <RelatedLinks groups={[{ title: 'Guides for hiring', links: guidesForHire(slug) }]} />

      <Cta title={`Ready to hire ${h.role}s?`} text="Tell us what you are building. We reply within one business day." wa={wa} />
    </main>
  )
}

export default HirePage
