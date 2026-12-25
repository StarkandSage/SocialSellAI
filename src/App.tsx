import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  House,
  Info,
  PanelsTopLeft,
  Mail,
  Menu,
  X,
  Sparkles,
  BrainCircuit,
  Workflow,
  MessagesSquare,
  ShoppingBag,
  Store,
  Globe2,
  PenTool,
  Database,
  Camera,
  ShieldCheck,
} from "lucide-react";
import SocialSellLanding from "./SocialSellLanding";

const services = [
  {
    id: "website-design",
    icon: Globe2,
    number: "01",
    title: "Website Design & Development",
    serviceValue: "Website Development",
    headline: "Your Business Deserves a Better Digital Presence.",
    text: "We design and build modern, responsive websites that help businesses showcase their services, reach more customers and grow their online presence.",
    items: ["Business websites", "E-commerce websites", "Landing pages", "Website redesign", "Responsive mobile-friendly websites"],
    cta: "Explore Website Solutions",
  },
  {
    id: "content-creation",
    icon: PenTool,
    number: "02",
    title: "Content Creation",
    serviceValue: "Content Creation",
    headline: "Create Content That Gets Your Business Noticed.",
    text: "We help businesses create engaging digital content using creative thinking and AI-powered tools. From social media posts to promotional videos, we help brands communicate better and stay visible online.",
    items: ["Social media creatives", "Promotional videos", "AI-generated videos", "Product visuals", "Marketing content"],
    cta: "Explore Content Solutions",
  },
  {
    id: "process-automation",
    icon: Workflow,
    number: "03",
    title: "AI-Powered Process Automation",
    serviceValue: "AI Process Automation",
    headline: "Spend Less Time on Repetitive Work.",
    text: "Every business has repetitive tasks that consume valuable time. We help identify those tasks and automate workflows using AI and intelligent technology, allowing your team to focus on more important work.",
    items: ["Customer enquiry automation", "Document processing", "Reporting automation", "Workflow automation", "Business communication automation", "Custom AI assistants"],
    cta: "Explore Automation Solutions",
  },
  {
    id: "data-cataloguing",
    icon: Database,
    number: "04",
    title: "AI-Powered Data Cataloguing",
    serviceValue: "AI Data Cataloguing",
    targetAudience: "For retailers, distributors, manufacturers and teams managing large product catalogues.",
    headline: "Turn Unorganised Product Data into Structured Information.",
    text: "Managing product information across spreadsheets, photographs and documents can be time-consuming. We use AI-powered solutions to help businesses organise, classify and structure product information into usable digital catalogues.",
    items: ["Product data extraction", "Product classification", "Attribute identification", "Image-based product identification", "Structured catalogue creation", "Data standardisation"],
    cta: "Explore Data Solutions",
  },
];

const businessProblems = [
  "Still managing customer enquiries manually?",
  "Spending too much time creating product catalogues?",
  "Managing your business without a proper website?",
  "Struggling to keep your social media active?",
  "Repeating the same administrative tasks every day?",
  "Losing potential customers because enquiries go unanswered?",
];

const portfolioDemos = [
  { category: "Website Development", title: "Retail website concept", description: "A demonstration of how a clear, mobile-friendly storefront can present products and guide customer enquiries.", image: "/images/portfolio-website.jpg", imageAlt: "A welcoming independent clothing boutique with curated garments and sage-green detailing." },
  { category: "AI Automation", title: "Enquiry workflow concept", description: "An illustrative workflow showing how incoming questions can be organised for a team to respond.", image: "/images/portfolio-automation.jpg", imageAlt: "A glowing business workflow illustration connecting documents, people, automation, AI and growth." },
  { category: "Content Creation", title: "Product campaign concept", description: "Sample creative direction for presenting a product across social channels.", image: "/images/portfolio-content.jpg", imageAlt: "A teal and coral Indian silk saree styled for a refined product campaign." },
  { category: "Data Cataloguing", title: "Structured catalogue concept", description: "An illustrative product record with standardised descriptions and attributes.", image: "/images/portfolio-catalogue.jpg", imageAlt: "An overhead arrangement of textile samples and accessories beside a digital product catalogue." },
];

