import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import AdminAuth from './AdminAuth';

const navigation = ['Home', 'About', 'Services', 'Solutions', 'Industries', 'Projects', 'Contact'];
const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL?.trim() || 'https://wa.me/919598548727';

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="SVM IT Solutions home">
      <img src="/svm-it-solutions-logo.png" alt="SVM IT Solutions" />
    </a>
  );
}

function LoadingScreen() {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const startedAt = Date.now();
    let completeTimer;
    const hideLoader = () => setVisible(false);
    const finishLoading = () => {
      completeTimer = window.setTimeout(hideLoader, Math.max(750 - (Date.now() - startedAt), 0));
    };
    const fallbackTimer = window.setTimeout(hideLoader, 2200);

    if (document.readyState === 'complete') finishLoading();
    else window.addEventListener('load', finishLoading, { once: true });

    return () => {
      window.clearTimeout(completeTimer);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('load', finishLoading);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="site-loader" role="status" aria-label="Loading SVM IT Solutions">
      <span className="site-loader__bars" aria-hidden="true"><i /><i /><i /></span>
    </div>
  );
}

function Header({ servicePage = false, onConsultationClick }) {
  return (
    <header className="site-header">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => <a className={!servicePage && item === 'Home' ? 'active' : ''} href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`} key={item}>{item}</a>)}
      </nav>
      <div className="header-actions">
        <button className="talk-button" type="button" onClick={onConsultationClick}>Free Consultation <span aria-hidden="true">→</span></button>
      </div>
      <details className="mobile-menu">
        <summary aria-label="Open navigation menu"><span /><span /></summary>
        <nav aria-label="Mobile navigation">{navigation.map((item) => <a href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`} key={item}>{item}</a>)}</nav>
      </details>
    </header>
  );
}

function ConsultationModal({ onClose }) {
  const closeButtonRef = React.useRef(null);
  const [notice, setNotice] = React.useState('');

  React.useEffect(() => {
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const focusable = Array.from(document.querySelectorAll('.consultation-modal button, .consultation-modal input, .consultation-modal select, .consultation-modal textarea'))
          .filter((element) => !element.disabled);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      `Name: ${values.get('name')}`,
      `Business email: ${values.get('email')}`,
      `Phone: ${values.get('phone') || 'Not provided'}`,
      `Company: ${values.get('company') || 'Not provided'}`,
      `Service: ${values.get('service')}`,
      `Project details: ${values.get('brief') || 'Not provided'}`,
    ].join('\n');
    window.location.href = `mailto:svmitsolutions26@gmail.com?subject=${encodeURIComponent('Free consultation request')}&body=${encodeURIComponent(body)}`;
    setNotice('Your email app will open with the consultation details ready to send.');
  }

  return (
    <div className="consultation-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="consultation-modal" role="dialog" aria-modal="true" aria-labelledby="consultation-modal-title">
        <button className="consultation-modal__close" type="button" onClick={onClose} ref={closeButtonRef} aria-label="Close consultation form">×</button>
        <header className="consultation-modal__header">
          <span>LET’S TALK ABOUT YOUR PROJECT</span>
          <h2 id="consultation-modal-title">Request Free Consultation</h2>
          <p>Tell us a little about what you’re planning. Our team will get back to you.</p>
        </header>
        <form className="consultation-form" onSubmit={handleSubmit} onChange={() => notice && setNotice('')}>
          <label>Name *<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
          <label>Business email *<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
          <label>Phone<input name="phone" type="tel" placeholder="+91 95985 48727" autoComplete="tel" /></label>
          <label>Company<input name="company" type="text" placeholder="Company name" autoComplete="organization" /></label>
          <label className="consultation-form__full">Service you’re interested in *
            <select name="service" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              {services.map((service) => <option value={service.title} key={service.slug}>{service.title}</option>)}
            </select>
          </label>
          <label className="consultation-form__full">Project details<textarea name="brief" rows="4" placeholder="What would you like to build or improve?" /></label>
          <div className="consultation-form__footer consultation-form__full">
            <button className="consultation-form__submit" type="submit">Continue by Email <span aria-hidden="true">→</span></button>
            <span>No OTP required. You can contact us directly at svmitsolutions26@gmail.com.</span>
          </div>
          {notice && <p className="consultation-form__notice consultation-form__full" role="status">{notice}</p>}
        </form>
      </section>
    </div>
  );
}

function ArchitectureIllustration() {
  return (
    <div className="architecture" role="img" aria-label="SVM Core architecture connected to cloud, web, software, automation, and data">
      <svg className="orbit-svg" viewBox="0 0 320 320" aria-hidden="true">
        <circle className="orbit orbit-outer" cx="160" cy="160" r="145" />
        <circle className="orbit orbit-middle" cx="160" cy="160" r="124" />
        <circle className="orbit orbit-inner" cx="160" cy="160" r="99" />
      </svg>
      <div className="orbit-motion orbit-motion--clockwise" aria-hidden="true"><i className="orbit-dot orbit-dot--orange" /></div>
      <div className="orbit-motion orbit-motion--counterclockwise" aria-hidden="true"><i className="orbit-dot orbit-dot--blue" /></div>
      <div className="orbit-motion orbit-motion--inner-orange" aria-hidden="true"><i className="orbit-dot orbit-dot--orange orbit-dot--inner" /></div>
      <div className="orbit-motion orbit-motion--inner-blue" aria-hidden="true"><i className="orbit-dot orbit-dot--blue orbit-dot--inner" /></div>
      <div className="core-node">
        <svg viewBox="0 0 32 32" className="network-icon" aria-hidden="true">
          <path d="M16 5v22M6.5 10.5l19 11M25.5 10.5l-19 11M9 16h14" />
          <circle cx="16" cy="5" r="2"/><circle cx="6.5" cy="10.5" r="2"/><circle cx="25.5" cy="10.5" r="2"/><circle cx="9" cy="16" r="2"/><circle cx="23" cy="16" r="2"/><circle cx="6.5" cy="21.5" r="2"/><circle cx="25.5" cy="21.5" r="2"/><circle cx="16" cy="27" r="2"/>
        </svg>
        <strong>SVM CORE</strong>
        <small>ARCHITECTURE</small>
      </div>
      <span className="orbit-label cloud"><i />CLOUD</span>
      <span className="orbit-label web"><i />WEB</span>
      <span className="orbit-label software"><i />SOFTWARE</span>
      <span className="orbit-label automation"><i />AUTOMATION</span>
      <span className="orbit-label data"><i />DATA</span>
    </div>
  );
}

