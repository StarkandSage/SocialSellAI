import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  BrainCircuit,
  Workflow,
  MessagesSquare,
  ShoppingBag,
  Check,
  PanelsTopLeft,
  Lightbulb,
  Store,
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "AI-powered solutions",
    text: "We develop AI-driven products that automate repetitive tasks, improve decision-making and deliver better customer experiences.",
    detail: "From knowledge assistants to customer-facing AI, we shape the right solution around your data, team and customer journey.",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Intelligent automation",
    text: "We simplify business workflows by reducing manual processes and connecting everyday operations through automation.",
    detail: "We map repeatable work, connect the tools you already use and automate handoffs so your team can focus on higher-value work.",
  },
  {
    icon: PanelsTopLeft,
    number: "03",
    title: "Digital transformation",
    text: "We modernise traditional processes with scalable digital solutions designed around your operational needs.",
    detail: "We help plan and deliver practical digital experiences, from modern internal tools to connected customer journeys.",
  },
  {
    icon: Lightbulb,
    number: "04",
    title: "Product innovation",
    text: "We turn real-world problems into useful technology products that can grow with businesses.",
    detail: "We work from early product thinking through prototyping and engineering, keeping real customer needs at the centre.",
  },
];

const FORMSPREE_FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeService, setActiveService] = useState<string | null>(null);
  const [demoPrompt, setDemoPrompt] = useState("Do you have this in sage green?");
  const [demoReply, setDemoReply] = useState("We do! Here are a few options you might love.");
  const [heroFocus, setHeroFocus] = useState("AI that works for people");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".intro, .solutions-heading, .service-card, .product-layout, .product-capabilities article, .why-heading, .why-grid article, .vision-content, .contact-copy, .form-wrap").forEach((element) => {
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
            STARK <i>&</i> SAGE<small>AI SOLUTIONS</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={menuOpen ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
            <a className={`nav-link ${activeSection === "about" ? "active" : ""}`} aria-current={activeSection === "about" ? "location" : undefined} href="#about" onClick={closeMenu}>
            About Us
          </a>
          <a className={`nav-link ${activeSection === "solutions" ? "active" : ""}`} aria-current={activeSection === "solutions" ? "location" : undefined} href="#solutions" onClick={closeMenu}>
            Solutions
          </a>
          <a className={`nav-link ${activeSection === "products" ? "active" : ""}`} aria-current={activeSection === "products" ? "location" : undefined} href="#products" onClick={closeMenu}>
            SocialSell AI
          </a>
          <a className={`nav-cta ${activeSection === "contact" ? "active" : ""}`} aria-current={activeSection === "contact" ? "location" : undefined} href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> STARK & SAGE AI SOLUTIONS
            </div>
            <h1>
              Building Smarter<br />
              Businesses with <em>AI.</em>
            </h1>
            <p className="hero-text">
              We help businesses simplify operations, improve customer
              experiences and unlock new growth opportunities through practical
              AI-powered solutions.
            </p>
            <p className="hero-supporting">
              We combine artificial intelligence, intelligent automation and
              thoughtful product engineering to solve real-world business
              challenges.
            </p>
            <div className="hero-actions">
              <a href="#solutions" className="button button-dark">
                Explore Our Solutions <ArrowRight size={16} />
              </a>
              <a href="#contact" className="text-link">
                Get in Touch <ArrowDown size={14} />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-label="Explore our areas of focus">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-orbit orbit-three" />
            <div className="art-core">
              <Sparkles size={34} strokeWidth={1.15} />
              <span>{heroFocus}</span>
            </div>
            <div className="art-node node-a">
              <BrainCircuit size={17} />
            </div>
            <div className="art-node node-b">
              <Workflow size={16} />
            </div>
            <div className="art-node node-c">
              <MessagesSquare size={16} />
            </div>
            <div className="hero-focuses" aria-label="Choose a focus">
              {["AI that works for people", "Smarter workflows", "Better conversations"].map((focus) => <button className={heroFocus === focus ? "active" : ""} key={focus} onClick={() => setHeroFocus(focus)} aria-pressed={heroFocus === focus}>{focus}</button>)}
            </div>
            <span className="art-caption">
              TECHNOLOGY WITH PURPOSE <i>✳</i>
            </span>
            <span className="art-index">01 / 03</span>
          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label">
            <span>01</span> / ABOUT US
          </div>
          <div className="intro-content">
            <h2>
              Turning Ideas into <em>Intelligent Solutions.</em>
            </h2>
            <div className="intro-copy">
              <p>
                Stark & Sage AI Solutions is an emerging technology company
                focused on building practical, scalable and intelligent
                solutions for modern businesses.
              </p>
              <p>
                We believe technology should make business simpler, faster and
                more efficient. We apply artificial intelligence, automation and
                data-driven innovation to everyday business challenges.
              </p>
              <p>
                From streamlining workflows to transforming customer
                interactions, we help businesses move forward with confidence.
              </p>
              <p className="philosophy-line">
                Technology with purpose. Innovation with impact.
              </p>
            </div>
          </div>
        </section>

        <section className="solutions" id="solutions">
          <div className="section-wrap solutions-inner">
            <div className="solutions-heading">
              <div>
                <div className="section-label light-label">
                  <span>02</span> / WHAT WE DO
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
              {services.map(({ icon: Icon, number, title, text, detail }) => (
                <article className={`service-card ${activeService === number ? "expanded" : ""}`} key={number}>
                  <span className="service-number">{number}</span>
                  <div className="service-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {activeService === number && <p className="service-detail">{detail}</p>}
                  <button className="service-expand" aria-label={`${activeService === number ? "Hide details for" : "Learn more about"} ${title}`} aria-expanded={activeService === number} onClick={() => setActiveService(activeService === number ? null : number)}><ArrowUpRight size={18} /></button>
                </article>
              ))}
            </div>
            <div className="solutions-note">
              <span className="note-star">✳</span>
              <span>
                Continuous innovation, grounded in real-world problems.
              </span>
              <a href="#contact">
                Start a conversation <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="product section-wrap" id="products">
          <div className="section-label">
            <span>03</span> / OUR FLAGSHIP PRODUCT
          </div>
          <div className="product-layout">
            <div className="product-copy">
              <div className="product-kicker">
                <ShoppingBag size={15} /> INTELLIGENT SOCIAL COMMERCE
              </div>
              <h2>
                Meet <em>SocialSell AI.</em>
              </h2>
              <p className="product-lead">
                From product discovery to intelligent commerce.
              </p>
              <p>
                SocialSell AI is designed to help traditional retailers bring
                their product catalogues, customer conversations and commerce
                operations into one intelligent platform. It helps organise
                product information, customer enquiries and inventory across
                Instagram, WhatsApp and offline stores.
              </p>
              <a className="button button-outline" href="#contact">
                Discover SocialSell AI <ArrowUpRight size={16} />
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
                  <small>PRIYA · CUSTOMER</small>
                  <p>{demoPrompt}</p>
                </div>
                <span className="chat-time">10:42</span>
              </div>
              <div className="chat-card assistant">
                <div className="avatar avatar-assistant">✳</div>
                <div>
                  <small>SOCIALSELL AI</small>
                  <p>{demoReply}</p>
                  <div className="product-chips">
                    <button onClick={() => { setDemoPrompt("Show me your latest collection"); setDemoReply("Here are some pieces selected from the latest collection."); }}>View collection ↗</button>
                    <button onClick={() => { setDemoPrompt("Is my favourite available?"); setDemoReply("The assistant can check catalogue details and guide the next step."); }}>Ask a question</button>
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
            <article>
              <span>01</span>
              <h3>AI Catalogue Manager</h3>
              <p>
                Turn product photographs into structured digital catalogues
                with AI-assisted product information.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>AI Sales Assistant</h3>
              <p>
                Help customers discover products, find relevant catalogue items
                and get answers to common enquiries.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Commerce Management</h3>
              <p>
                Bring product information, inventory and order workflows into a
                more organised digital experience.
              </p>
            </article>
          </div>
          <div className="product-audience">
            <div className="audience-title">
              <Store size={17} /> MADE FOR INDEPENDENT RETAIL
            </div>
            <div className="audience-tags">
              <span>Saree & ethnic wear</span>
              <span>Boutiques & fashion</span>
              <span>Jewellery</span>
              <span>Footwear & lifestyle</span>
              <span>Independent retailers</span>
            </div>
            <a className="text-link link-dark" href="#contact">
              Discover SocialSell AI <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <section className="why-us section-wrap" id="why-us">
          <div className="section-label">
              <span>04</span> / WHY STARK & SAGE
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
                We focus on understanding business challenges before building
                technology solutions.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Practical AI</h3>
              <p>
                AI should deliver useful business outcomes, not just impressive
                demonstrations.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Scalable thinking</h3>
              <p>
                We design solutions with future growth and evolving needs in
                mind.
              </p>
            </article>
            <article>
              <span>04</span>
              <h3>Continuous innovation</h3>
              <p>
                We explore emerging technologies to create better ways of
                working.
              </p>
            </article>
          </div>
        </section>

        <section className="vision" id="vision">
          <div className="vision-inner section-wrap">
            <div className="section-label light-label">
              <span>05</span> / OUR VISION
            </div>
            <div className="vision-content">
              <h2>
                Making intelligent technology accessible to <em>every business.</em>
              </h2>
              <p>
                We envision a future where businesses of every size can benefit
                from intelligent technology. Our mission is to build accessible,
                scalable and meaningful AI-powered solutions that simplify work,
                improve experiences and create opportunities for growth.
              </p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <div className="section-label light-label">
                <span>06</span> / CONTACT US
              </div>
              <h2>
                Let’s build something <em>intelligent together.</em>
              </h2>
              <p>
                Have a business challenge, an idea or an opportunity to
                collaborate? We would love to hear from you.
              </p>
              <div className="contact-detail">
                <span>STARK & SAGE AI SOLUTIONS</span>
                <a href="mailto:info@starkandsage.com">
                  info@starkandsage.com <ArrowUpRight size={14} />
                </a>
                <a href="https://www.starkandsage.com/" target="_blank" rel="noreferrer">
                  www.starkandsage.com <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="form-wrap">
              {FORMSPREE_FORM_ID ? (
                <form
                  className="contact-form"
                  action={`https://formspree.io/f/${FORMSPREE_FORM_ID}`}
                  method="POST"
                >
                  <div className="form-heading">
                    <span>LET’S BUILD SOMETHING INTELLIGENT TOGETHER</span>
                    <span>✳</span>
                  </div>
                  <label>
                    Your name
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="How should we address you?"
                      required
                    />
                  </label>
                  <label>
                    Work email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                    />
                  </label>
                  <label>
                    What are you thinking about?
                    <select name="interest" defaultValue="" required>
                      <option value="" disabled>
                        Select a topic
                      </option>
                      <option>AI-powered solutions</option>
                      <option>Intelligent automation</option>
                      <option>Digital transformation</option>
                      <option>Product innovation</option>
                      <option>SocialSell AI</option>
                      <option>Something else</option>
                    </select>
                  </label>
                  <label>
                    A little more about it
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us what you’re working on…"
                      required
                    />
                  </label>
                  <button className="button button-sage" type="submit">
                    Start a Conversation <ArrowRight size={16} />
                  </button>
                  <p className="form-note">
                    We’ll get back to you as soon as we can.
                  </p>
                </form>
              ) : (
                <div className="form-setup" role="status">
                  <div className="success-icon">
                    <Check size={22} />
                  </div>
                  <h3>Start a conversation.</h3>
                  <p>
                    The enquiry form is being connected. In the meantime, email
                    us directly and we’ll be glad to hear from you.
                  </p>
                  <a className="text-link" href="mailto:info@starkandsage.com">
                    Email Stark & Sage <ArrowRight size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            S<span>&</span>S
          </span>
          <span className="brand-name">
            STARK <i>&</i> SAGE<small>AI SOLUTIONS</small>
          </span>
        </a>
        <span className="footer-tagline">
          Building intelligent solutions for a better way to work.
        </span>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#solutions">Our Solutions</a>
          <a href="#products">SocialSell AI</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="footer-right">
          <span>© 2026 STARK & SAGE AI SOLUTIONS. ALL RIGHTS RESERVED.</span>
          <span>SCALABLE INNOVATION.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