const productCapabilities = [
  { number: "01", icon: Camera, title: "AI Catalogue Manager", text: "Turn product photographs into structured digital catalogues with AI-assisted product information." },
  { number: "02", icon: MessagesSquare, title: "AI Sales Assistant", text: "Help customers discover products, find relevant catalogue items and get answers to common enquiries." },
  { number: "03", icon: Workflow, title: "Social Commerce Management", text: "Bring product information, customer conversations and order workflows into a more organised selling experience across supported social channels." },
  { number: "04", icon: ShieldCheck, title: "COD & RTO Protection", text: "Support customer verification and order-risk workflows to help teams make more informed decisions before dispatch." },
];

const configuredFormId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? "";
const FORMSPREE_FORM_ID = /^(your_form_id|\[.+\])$/i.test(configuredFormId) ? "" : configuredFormId;

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [demoPrompt, setDemoPrompt] = useState("Hi, do you have this kurti in blue?");
  const [demoReply, setDemoReply] = useState("Yes! Let me help you find the available blue options.");
  const [heroFocus, setHeroFocus] = useState("AI that works for people");
  const [selectedService, setSelectedService] = useState(() => new URLSearchParams(window.location.search).get("service") ?? "");

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (requestedService) setSelectedService(requestedService);
    if (window.location.hash) {
      window.setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 80);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".intro, .solutions-heading, .service-card, .product-layout, .product-capabilities article, .why-heading, .why-grid article, .vision-content, .contact-copy, .form-wrap, .portfolio-card, .problems-heading, .problem-card").forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      let current = "home";
      ["about", "solutions", "products", "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 170) current = id;
      });
      setActiveSection((previous) => previous === current ? previous : current);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
    setSolutionsOpen(false);
  }

  return (
    <>
      <header className="header">
        <a
          className="brand"
          href="#home"
          aria-label="Stark and Sage home"
          onClick={closeMenu}
        >
          <span className="brand-name">
            STARK <i>&</i> SAGE<small>SOLUTIONS</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          <a className="nav-link nav-icon-link" href="#home" onClick={closeMenu}><House className="nav-item-icon" aria-hidden="true" />Home</a>
            <a className={`nav-link nav-icon-link ${activeSection === "about" ? "active" : ""}`} aria-current={activeSection === "about" ? "location" : undefined} href="#about" onClick={closeMenu}>
            <Info className="nav-item-icon" aria-hidden="true" />About Us
          </a>
          <div className={`nav-dropdown ${solutionsOpen ? "is-open" : ""}`} onKeyDown={(event) => { if (event.key === "Escape") { setSolutionsOpen(false); } }}>
            <button
              className={`nav-link nav-dropdown-toggle ${activeSection === "solutions" ? "active" : ""}`}
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls="solutions-menu"
              onClick={() => setSolutionsOpen((open) => !open)}
            >
              <PanelsTopLeft className="nav-item-icon" aria-hidden="true" />Solutions <ChevronDown className="nav-chevron" size={14} aria-hidden="true" />
            </button>
            {solutionsOpen && <div className="solutions-menu" id="solutions-menu">
              <a href="#solutions" onClick={closeMenu}>All Solutions</a>
              {services.map((service) => <a key={service.id} href={`#${service.id}`} onClick={closeMenu}>{service.title}</a>)}
            </div>}
          </div>
          <a className={`nav-link nav-icon-link nav-product-link ${activeSection === "products" ? "active" : ""}`} aria-current={activeSection === "products" ? "location" : undefined} href="/socialsell-ai" onClick={closeMenu}>
            <ShoppingBag className="nav-item-icon" aria-hidden="true" />SocialSell AI
          </a>
          <a className={`nav-cta ${activeSection === "contact" ? "active" : ""}`} aria-current={activeSection === "contact" ? "location" : undefined} href="#contact" onClick={closeMenu}>
            <Mail className="nav-item-icon" aria-hidden="true" />Contact <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> STARK & SAGE SOLUTIONS
            </div>
            <h1>
              Building Smarter<br />
              Businesses with <em>AI.</em>
            </h1>
            <p className="hero-text">
              We help businesses simplify operations, improve customer experiences and unlock new growth opportunities through websites, intelligent automation, creative content and practical AI solutions.
            </p>
            <p className="hero-supporting">
              We combine artificial intelligence, intelligent automation and
              thoughtful product engineering to solve real-world business
              challenges.
            </p>
            <div className="hero-actions">
              <a href="#solutions" className="button button-dark">
                Explore Our Solutions <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="text-link">
                Let’s Talk <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-label="Explore our areas of focus">
            <div className="hero-graphic">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-orbit orbit-three" />
              <svg className="hero-flow" viewBox="0 0 800 380" preserveAspectRatio="none" aria-hidden="true">
                <path className="flow-path flow-path-one" d="M175 74 C245 88 320 135 400 190" />
                <path className="flow-path flow-path-two" d="M685 156 C600 150 505 168 400 190" />
                <path className="flow-path flow-path-three" d="M270 280 C315 250 355 215 400 190" />
                <circle className="flow-dot" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M175 74 C245 88 320 135 400 190" /></circle>
                <circle className="flow-dot flow-dot-two" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M685 156 C600 150 505 168 400 190" /></circle>
                <circle className="flow-dot flow-dot-three" r="5"><animateMotion dur="3s" repeatCount="indefinite" path="M270 280 C315 250 355 215 400 190" /></circle>
              </svg>
              <span className="flow-hub" aria-hidden="true" />
              <div className="art-node node-a">
                <BrainCircuit size={17} aria-hidden="true" />
              </div>
              <div className="art-node node-b">
                <Workflow size={16} aria-hidden="true" />
              </div>
              <div className="art-node node-c">
                <MessagesSquare size={16} aria-hidden="true" />
              </div>
              <div className="hero-focuses" aria-label="Choose a focus">
                {["Smarter workflows", "AI that works for people", "Better conversations"].map((focus) => <button className={heroFocus === focus ? "active" : ""} key={focus} onClick={() => setHeroFocus(focus)} aria-pressed={heroFocus === focus}>{focus}</button>)}
              </div>
              <span className="art-caption">
                TECHNOLOGY WITH PURPOSE <i>✳</i>
              </span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label">
            ABOUT US
          </div>
          <div className="intro-content">
            <h2>
              Technology with Purpose. <em>Innovation with Impact.</em>
            </h2>
            <div className="intro-copy">
              <p>Stark & Sage Solutions is focused on making technology more practical and accessible for businesses.</p>
              <p>We combine website development, creative content, artificial intelligence and intelligent automation to help businesses solve everyday challenges and discover new opportunities.</p>
              <p>Our approach is simple: understand the problem, build the right solution and create meaningful impact.</p>
            </div>
          </div>
        </section>

        <section className="solutions" id="solutions">
          <div className="section-wrap solutions-inner">
            <div className="solutions-heading">
              <div>
                <div className="section-label light-label">
                  WHAT WE DO
                </div>
                <h2>
                  Practical technology.
                  <br />
                  Meaningful <em>impact.</em>
                </h2>
              </div>
              <p>
                We bring thoughtful engineering and emerging technology to
                real business needs.
              </p>
            </div>
            <div className="service-list">
              {services.map(({ id, icon: Icon, number, title, serviceValue, headline, text, items, targetAudience, cta }) => (
                <article className="service-card" id={id} key={number}>
                  <span className="service-number">{number}</span>
                  <div className="service-icon">
                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <h4>{headline}</h4>
                  <p>{text}</p>
                  {targetAudience && <p className="service-target">{targetAudience}</p>}
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  <a className="service-cta" href="#contact" onClick={() => setSelectedService(serviceValue)}>{cta}<ArrowUpRight size={15} aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <div className="solutions-note">
              <span className="note-star">✳</span>
              <span>
                Start with the task. Build what helps.
              </span>
              <a href="#contact">
                Tell Us Your Business Challenge <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="product section-wrap" id="products">
          <div className="section-label">
            OUR FLAGSHIP PRODUCT
          </div>
          <div className="product-layout">
            <div className="product-copy">
              <div className="product-kicker">
                <ShoppingBag size={15} aria-hidden="true" /> OUR FLAGSHIP PRODUCT
              </div>
              <h2>
                Turn Social Media Conversations <em>into Sales.</em>
              </h2>
              <p className="product-lead">
                Product details and customer conversations, in one workflow.
              </p>
              <p>
                Selling through Instagram and WhatsApp can mean searching for product details, answering repeat questions and manually noting orders. SocialSell AI is designed to bring product catalogues, customer conversations and order workflows into a more organised experience.
              </p>
              <a className="button button-outline" href="/socialsell-ai">
                Explore SocialSell AI <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link product-demo-cta" href="#contact" onClick={() => setSelectedService("SocialSell AI")}>
                Request a Demo <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="product-visual">
              <div className="visual-top">
                <span className="live-dot" /> SOCIALSELL AI{" "}
                <span className="visual-menu">•••</span>
              </div>
              <span className="demo-label">ILLUSTRATIVE DEMO</span>
              <div className="chat-card customer">
                <div className="avatar avatar-customer">P</div>
                <div>
                  <small>ILLUSTRATIVE CUSTOMER · BOUTIQUE</small>
                  <p>{demoPrompt}</p>
                </div>
                <span className="chat-time">10:42</span>
              </div>
              <div className="chat-card assistant">
                <div className="avatar avatar-assistant">✳</div>
                <div>
                  <small>SOCIALSELL AI</small>
                  <p aria-live="polite">{demoReply}</p>
                  <div className="product-chips">
                    <button onClick={() => { setDemoPrompt("Can you show me the designs?"); setDemoReply("Here are a few options from our illustrative collection. Which would you like to know more about?"); }}>Show designs</button>
                    <button onClick={() => { setDemoPrompt("I like the second one. What's the price?"); setDemoReply("Here are the product details. Would you like to continue with an order?"); }}>Ask about price</button>
                  </div>
                </div>
              </div>
              <div className="visual-footer">
                <span>✦</span> A better conversation starts here
              </div>
              <div className="visual-stamp">
                SOCIAL
                <br />
                MEETS
                <br />
                <em>SMART</em>
              </div>
            </div>
          </div>
          <div className="product-capabilities">
            {productCapabilities.map(({ number, icon: Icon, title, text }) => (
              <article key={number}>
                <div className="capability-card-top"><span>{number}</span><div className="capability-icon"><Icon size={20} strokeWidth={1.6} aria-hidden="true" /></div></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="product-audience">
            <div className="audience-title">
              <Store size={17} aria-hidden="true" /> MADE FOR INDEPENDENT RETAIL
            </div>
            <div className="audience-tags">
              <span>Saree & ethnic wear</span>
              <span>Boutiques & fashion</span>
              <span>Jewellery</span>
              <span>Footwear & lifestyle</span>
              <span>Independent retailers</span>
            </div>
            <a className="text-link link-dark" href="/socialsell-ai">
              Explore the SocialSell AI page <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="problems section-wrap" id="business-problems">
          <div className="section-label">EVERYDAY CHALLENGES</div>
          <div className="problems-heading">
            <h2>Technology Should Solve <em>Real Business Problems.</em></h2>
            <p>We help turn these everyday challenges into practical technology solutions.</p>
          </div>
          <div className="problem-grid">
            {businessProblems.map((problem, index) => (
              <article className="problem-card" key={problem}>
                <div className="problem-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="problem-card-mark" aria-hidden="true"><ArrowUpRight size={15} /></span>
                </div>
                <p>{problem}</p>
              </article>
            ))}
          </div>
          <a className="button button-dark" href="#contact">Tell Us Your Business Challenge <ArrowRight size={16} aria-hidden="true" /></a>
        </section>

        <section className="portfolio section-wrap" id="portfolio">
          <div className="section-label">PORTFOLIO &amp; DEMONSTRATIONS</div>
          <div className="portfolio-heading">
            <h2>Ideas, prototypes and <em>product demonstrations.</em></h2>
            <p>These illustrative concepts show the kinds of challenges we can explore together. They are demonstrations, not client case studies.</p>
          </div>
          <div className="portfolio-grid">
            {portfolioDemos.map((item) => (
              <article className="portfolio-card" key={item.category}>
                <div className="portfolio-art"><img src={item.image} alt={item.imageAlt} width="1000" height="750" loading="lazy" decoding="async" /></div>
                <span className="portfolio-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="portfolio-status">ILLUSTRATIVE DEMONSTRATION</span>
              </article>
            ))}
          </div>
        </section>

        <section className="why-us section-wrap" id="why-us">
          <div className="section-label">
            WHY STARK &amp; SAGE
          </div>
          <div className="why-heading">
            <h2>
              Innovation that starts with <em>real problems.</em>
            </h2>
            <p>
              We build with purpose, focusing on what helps businesses work
              better today and grow into tomorrow.
            </p>
          </div>
          <div className="why-grid">
            <article>
              <span>01</span>
              <h3>Problem-first approach</h3>
              <p>
                We understand your business before recommending a technology solution.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Practical AI</h3>
              <p>
                We focus on useful solutions that deliver real business value, not technology for its own sake.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Built Around Your Business</h3>
              <p>
                Every business is different. We design solutions around your requirements and operations.
              </p>
            </article>
            <article>
              <span>04</span>
              <h3>Long-Term Partnership</h3>
              <p>
                We want to help your business grow, improve and adapt as technology evolves.
              </p>
            </article>
          </div>
        </section>

        <section className="vision" id="vision">
          <div className="vision-inner section-wrap">
            <div className="section-label light-label">
              OUR VISION
            </div>
            <div className="vision-content">
              <div className="vision-copy">
                <h2>Intelligent technology for <em>every business.</em></h2>
                <p>We envision a future where businesses of every size can benefit from intelligent technology. Our mission is to build accessible, scalable solutions that simplify work, improve experiences and create opportunities for growth.</p>
              </div>
              <div className="vision-visual" role="img" aria-label="Our vision: simpler work, better experiences and new opportunities for every business.">
                <div className="vision-orbit vision-orbit-one" />
                <div className="vision-orbit vision-orbit-two" />
                <div className="vision-core"><Sparkles size={24} aria-hidden="true" /><span>Technology<br />with purpose</span></div>
                <span className="vision-pill vision-pill-one">Simpler work</span>
                <span className="vision-pill vision-pill-two">Better experiences</span>
                <span className="vision-pill vision-pill-three">New opportunities</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <div className="section-label light-label">
                CONTACT US
              </div>
              <h2>
                Let’s build something <em>intelligent together.</em>
              </h2>
              <p>
                Whether you need a website, better content, business automation or an AI-powered solution, let’s understand your requirements and explore how we can help.
              </p>
              <div className="contact-detail">
                <span>STARK & SAGE SOLUTIONS</span>
                <a href="mailto:info@starkandsage.com">
                  info@starkandsage.com <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href="https://www.starkandsage.com/" target="_blank" rel="noreferrer">
                  www.starkandsage.com <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="form-wrap">
                <form
                  className="contact-form"
                  action={FORMSPREE_FORM_ID ? `https://formspree.io/f/${FORMSPREE_FORM_ID}` : "#contact"}
                  method="POST"
                >
                  <div className="form-heading">
                    <span>LET’S BUILD SOMETHING INTELLIGENT TOGETHER</span>
                    <span>✳</span>
                  </div>
                  <label>
                    Full name
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="How should we address you?"
                      required
                    />
                  </label>
                  <label>
                    Business name
                    <input name="business_name" autoComplete="organization" placeholder="Your business name" />
                  </label>
                  <label>
                    Email address
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                    />
                  </label>
                  <label>
                    Phone number (optional)
                    <input type="tel" name="phone" autoComplete="tel" placeholder="+91" />
                  </label>
                  <label>
                    Service required
                    <select name="interest" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required>
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option>Website Development</option>
                      <option>Content Creation</option>
                      <option>AI Process Automation</option>
                      <option>AI Data Cataloguing</option>
                      <option>SocialSell AI</option>
                      <option>Other / Not Sure Yet</option>
                    </select>
                  </label>
                  <label>
                    Briefly describe your business challenge
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us what you’re working on…"
                      required
                    />
                  </label>
                  <button className="button button-sage" type="submit" disabled={!FORMSPREE_FORM_ID}>
                    Submit Enquiry <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <p className="form-note">
                    We’ll get back to you as soon as we can.
                  </p>
                </form>
                {!FORMSPREE_FORM_ID && <a className="text-link form-email-link" href="mailto:info@starkandsage.com">Email Stark &amp; Sage <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-name">
            STARK <i>&</i> SAGE<small>SOLUTIONS</small>
          </span>
        </a>
        <span className="footer-tagline">
          Building intelligent solutions for a better way to work.
        </span>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#solutions">Solutions</a>
          <a href="/socialsell-ai">SocialSell AI</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="footer-right">
          <span>© 2026 STARK & SAGE SOLUTIONS. ALL RIGHTS RESERVED.</span>
          <span>SCALABLE INNOVATION.</span>
        </div>
      </footer>
    </>
  );
}

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  return pathname === "/socialsell-ai" ? <SocialSellLanding /> : <HomePage />;
}

export default App;