function HeroSection() {
  return (
    <main className="hero" id="home">
      <div className="hero-inner">
        <section className="hero-copy" aria-labelledby="hero-title">
          <div className="eyebrow"><i />SMART TECHNOLOGY. REAL BUSINESS IMPACT.</div>
          <h1 id="hero-title">Technology That Moves<br className="desktop-break" /> Your <span className="business">Business</span> <span className="forward">Forward.</span></h1>
          <p className="intro">We design, develop and deliver scalable digital solutions that help businesses operate smarter, grow faster and stay ready for what’s next.</p>
          <div className="hero-buttons">
            <a className="primary-button" href="#contact">Start a Project <span aria-hidden="true">→</span></a>
            <a className="secondary-button" href="#services">Explore Services <span aria-hidden="true">↓</span></a>
          </div>
          <p className="highlights"><span>Technology</span><i /> <span>Innovation</span><i /> <span>Long-Term Partnership</span></p>
          <div className="metrics" aria-label="SVM IT Solutions metrics">
            <article className="metric"><strong>99.9%</strong><span>SYSTEM UPTIME</span></article>
            <article className="metric"><strong className="cyan">50K+</strong><span>TELEMETRY OPS/MO</span></article>
            <article className="metric"><strong className="orange">100%</strong><span>SCALABLE CLOUD</span></article>
          </div>
        </section>
        <ArchitectureIllustration />
      </div>
    </main>
  );
}

const engineeringStatuses = [
  {
    label: 'Cloud Microservices', status: '100% HEALTHY', accent: 'cyan',
    icon: <><rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><path d="M7 7h.01M7 17h.01M10 7h7M10 17h7"/></>,
  },
  {
    label: 'Zero-Trust Security', status: 'ENCRYPTED', accent: 'orange',
    icon: <><path d="M12 3 19 6v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></>,
  },
  {
    label: 'Global CDN Delivery', status: '<14ms LATENCY', accent: 'pale',
    icon: <><path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 7v5l4 2M15 3h6v6"/></>,
  },
];

const aboutPrinciples = [
  { number: '01', title: 'Client-Focused', description: 'We measure technical milestones exclusively by bottom-line business ROI.', accent: 'blue' },
  { number: '02', title: 'Quality-Driven', description: 'Comprehensive test suites, clean documentation, and zero technical debt.', accent: 'orange' },
  { number: '03', title: 'Innovation-Led', description: 'Constantly leveraging modern AI, automation, and distributed cloud tools.', accent: 'cyan' },
];

function EngineeringStatusRow({ item }) {
  return (
    <div className={`engineering-status engineering-status--${item.accent}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg>
      <span className="engineering-status__label">{item.label}</span>
      <span className="engineering-status__value">{item.status}</span>
    </div>
  );
}

function EngineeringMatrix() {
  return (
    <div className="engineering-matrix" aria-label="SVM Engineering Matrix: cloud services healthy, zero-trust security encrypted, and global CDN latency below 14 milliseconds">
      <div className="engineering-matrix__header">
        <span className="engineering-matrix__name"><i aria-hidden="true" />SVM Engineering Matrix</span>
        <span className="engineering-matrix__sla">ACTIVE SLA</span>
      </div>
      <div className="engineering-matrix__rows">
        {engineeringStatuses.map((item) => <EngineeringStatusRow item={item} key={item.label} />)}
      </div>
      <div className="engineering-matrix__footer"><span>Verified Global Architecture</span><span>ISO 27001 Methodology</span></div>
    </div>
  );
}

function PrincipleCard({ principle }) {
  return (
    <article className={`about-principle about-principle--${principle.accent}`}>
      <span>{principle.number}</span>
      <h3>{principle.title}</h3>
      <p>{principle.description}</p>
    </article>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-section__inner">
        <EngineeringMatrix />
        <div className="about-section__content">
          <span className="about-section__eyebrow">ABOUT SVM IT SOLUTIONS</span>
          <h2 id="about-title">We Build Technology That Creates<br className="about-section__title-break" /> Possibilities.</h2>
          <p className="about-section__description">Founded with a singular engineering charter: to bridge the vast gap between high-level executive business strategy and bulletproof software execution. We partner with established enterprises and agile ventures to design software architectures that reduce operational complexity and unlock sustainable growth.</p>
          <div className="about-section__principles">
            {aboutPrinciples.map((principle) => <PrincipleCard principle={principle} key={principle.number} />)}
          </div>
          <a className="about-section__cta" href="#contact">Learn More About SVM <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}

const featureCards = [
  {
    number: '01',
    title: 'BUSINESS-FOCUSED',
    description: 'Engineered directly around your concrete ROI goals and bottom-line velocity.',
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16 10 11l3 3 6-7M14 7h5v5" /></svg>,
  },
  {
    number: '02',
    title: 'SCALABLE',
    description: 'Dynamic cloud-native architectures configured to expand instantly on demand.',
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 7 4-7 4-7-4 7-4ZM5 12l7 4 7-4M5 16l7 4 7-4" /></svg>,
  },
  {
    number: '03',
    title: 'RELIABLE',
    description: '99.9% verifiable uptime backed by rigorous enterprise code quality standards.',
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l.8 2.2 2.1.9 2.1-1 3 5.2-1.6 1.7v2.3l1.6 1.7-3 5.2-2.1-1-2.1.9L15 23H9l-.8-2.2-2.1-.9-2.1 1-3-5.2 1.6-1.7v-2.3L1 10l3-5.2 2.1 1 2.1-.9L9 3Z" transform="translate(2 0) scale(.83)"/><circle cx="12" cy="12" r="3" /></svg>,
    accent: 'orange',
  },
  {
    number: '04',
    title: 'LONG-TERM SUPPORT',
    description: 'Direct engineering support, proactive continuous optimization, and reliable SLAs.',
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a1 1 0 0 1-1-1v-5ZM20 13h-3v6h2a1 1 0 0 0 1-1v-5ZM17 19a5 5 0 0 1-5 3h-1" /></svg>,
  },
];

function FeatureCards() {
  return (
    <section className="features" aria-label="What makes SVM IT Solutions different">
      <div className="feature-grid">
        {featureCards.map((card) => (
          <article className={`feature-card${card.accent ? ` feature-card--${card.accent}` : ''}`} key={card.number}>
            <div className="feature-card__top">
              <span className="feature-card__number">{card.number}</span>
              <span className="feature-card__icon">{card.icon}</span>
            </div>
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            <span className="feature-card__rule" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}

const services = [
  {
    number: '01',
    slug: 'web-development',
    title: 'Web Development',
    description: 'High-performance modern web applications, bespoke enterprise portals, and headless eCommerce platforms built for speed, SEO, and ultra-high conversions.',
    detailIntro: 'We design and engineer fast, accessible digital experiences that make complex products feel simple and help businesses turn more visits into lasting customer relationships.',
    deliverables: ['Custom websites and enterprise portals', 'Headless eCommerce experiences', 'Accessible UI systems and design implementation', 'Performance, SEO, and conversion optimization'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="13" height="11" rx="1.5"/><path d="M8 19.5h4M10 15.5v4M18.5 8h2v11h-8v-2"/><path d="M6 7.5h8"/></svg>,
  },
  {
    number: '02',
    slug: 'custom-software',
    title: 'Custom Software',
    description: 'Tailor-made internal business engines, robust multi-tenant SaaS platforms, and secure RESTful/GraphQL microservice APIs engineered around your precise workflows.',
    detailIntro: 'Replace disconnected tools and manual work with secure software built around the way your teams operate, from the first workflow map through production and ongoing improvement.',
    deliverables: ['Workflow and operations platforms', 'Multi-tenant SaaS products', 'REST and GraphQL APIs with integrations', 'Secure, tested systems built for scale'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 8h17M7 6.3h.1M9.5 6.3h.1M8 11.5l2.5 2.2L8 16M13 16h3"/></svg>,
    accent: 'orange',
  },
  {
    number: '03',
    slug: 'cloud-solutions',
    title: 'Cloud Solutions',
    description: 'Multi-cloud architecture, seamless AWS & Azure container orchestration via Kubernetes, automated disaster recovery, and continuous cloud cost optimization.',
    detailIntro: 'Build a dependable cloud foundation with the right architecture, automation, and controls to keep services available while your business and traffic grow.',
    deliverables: ['AWS and Azure architecture and migration', 'Kubernetes and container orchestration', 'Infrastructure as code and CI/CD', 'Disaster recovery, observability, and cost controls'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.3 18.5h10.3a3.9 3.9 0 0 0 .6-7.8A6.2 6.2 0 0 0 6.4 9.6a4.5 4.5 0 0 0 .9 8.9Z"/><path d="M12 12v6m-2.5-2.5L12 18l2.5-2.5"/></svg>,
  },
  {
    number: '04',
    slug: 'mobile-apps',
    title: 'Mobile Apps',
    description: 'High-fidelity cross-platform Flutter and React Native mobile applications engineered for native performance, frictionless offline sync, and real-time push services.',
    detailIntro: 'Give customers and employees a reliable mobile experience with thoughtful product design, native-feeling performance, and secure connections to your business systems.',
    deliverables: ['Flutter and React Native applications', 'iOS and Android product design and delivery', 'Offline-first data sync and push messaging', 'Analytics, release automation, and app support'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/></svg>,
  },
  {
    number: '05',
    slug: 'it-consulting',
    title: 'IT Consulting',
    description: 'Unbiased architectural audits, multi-year technological roadmapping, third-party vendor diligence, and C-level engineering leadership alignment.',
    detailIntro: 'Make clear technology decisions with senior engineering guidance grounded in your goals, existing systems, delivery constraints, and long-term operating needs.',
    deliverables: ['Architecture and application health assessments', 'Technology strategy and modernization roadmaps', 'Vendor and security diligence', 'Fractional engineering leadership and delivery reviews'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16 5-5 3 3 7-8M14 6h5v5"/><path d="M4 20h16"/></svg>,
    accent: 'orange',
  },
  {
    number: '06',
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    description: 'Legacy monolithic modernization, cross-departmental automated ETL pipelines, and zero-downtime database upgrades that eliminate technical debt.',
    detailIntro: 'Modernize core systems in practical stages, connect data across teams, and improve critical business processes without putting daily operations at risk.',
    deliverables: ['Legacy application modernization', 'Data platforms, ETL, and system integrations', 'Process automation across departments', 'Phased migration and zero-downtime releases'],
    icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6.5L20 12M4 12l2 5.5A7 7 0 0 0 18.5 15"/></svg>,
  },
];

function ServicesSection() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-inner">
        <header className="services-heading">
          <span className="services-eyebrow">WHAT WE DO</span>
          <h2 id="services-title">Technology Solutions Built Around Your<br className="services-title-break" /> Business.</h2>
          <p>From full-cycle custom engineering to elastic cloud migration, we equip forward-thinking enterprises<br className="services-copy-break" /> with tools engineered for uncompromising resilience.</p>
        </header>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card__top">
                <span className={`service-icon${service.accent ? ` service-icon--${service.accent}` : ''}`}>{service.icon}</span>
                <span className="service-number">{service.number}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href={`#service/${service.slug}`}>Explore Details <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceDetailPage({ service }) {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero" aria-labelledby="service-detail-title">
        <div className="service-detail__inner service-detail-hero__grid">
          <div className="service-detail-hero__copy">
            <a className="service-detail__back" href="#services"><span aria-hidden="true">←</span> All services</a>
            <span className="service-detail__eyebrow">WHAT WE DO · SERVICE {service.number}</span>
            <h1 id="service-detail-title">{service.title}</h1>
            <p>{service.detailIntro}</p>
            <div className="service-detail__actions">
              <a className="service-detail__primary" href="#contact">Discuss Your Project <span aria-hidden="true">→</span></a>
              <a className="service-detail__secondary" href="#services">Explore All Services</a>
            </div>
          </div>
          <aside className="service-detail__overview" aria-label={`${service.title} overview`}>
            <span className={`service-icon${service.accent ? ` service-icon--${service.accent}` : ''}`}>{service.icon}</span>
            <span className="service-detail__overview-label">BUILT AROUND YOUR BUSINESS</span>
            <h2>From a clear plan to dependable delivery.</h2>
            <p>{service.description}</p>
            <div className="service-detail__overview-foot"><i aria-hidden="true" /> Senior engineering team <span>·</span> Ongoing support</div>
          </aside>
        </div>
      </section>

      <section className="service-detail-scope" aria-labelledby="service-detail-scope-title">
        <div className="service-detail__inner">
          <header className="service-detail-section-heading">
            <span className="service-detail__eyebrow">A SPECIALIZED APPROACH</span>
            <h2 id="service-detail-scope-title">What we do in {service.title}</h2>
            <p>Every engagement is shaped around your users, systems, and business goals. Our team can support a focused initiative or take ownership from planning through launch.</p>
          </header>
          <div className="service-detail__deliverables">
            {service.deliverables.map((item, index) => (
              <article className="service-detail-deliverable" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item}</h3>
                <p>Practical engineering, clear milestones, and close collaboration with your team from discovery through delivery.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-approach" aria-labelledby="service-detail-approach-title">
        <div className="service-detail__inner service-detail-approach__inner">
          <div>
            <span className="service-detail__eyebrow">HOW WE WORK</span>
            <h2 id="service-detail-approach-title">A delivery partner from first conversation to what’s next.</h2>
          </div>
          <ol>
            <li><span>01</span><div><h3>Understand</h3><p>Align on objectives, constraints, and the people who will use the solution.</p></div></li>
            <li><span>02</span><div><h3>Plan and build</h3><p>Shape the right technical approach and deliver in visible, manageable steps.</p></div></li>
            <li><span>03</span><div><h3>Launch and improve</h3><p>Measure results, support adoption, and keep improving as needs evolve.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="service-detail-cta" aria-label="Start a service project">
        <div className="service-detail__inner service-detail-cta__inner">
          <div><span className="service-detail__eyebrow">READY TO GET STARTED?</span><h2>Let’s put {service.title.toLowerCase()} to work for you.</h2></div>
          <a className="service-detail__primary" href="#contact">Talk to Our Team <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </main>
  );
}

function findServiceFromHash() {
  const match = window.location.hash.match(/^#service\/([a-z0-9-]+)$/i);
  return match ? services.find((service) => service.slug === match[1]) || null : null;
}

const challenges = [
  {
    title: 'NEED A NEW WEBSITE?',
    description: 'Create an authoritative digital presence designed to attract, engage and convert enterprise prospects into qualified long-term clients.',
    result: 'Result: 3x Conversion Rates',
  },
  {
    title: 'NEED CUSTOM SOFTWARE?',
    description: 'Convert convoluted spreadsheets and disconnected manual processes into intuitive, cloud-synced software tools tailored to your operational model.',
    result: 'Result: 80% Less Admin Overhead',
  },
  {
    title: 'MOVING TO THE CLOUD?',
    description: 'Modernize physical or legacy servers for infinite elasticity, automated backups, and 30–40% operational infrastructure cost savings.',
    result: 'Result: 35% Cloud Cost Reduction',
  },
  {
    title: 'NEED AUTOMATION?',
    description: 'Bridge your ERP, CRM, and customer endpoints with automated data pipelines that eliminate repetitive human error and speed processing.',
    result: 'Result: 24/7 Flawless Data Sync',
  },
];

function ChallengeCard({ challenge }) {
  return (
    <article className="challenge-card">
      <div className="challenge-card__label">
        <svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="2" width="10" height="10" rx="1"/><path d="m5 9 4-4M5 5h.01M9 9h.01"/></svg>
        <span>CHALLENGE</span>
      </div>
      <h3>{challenge.title}</h3>
      <p>{challenge.description}</p>
      <div className="challenge-card__result">
        <span>{challenge.result}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="m5.5 8 1.7 1.7 3.4-3.5"/></svg>
      </div>
    </article>
  );
}

function StrategicExpansionCard() {
  return (
    <article className="challenge-card challenge-card--strategic">
      <div className="strategic-card__label">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.2 1.5 3.8 8h3.5l-.5 6.5L12.2 7H8.7l.5-5.5Z"/></svg>
        <span>STRATEGIC EXPANSION</span>
      </div>
      <h3>BUSINESS GROWING RAPIDLY?</h3>
      <p>Build bulletproof, modular infrastructure capable of handling 100x traffic surges without latency, bottlenecks, or unexpected cloud crashes during peak business quarters.</p>
      <div className="strategic-card__footer">
        <span>Result: Zero Bottlenecks At Massive Scale</span>
        <a href="#contact">Engineer Scale Now <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function ChallengesSection() {
  return (
    <section className="challenges-section" aria-labelledby="challenges-title">
      <div className="challenges-inner">
        <header className="challenges-heading">
          <span className="challenges-eyebrow">DIRECT VALUE RESOLUTION</span>
          <h2 id="challenges-title">Technology Challenges. Solved.</h2>
          <p>We don't just provide technology. We solve the structural business friction holding your organization<br className="challenges-copy-break" /> back from compounding scale.</p>
        </header>
        <div className="challenges-grid">
          {challenges.map((challenge) => <ChallengeCard challenge={challenge} key={challenge.title} />)}
          <StrategicExpansionCard />
        </div>
      </div>
    </section>
  );
}

const technologyStacks = [
  {
    title: 'Frontend',
    description: 'Reactive, pixel-perfect user interfaces with ultra-fast initial renders.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    status: 'SSR / Static Optimized',
    accent: 'cyan',
    icon: <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="10" rx="1.5"/><path d="M7 16.5h6M10 13.5v3M5.5 6.5h9"/></svg>,
  },
  {
    title: 'Backend & APIs',
    description: 'Fault-tolerant distributed microservices and low-latency API pipelines.',
    tags: ['Node.js', 'Python', 'Django', 'Go / Golang', 'PHP Laravel'],
    status: 'REST & GraphQL Ready',
    accent: 'orange',
    icon: <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3.5" width="14" height="5.5" rx="1"/><rect x="3" y="11" width="14" height="5.5" rx="1"/><path d="M6 6.2h.1M9 6.2h5M6 13.8h.1M9 13.8h5"/></svg>,
  },
  {
    title: 'Cloud & DevOps',
    description: 'Infrastructure as Code (IaC) with automated multi-environment pipelines.',
    tags: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes'],
    status: 'Zero-Downtime CI/CD',
    accent: 'cyan',
    icon: <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.4 15.5h9.1a3.4 3.4 0 0 0 .5-6.8 5.3 5.3 0 0 0-10.1.1 3.4 3.4 0 0 0 .5 6.7Z"/><path d="m7.5 10.5 2.5-2.3 2.5 2.3M10 8.4v5"/></svg>,
  },
  {
    title: 'Mobile & Data',
    description: 'High-throughput persistence, analytical caches, and fluid mobile runtimes.',
    tags: ['Flutter', 'React Native', 'PostgreSQL', 'MongoDB', 'Redis'],
    status: 'ACID Compliant & Cached',
    accent: 'orange',
    icon: <svg viewBox="0 0 20 20" aria-hidden="true"><ellipse cx="10" cy="4.5" rx="6.5" ry="2.5"/><path d="M3.5 4.5v10c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-10M3.5 9.5C3.5 10.9 6.4 12 10 12s6.5-1.1 6.5-2.5"/></svg>,
  },
];

function TechnologyCard({ stack }) {
  return (
    <article className={`technology-card technology-card--${stack.accent}`}>
      <span className="technology-card__icon">{stack.icon}</span>
      <h3>{stack.title}</h3>
      <p>{stack.description}</p>
      <div className="technology-card__tags" aria-label={`${stack.title} technologies`}>
        {stack.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <div className="technology-card__status"><i aria-hidden="true" />{stack.status}</div>
    </article>
  );
}

function TechnologyFoundationSection() {
  return (
    <section className="technology-foundation" aria-labelledby="technology-foundation-title">
      <div className="technology-foundation__inner">
        <header className="technology-foundation__heading">
          <span className="technology-foundation__eyebrow">OUR TECH FOUNDATION</span>
          <h2 id="technology-foundation-title">Technology That Powers Possibility.</h2>
          <p>We build on enterprise-grade, battle-tested modern technology stacks engineered for performance,<br className="technology-foundation__break" /> long-term maintainability, and impenetrable security.</p>
        </header>
        <div className="technology-foundation__grid">
          {technologyStacks.map((stack) => <TechnologyCard stack={stack} key={stack.title} />)}
        </div>
      </div>
    </section>
  );
}

const processStages = [
  {
    number: '01', title: 'DISCOVER',
    description: 'In-depth technical audits, stakeholder mapping, and scope alignment.',
    label: 'Audit Stage', accent: 'blue',
    icon: <><circle cx="10.8" cy="10.8" r="5.8"/><path d="m15.2 15.2 4.3 4.3"/></>,
  },
  {
    number: '02', title: 'STRATEGIZE',
    description: 'Cloud architecture blueprints, database modeling, and milestone schedules.',
    label: 'Roadmap', accent: 'blue',
    icon: <><path d="M4 5.5 10 3l6 2.5L10 8 4 5.5Z"/><path d="m4 9.5 6 2.5 6-2.5M4 13.5l6 2.5 6-2.5"/></>,
  },
  {
    number: '03', title: 'DESIGN',
    description: 'High-conversion UX design, design tokens, and clickable interactive prototypes.',
    label: 'UX Systems', accent: 'blue',
    icon: <><path d="M12 3.5 14 6l3-.2-.2 3 2.2 2-2.2 2 .2 3-3-.2-2 2.4-2-2.4-3 .2.2-3-2.2-2 2.2-2-.2-3 3 .2 2-2.5Z"/><circle cx="12" cy="10.8" r="2.6"/></>,
  },
  {
    number: '04', title: 'DEVELOP',
    description: 'Rigorous agile sprints, automated test coverage, and code reviews.',
    label: 'Sprint Execution', accent: 'orange',
    icon: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></>,
  },
  {
    number: '05', title: 'LAUNCH',
    description: 'CI/CD deployment, zero-downtime cutover, and live telemetry validation.',
    label: 'Production Deploy', accent: 'blue',
    icon: <><path d="M14.5 4.5c2.4-1.1 4.2-1 4.2-1s.1 1.8-1 4.2c-1.3 2.8-4 5.4-7.1 6.8L8 12l-2.5-2.5c1.4-3.1 4-5.8 7-7.1Z"/><path d="m8 12-3 .2-2 2 4 .8M12 16l-.2 3-2 2-.8-4M14.8 7.2h.01"/><circle cx="14.8" cy="7.2" r="1.6"/></>,
  },
  {
    number: '06', title: 'SUPPORT',
    description: 'Contractual SLAs, 24/7 incident monitoring, and continuous scaling.',
    label: 'SLA Guarantees', accent: 'blue',
    icon: <><path d="M12 3 19 6v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3Z"/><path d="m8.7 11.8 2.2 2.2 4.5-4.7"/></>,
  },
];

function ProcessStageCard({ stage }) {
  return (
    <article className={`process-stage${stage.accent === 'orange' ? ' process-stage--orange' : ''}`}>
      <span className="process-stage__number">{stage.number}</span>
      <h3>{stage.title}</h3>
      <p>{stage.description}</p>
      <div className="process-stage__label">
        <svg viewBox="0 0 24 24" aria-hidden="true">{stage.icon}</svg>
        <span>{stage.label}</span>
      </div>
    </article>
  );
}

function DevelopmentProcessSection() {
  return (
    <section className="development-process" aria-labelledby="development-process-title">
      <div className="development-process__inner">
        <header className="development-process__heading">
          <span className="development-process__eyebrow">HOW WE DELIVER</span>
          <h2 id="development-process-title">From Idea to Impact.</h2>
          <p>Our proven six-stage development framework ensures zero surprises, complete transparent velocity,<br className="development-process__break" /> and enterprise deliverables.</p>
        </header>
        <div className="development-process__grid">
          {processStages.map((stage) => <ProcessStageCard stage={stage} key={stage.number} />)}
        </div>
      </div>
    </section>
  );
}

const caseStudies = [
  {
    category: 'Enterprise Logistics',
    image: '/case-studies/fleet-operations.webp',
    imageAlt: 'Operations team monitoring fleet routes and telemetry dashboards in a control room',
    technologies: ['AWS ECS', 'React', 'Node.js'],
    title: 'Freight & Fleet Telemetry Portal',
    description: 'Architected an elastic telemetry hub handling 2M+ daily GPS signals, cutting fleet route dispatch delays by 42% across North American freight lines.',
    href: '#contact',
  },
  {
    category: 'FinTech SaaS',
    image: '/case-studies/fintech-dashboard.webp',
    imageAlt: 'Finance professional reviewing cash flow and transaction dashboards at a desk',
    technologies: ['Python', 'Next.js', 'PostgreSQL'],
    title: 'Automated Cash Flow & Invoicing Suite',
    description: 'Engineered SOC2-compliant multi-entity invoicing infrastructure processing $180M+ annually with real-time audit logs and zero downtime.',
    href: '#contact',
  },
  {
    category: 'Mobile & Commerce',
    image: '/case-studies/warehouse-inventory.webp',
    imageAlt: 'Warehouse employee scanning inventory between organized retail distribution shelves',
    technologies: ['Flutter', 'Laravel', 'Redis'],
    title: 'Omnichannel Stock Synchronization Engine',
    description: 'Delivered an offline-first mobile sync tool across 120+ retail store locations, preventing inventory overselling during Black Friday peaks.',
    href: '#contact',
  },
];

function CaseStudyCard({ study }) {
  return (
    <article className="case-study-card">
      <div className="case-study-card__image-wrap">
        <img src={study.image} alt={study.imageAlt} loading="lazy" />
        <span className="case-study-card__category">{study.category}</span>
      </div>
      <div className="case-study-card__content">
        <div className="case-study-card__tags" aria-label={`${study.title} technologies`}>
          {study.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <h3>{study.title}</h3>
        <p>{study.description}</p>
        <a href={study.href}>View Case Study <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function PortfolioSection() {
  return (
    <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="portfolio-section__inner">
        <header className="portfolio-section__heading">
          <div className="portfolio-section__intro">
            <span className="portfolio-section__eyebrow">PORTFOLIO EXCELLENCE</span>
            <h2 id="portfolio-title">Solutions We've Built.</h2>
            <p>Real enterprise transformations engineered to withstand mission-critical<br className="portfolio-section__break" /> scale, regulatory mandates, and high-volume transactions.</p>
          </div>
          <a className="portfolio-section__cta" href="#contact">Schedule Case Study Walkthrough <span aria-hidden="true">→</span></a>
        </header>
        <div className="portfolio-section__grid">
          {caseStudies.map((study) => <CaseStudyCard study={study} key={study.category} />)}
        </div>
      </div>
    </section>
  );
}

const industries = [
  {
    title: 'Retail & eCommerce',
    description: 'High-throughput checkouts, omnichannel loyalty, and headless storefronts.',
    accent: 'blue',
    icon: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2M9 12v.01M15 12v.01"/></>,
  },
  {
    title: 'Healthcare',
    description: 'HIPAA-ready patient portals, EHR integrations, and encrypted tele-health.',
    accent: 'orange',
    icon: <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 7v10M7 12h10"/></>,
  },
  {
    title: 'Finance & Banking',
    description: 'Fintech automation, PCI-DSS compliance, and real-time ledger settlement.',
    accent: 'blue',
    icon: <><path d="m3 8 9-5 9 5H3ZM5 10v7M9 10v7M15 10v7M19 10v7M3 20h18M4 17h16"/></>,
  },
  {
    title: 'Education & EdTech',
    description: 'Scalable LMS portals, interactive live virtual classrooms, and assessment tools.',
    accent: 'blue',
    icon: <><path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6.5 11.2v5.2c3.3 2.4 7.7 2.4 11 0v-5.2M21.5 9v6"/></>,
  },
  {
    title: 'Manufacturing',
    description: 'Shop-floor telemetry, IoT sensory processing, and ERP data bridges.',
    accent: 'blue',
    icon: <><path d="M4 20V9l5 3V8l5 3V5l6 3v12H4Z"/><path d="M8 16v1M12 16v1M16 16v1"/></>,
  },
  {
    title: 'Logistics & Fleet',
    description: 'Dynamic route optimization, geofencing, and automated freight paperwork.',
    accent: 'orange',
    icon: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></>,
  },
  {
    title: 'Hospitality',
    description: 'Mobile guest check-in, dynamic rate engines, and centralized concierge PMS.',
    accent: 'blue',
    icon: <><path d="M3 19V6M3 15h18v4M6 15v-5h5a4 4 0 0 1 4 4v1M15 10h3a3 3 0 0 1 3 3v2"/><circle cx="7.5" cy="8" r="1.5"/></>,
  },
  {
    title: 'Professional Services',
    description: 'Confidential client vaults, billing engines, and collaborative intranets.',
    accent: 'blue',
    icon: <><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/></>,
  },
];

function IndustryCard({ industry }) {
  return (
    <article className="industry-card">
      <span className={`industry-card__icon industry-card__icon--${industry.accent}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{industry.icon}</svg>
      </span>
      <h3>{industry.title}</h3>
      <p>{industry.description}</p>
    </article>
  );
}

function IndustriesSection() {
  return (
    <section className="industries-section" id="industries" aria-labelledby="industries-title">
      <div className="industries-section__inner">
        <header className="industries-section__heading">
          <span className="industries-section__eyebrow">DOMAIN MASTERY</span>
          <h2 id="industries-title">Technology Across Industries.</h2>
          <p>Deep vertical expertise ensures your architecture meets strict sector compliance, operational<br className="industries-section__break" /> nuances, and customer expectations.</p>
        </header>
        <div className="industries-section__grid">
          {industries.map((industry) => <IndustryCard industry={industry} key={industry.title} />)}
        </div>
      </div>
    </section>
  );
}

function EngineeringCollaborationCTA() {
  return (
    <section className="collaboration-cta" aria-labelledby="collaboration-cta-title">
      <div className="collaboration-cta__panel">
        <div className="collaboration-cta__orbits" aria-hidden="true">
          <span className="collaboration-cta__orbit collaboration-cta__orbit--solid" />
          <span className="collaboration-cta__orbit collaboration-cta__orbit--outer" />
          <span className="collaboration-cta__orbit collaboration-cta__orbit--inner" />
        </div>
        <div className="collaboration-cta__content">
          <span className="collaboration-cta__eyebrow">ENGINEERING COLLABORATION</span>
          <h2 id="collaboration-cta-title">Have an Idea? Let’s Build It Together.</h2>
          <p>Tell us what you're trying to build, improve or automate. Our senior engineering team will evaluate your needs and prepare a customized implementation plan with exact milestones.</p>
          <div className="collaboration-cta__actions">
            <a className="collaboration-cta__primary" href="#contact">Start Your Project <span aria-hidden="true">→</span></a>
            <a className="collaboration-cta__whatsapp" href={whatsappUrl}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3.5h14v10H9l-4.5 3v-3H3v-10Z"/><path d="M7 7.5h6M7 10h4"/></svg>
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const contactDetails = [
  {
    label: 'OFFICIAL INQUIRIES', value: 'svmitsolutions26@gmail.com', href: 'mailto:svmitsolutions26@gmail.com',
    icon: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  },
  {
    label: 'PHONE / WHATSAPP', value: '+91 95985 48727', href: 'tel:+919598548727',
    icon: <><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z"/></>,
  },
  {
    label: 'PHONE LINE 2', value: '+91 93158 78702', href: 'tel:+919315878702',
    icon: <><path d="M4 4h16v12H9l-5 4V4Z"/><path d="M8 9h8M8 12h5"/></>,
  },
  {
    label: 'DELIVERY SCOPE', value: 'Global Distributed Engineering Teams',
    icon: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  },
];

const inquiryServices = [
  'Web Development',
  'Custom Software',
  'Cloud Solutions',
  'Mobile Apps',
  'IT Consulting',
  'Digital Transformation',
  'AI & Automation',
  'Other',
];

function ContactInfoRow({ item }) {
  return (
    <div className="contact-info-row">
      <span className="contact-info-row__icon"><svg viewBox="0 0 24 24" aria-hidden="true">{item.icon}</svg></span>
      <div className="contact-info-row__copy">
        <span className="contact-info-row__label">{item.label}</span>
        {item.href ? <a href={item.href}>{item.value}</a> : <span className="contact-info-row__value">{item.value}</span>}
      </div>
    </div>
  );
}

function FormField({ id, label, children, fullWidth = false }) {
  return <div className={`contact-form__field${fullWidth ? ' contact-form__field--full' : ''}`}><label htmlFor={id}>{label}</label>{children}</div>;
}

function ContactInfoCard() {
  return (
    <aside className="contact-info-card" aria-labelledby="contact-info-title">
      <span className="contact-section__eyebrow">DIRECT ACCESS</span>
      <h2 id="contact-info-title">Let’s Connect Directly.</h2>
      <p className="contact-info-card__intro">Speak immediately with our senior enterprise technical team. No sales representatives, no endless triage.</p>
      <div className="contact-info-card__rows">
        {contactDetails.map((item) => <ContactInfoRow item={item} key={item.label} />)}
      </div>
      <div className="contact-info-card__notice"><i aria-hidden="true" /><span>Guaranteed executive technical response within <strong>24 hours.</strong></span></div>
    </aside>
  );
}

function ProjectInquiryForm() {
  const [notice, setNotice] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setNotice('Submission integration is not connected yet. Please email svmitsolutions26@gmail.com to send your enquiry.');
  }

  return (
    <div className="contact-form-card">
      <form className="contact-form" onSubmit={handleSubmit} onChange={() => notice && setNotice('')}>
        <div className="contact-form__grid">
          <FormField id="contact-name" label="Full Name *">
            <input id="contact-name" name="name" type="text" placeholder="Alex Mercer" autoComplete="name" required />
          </FormField>
          <FormField id="contact-email" label="Business Email *">
            <input id="contact-email" name="email" type="email" placeholder="alex@company.com" autoComplete="email" required />
          </FormField>
          <FormField id="contact-phone" label="Phone / WhatsApp">
            <input id="contact-phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" autoComplete="tel" />
          </FormField>
          <FormField id="contact-company" label="Company / Organization">
            <input id="contact-company" name="company" type="text" placeholder="Acme Global Inc." autoComplete="organization" />
          </FormField>
          <FormField id="contact-service" label="Service Required *" fullWidth>
            <select id="contact-service" name="service" defaultValue="" required>
              <option value="" disabled>Select Primary Area of Engagement</option>
              {inquiryServices.map((service) => <option value={service} key={service}>{service}</option>)}
            </select>
          </FormField>
          <FormField id="contact-brief" label="Project Brief & Objectives *" fullWidth>
            <textarea id="contact-brief" name="brief" placeholder="Describe your technical roadmap, user volume, timeline expectations, or current bottlenecks..." required />
          </FormField>
        </div>
        <button className="contact-form__submit" type="submit">Send Project Enquiry <span aria-hidden="true">▷</span></button>
        {notice && <p className="contact-form__notice" role="status" aria-live="polite">{notice}</p>}
      </form>
    </div>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-label="Contact SVM IT Solutions">
      <div className="contact-section__inner">
        <ContactInfoCard />
        <ProjectInquiryForm />
      </div>
    </section>
  );
}

const footerCompanyLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Case Studies', href: '#portfolio' },
  { label: 'Client Domains', href: '#industries' },
  { label: 'Careers', href: '#contact' },
];

const footerServiceLinks = [
  ...services.map((service) => ({ label: service.title, href: `#service/${service.slug}` })),
];

function FooterLinkColumn({ title, links }) {
  return (
    <nav className="site-footer__link-column" aria-label={`${title} links`}>
      <h2>{title}</h2>
      <ul>{links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
    </nav>
  );
}

function FooterContact() {
  return (
    <div className="site-footer__contact">
      <h2>Contact &amp; Global Reach</h2>
      <ul>
        <li><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="1.5"/><path d="m3.5 5.5 6.5 5 6.5-5"/></svg><a href="mailto:svmitsolutions26@gmail.com">svmitsolutions26@gmail.com</a></li>
        <li><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 2.5H3.5a1 1 0 0 0-1 1c0 8.1 6.5 14.6 14.6 14.6a1 1 0 0 0 1-1v-2.5l-4-1.6-1.7 1.7a11 11 0 0 1-6.5-6.5l1.7-1.7L6 2.5Z"/></svg><a href="tel:+919598548727">+91 95985 48727</a></li>
        <li><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 2.5H3.5a1 1 0 0 0-1 1c0 8.1 6.5 14.6 14.6 14.6a1 1 0 0 0 1-1v-2.5l-4-1.6-1.7 1.7a11 11 0 0 1-6.5-6.5l1.7-1.7L6 2.5Z"/></svg><a href="tel:+919315878702">+91 93158 78702</a></li>
        <li className="site-footer__reach"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.7 10h14.6M10 2.5a12 12 0 0 1 0 15M10 2.5a12 12 0 0 0 0 15"/></svg><span>Global Distributed Engineering Teams across North America, EMEA &amp; APAC</span></li>
      </ul>
    </div>
  );
}

function WhatsAppConnectButton() {
  const [contactVisible, setContactVisible] = React.useState(false);

  React.useEffect(() => {
    const contactSection = document.getElementById('contact');
    if (!contactSection || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  return (
    <a className={`whatsapp-float${contactVisible ? ' whatsapp-float--hidden' : ''}`} href={whatsappUrl} aria-label="Connect with SVM IT Solutions on WhatsApp">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3.5h14v10H9l-4.5 3v-3H3v-10Z"/><path d="M7 7.5h6M7 10h4"/></svg>
      <span>WhatsApp Connect</span>
      <i aria-hidden="true" />
    </a>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__columns">
          <div className="site-footer__brand-column">
            <img className="site-footer__logo" src="/svm-it-solutions-logo.png" alt="SVM IT Solutions" loading="lazy" />
            <p>Next-generation enterprise IT engineering, resilient multi-cloud architecture, and full-spectrum digital transformation consulting.</p>
            <span className="site-footer__badge"><i aria-hidden="true" />Global Reach Verified</span>
          </div>
          <FooterLinkColumn title="Company" links={footerCompanyLinks} />
          <FooterLinkColumn title="Services" links={footerServiceLinks} />
          <FooterContact />
        </div>
        <div className="site-footer__legal">
          <span>© 2026 SVM IT Solutions. All Rights Reserved.</span>
          <div><span>Privacy Policy</span><span>Terms of Service</span></div>
        </div>
      </div>
      <WhatsAppConnectButton />
    </footer>
  );
}

function isAdminRoute() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || hash === '#admin' || hash === '#hr-portal';
}

function App() {
  const [activeService, setActiveService] = React.useState(findServiceFromHash);
  const [isHrPortal, setIsHrPortal] = React.useState(isAdminRoute);
  const [consultationOpen, setConsultationOpen] = React.useState(false);

  React.useEffect(() => {
    const syncRoute = () => {
      setIsHrPortal(isAdminRoute());
      setActiveService(findServiceFromHash());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  React.useEffect(() => {
    if (isHrPortal) {
      document.title = 'Admin HR Portal | SVM IT Solutions';
      window.scrollTo(0, 0);
      return;
    }
    if (activeService) {
      document.title = `${activeService.title} | SVM IT Solutions`;
      window.scrollTo(0, 0);
      return;
    }
    document.title = 'SVM IT Solutions — Technology That Moves Your Business';
    const targetId = window.location.hash.slice(1);
    if (targetId) window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
  }, [activeService, isHrPortal]);

  if (isHrPortal) {
    return <AdminAuth />;
  }

  return <><LoadingScreen /><Header servicePage={Boolean(activeService)} onConsultationClick={() => setConsultationOpen(true)} />{activeService ? <ServiceDetailPage service={activeService} /> : <><HeroSection /><AboutSection /><FeatureCards /><ServicesSection /><ChallengesSection /><TechnologyFoundationSection /><DevelopmentProcessSection /><IndustriesSection /><PortfolioSection /><EngineeringCollaborationCTA /><ContactSection /><div className="page-anchors" aria-hidden="true"><span id="solutions"/><span id="projects"/></div></>}<SiteFooter />{consultationOpen && <ConsultationModal onClose={() => setConsultationOpen(false)} />}</>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
