import { useEffect, useState } from "react";
import "./socialsell.css";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  Camera,
  MessageCircle,
  PackageCheck,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow,
} from "lucide-react";

const demoHref = "/?service=SocialSell%20AI#contact";

const problems = [
  ["01", "Too Many Enquiries", "Customers constantly ask about products, prices and availability."],
  ["02", "Repetitive Questions", "Teams spend time answering the same product questions again and again."],
  ["03", "Scattered Product Information", "Photographs, prices, sizes and descriptions live in different places."],
  ["04", "Missed Sales Opportunities", "Customers can lose interest while they wait for a reply."],
  ["05", "Manual Order Management", "Order details and customer information are often recorded by hand."],
  ["06", "COD & RTO Challenges", "Returned Cash on Delivery orders can create costs for a business."],
];

const steps = [
  ["01", "Organise your products", "Bring product photographs and information into an organised catalogue."],
  ["02", "Connect selling channels", "Discuss setup for supported Instagram and WhatsApp business channels."],
  ["03", "Help customers discover", "Let customers explore products and get assistance through familiar conversations."],
  ["04", "Manage order workflows", "Bring customer and order information into a clearer workflow."],
];

const audiences = [
  ["01", "Fashion & Apparel", "Help customers explore designs, sizes, colours and collections."],
  ["02", "Beauty & Lifestyle", "Make product discovery and customer questions easier to organise."],
  ["03", "Home & Lifestyle Retail", "Organise product information and help people explore suitable products."],
  ["04", "D2C & Social-First Brands", "Bring social conversations and selling workflows into a clearer view."],
];

const faqs = [
  ["What is SocialSell AI?", "SocialSell AI is a social-commerce product designed to help businesses organise product information, assist with product discovery and manage selling workflows through Instagram and WhatsApp."],
  ["Is SocialSell AI suitable for small businesses?", "It is being designed with independent retailers, small businesses and growing social-commerce brands in mind."],
  ["Does it work with Instagram and WhatsApp?", "The product is designed to support these channels. Which integrations are currently available depends on product readiness and platform approvals; we will confirm current availability during a demo conversation."],
  ["Can I upload my existing product catalogue?", "Available catalogue import methods depend on the current product setup. Share your catalogue format when you request a demo and the team can confirm the best route."],
  ["Can SocialSell AI respond to customer enquiries?", "It is designed to assist with common product questions and discovery. Available automation and human handoff options will be explained accurately during a demo."],
  ["Does it support Cash on Delivery?", "COD verification and order-risk workflows are part of the product direction. We will clarify what is available today; no reduction in returns is guaranteed."],
  ["How can I get started?", "Request a demonstration and the Stark & Sage team can discuss your business and current product availability."],
];

const conversation = [
  { customer: "Hi, do you have this kurti in blue?", assistant: "Yes! Let me help you explore the available blue options." },
  { customer: "Can you show me the designs?", assistant: "Here are a few options from our illustrative boutique collection." },
  { customer: "I like the second one. What's the price?", assistant: "Here are the product details. Would you like to continue towards an order?" },
  { customer: "Yes, I would like to order it.", assistant: "Great. The next step is to confirm the order details with the store." },
];

function SocialSellLanding() {
  const [demoStep, setDemoStep] = useState(0);
  const activeConversation = conversation[demoStep];

  useEffect(() => {
    document.title = "SocialSell AI | Smarter Social Commerce by Stark & Sage";
    const description = "Discover SocialSell AI, a smarter way for retailers and social-first businesses to organise product catalogues, assist customers and manage social-commerce workflows.";
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (descriptionMeta) descriptionMeta.setAttribute("content", description);
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    if (ogDescription) ogDescription.setAttribute("content", description);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".ss-problem-card, .ss-feature-row, .ss-steps article, .ss-audience-grid article, .ss-value-list p").forEach((element) => {
      element.classList.add("ss-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ss-page">
      <a className="ss-skip" href="#ss-main">Skip to content</a>
      <header className="header ss-header">
        <a className="brand" href="/" aria-label="Stark and Sage home">
          <span className="brand-name">STARK <i>&amp;</i> SAGE<small>SOLUTIONS</small></span>
        </a>
        <nav className="ss-nav" aria-label="SocialSell navigation">
          <a href="/#about">About Stark &amp; Sage</a>
          <a href="/#solutions">Solutions</a>
          <a className="ss-nav-current" href="#ss-main" aria-current="page">SocialSell AI</a>
          <a className="ss-nav-cta" href={demoHref}>Request a Demo <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="ss-main">
        <section className="ss-hero">
          <div className="ss-hero-copy">
            <span className="ss-eyebrow"><span /> FLAGSHIP PRODUCT BY STARK &amp; SAGE</span>
            <h1>Turn Social Media Conversations <em>into Sales.</em></h1>
            <p className="ss-hero-subtitle">Your products. Your customers. One smarter way to sell.</p>
            <p className="ss-hero-description">Your customers discover products on Instagram, then message about prices, colours, sizes and availability. SocialSell AI is designed to organise product information, assist with discovery and bring order workflows into a clearer experience across Instagram and WhatsApp.</p>
            <div className="ss-actions">
              <a className="ss-button ss-button-primary" href={demoHref}>Request a Demo <ArrowRight size={16} aria-hidden="true" /></a>
              <a className="ss-button ss-button-quiet" href="#how-it-works">See How It Works <ArrowDownIcon /></a>
            </div>
            <p className="ss-readiness-note"><CircleHelp size={15} aria-hidden="true" /> Integrations and feature availability are confirmed during a product conversation.</p>
          </div>

          <div className="ss-hero-product" aria-label="Illustrative SocialSell AI product demonstration">
            <div className="ss-product-topbar"><span className="ss-product-symbol"><Sparkles size={17} aria-hidden="true" /></span><span>SocialSell AI <small>PRODUCT DEMO</small></span><span className="ss-demo-pill">Illustrative</span></div>
            <div className="ss-demo-channel"><Camera size={16} aria-hidden="true" /> Instagram enquiry <span>Illustrative interaction</span></div>
            <div className="ss-chat ss-chat-customer"><span className="ss-avatar">C</span><p>Hi, is this kurti available in blue?</p></div>
            <div className="ss-chat ss-chat-assistant"><span className="ss-avatar ss-avatar-ai"><Sparkles size={13} aria-hidden="true" /></span><div><small>SocialSell AI</small><p>Here are a few blue options from the boutique's illustrative catalogue.</p></div></div>
            <div className="ss-product-samples" aria-label="Illustrative product recommendations">
              <div className="ss-product-swatch ss-swatch-one"><span>Everyday edit</span></div>
              <div className="ss-product-swatch ss-swatch-two"><span>Indigo collection</span></div>
              <div className="ss-product-swatch ss-swatch-three"><span>Festive blue</span></div>
            </div>
            <div className="ss-order-step"><span className="ss-order-check"><Check size={12} aria-hidden="true" /></span><span>Customer selects a product</span><span className="ss-order-status">Order conversation</span></div>
            <div className="ss-demo-disclaimer">Illustrative product interface — not a live Instagram or WhatsApp connection.</div>
          </div>
        </section>

        <section className="ss-problem-section" id="problem">
          <div className="ss-section-heading"><span className="ss-eyebrow">THE EVERYDAY CHALLENGE</span><h2>Social Media Brings Customers. <em>Managing Every Conversation Is the Challenge.</em></h2><p>When product details and conversations are spread across tools, simple selling tasks can take up a lot of the day.</p></div>
          <div className="ss-problem-grid">{problems.map(([number, title, description]) => <article className="ss-problem-card" key={number}><span className="ss-card-number">{number}</span><div className="ss-problem-icon" aria-hidden="true">{number === "06" ? <ShieldCheck /> : number === "05" ? <PackageCheck /> : number === "04" ? <MessageCircle /> : <ShoppingBag />}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>

        <section className="ss-journey-section" id="how-it-works">
          <div className="ss-section-heading ss-journey-heading"><span className="ss-eyebrow">A MORE CONNECTED EXPERIENCE</span><h2>Meet SocialSell AI. <em>A Smarter Way to Manage Social Selling.</em></h2><p>Bring product catalogues, customer conversations and order workflows into a more organised selling experience.</p></div>
          <div className="ss-journey"><div><Camera aria-hidden="true" /><span>Instagram / WhatsApp discovery</span></div><ArrowRight aria-hidden="true" /><div><Sparkles aria-hidden="true" /><span>Product assistance</span></div><ArrowRight aria-hidden="true" /><div><PackageSearch aria-hidden="true" /><span>Product selection</span></div><ArrowRight aria-hidden="true" /><div><PackageCheck aria-hidden="true" /><span>Order workflow</span></div><ArrowRight aria-hidden="true" /><div><Workflow aria-hidden="true" /><span>Business management</span></div></div>
          <p className="ss-integration-caveat">Channel connections shown here describe the intended experience. Current integrations are confirmed during a demo.</p>
        </section>

        <section className="ss-features-section" id="capabilities">
          <div className="ss-section-heading"><span className="ss-eyebrow">PRODUCT CAPABILITIES</span><h2>Useful tools for the work <em>behind every sale.</em></h2></div>
          <div className="ss-feature-list">
            <article className="ss-feature-row"><div className="ss-feature-copy"><span className="ss-card-number">01 / CATALOGUE</span><h3>Your Entire Product Catalogue, <em>Organised.</em></h3><p>Turn scattered product photographs and information into organised digital catalogues. Make products easier to search, discover and manage.</p><ul><li>Product name and category</li><li>Price and available attributes</li><li>Structured descriptions and images</li></ul></div><CatalogueMockup /></article>
            <article className="ss-feature-row ss-feature-reverse"><div className="ss-feature-copy"><span className="ss-card-number">02 / CUSTOMER ASSISTANCE</span><h3>Let Your Customers <em>Find What They Want.</em></h3><p>Help customers explore products, understand available options and get answers to common questions through conversational interactions.</p><ul><li>Product discovery assistance</li><li>Responses based on catalogue information</li><li>Illustrative conversation, not a live channel</li></ul></div><div className="ss-feature-chat"><span className="ss-demo-pill">Illustrative conversation</span><p className="ss-chat-customer">Do you have this dress in blue?</p><p className="ss-chat-ai">Yes! Let me help you explore the available blue options.</p><p className="ss-chat-customer">Show me the designs.</p><p className="ss-chat-ai">Here are some options from our collection.</p><p className="ss-chat-customer">What is the price?</p><p className="ss-chat-ai">Here are the product details. Would you like to proceed towards an order?</p></div></article>
            <article className="ss-feature-row"><div className="ss-feature-copy"><span className="ss-card-number">03 / COMMERCE</span><h3>From Customer Conversation <em>to Organised Order.</em></h3><p>Bring product information, customer enquiries and order workflows into a more organised selling experience across supported social channels.</p><ul><li>Customer enquiry and selected product</li><li>Customer and order details</li><li>Order status visibility</li></ul></div><CommerceMockup /></article>
            <article className="ss-feature-row ss-feature-reverse"><div className="ss-feature-copy"><span className="ss-card-number">04 / COD &amp; RTO</span><h3>Make More Informed <em>Dispatch Decisions.</em></h3><p>Cash on Delivery can help reach more customers, while returned orders can affect margins. SocialSell AI is designed to support customer verification and order-risk workflows before dispatch.</p><ul><li>Customer verification workflow</li><li>Order-risk assessment concept</li><li>No guaranteed return reduction</li></ul></div><RiskMockup /></article>
            <article className="ss-feature-row"><div className="ss-feature-copy"><span className="ss-card-number">05 / INSIGHTS</span><h3>Understand What’s Happening <em>in Your Social Store.</em></h3><p>Bring important selling information into a clearer view so teams can understand customer enquiries, order progress and product activity.</p><ul><li>Enquiries and order statuses</li><li>Product and channel activity</li><li>Illustrative dashboard only</li></ul></div><InsightsMockup /></article>
          </div>
        </section>

        <section className="ss-steps-section">
          <div className="ss-section-heading"><span className="ss-eyebrow">GETTING STARTED</span><h2>Getting Started <em>Is Simple.</em></h2><p>Setup needs depend on your business and the integrations currently available.</p></div>
          <div className="ss-steps">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="ss-integration-caveat">Channel connection is subject to supported integrations and required platform approvals. Ask us what is currently available.</p>
        </section>

        <section className="ss-audience-section" id="for-businesses">
          <div className="ss-section-heading"><span className="ss-eyebrow">WHO IT’S FOR</span><h2>Built for Businesses That <em>Sell Through Conversations.</em></h2><p>SocialSell AI is being designed for businesses of different sizes that sell through social channels.</p></div>
          <div className="ss-audience-grid">{audiences.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="ss-values-section">
          <div className="ss-values-intro"><span className="ss-eyebrow">WHY SOCIALSELL AI</span><h2>Your Social Media Should Do More Than <em>Generate Likes.</em></h2><p>Make every customer conversation an opportunity to create a better buying experience.</p></div>
          <div className="ss-value-list"><p><Check aria-hidden="true" /> Organised product information</p><p><Check aria-hidden="true" /> Faster customer assistance</p><p><Check aria-hidden="true" /> More structured order workflows</p><p><Check aria-hidden="true" /> Smarter COD risk management</p></div>
        </section>

        <section className="ss-interactive-section" id="demo">
          <div className="ss-section-heading"><span className="ss-eyebrow">PRODUCT DEMO · ILLUSTRATIVE</span><h2>See SocialSell AI <em>in Action.</em></h2><p>Explore a fictional fashion boutique conversation. This front-end demo does not connect to Instagram or WhatsApp.</p></div>
          <div className="ss-interactive-demo"><div className="ss-demo-side"><span className="ss-demo-pill">Product Demo</span><h3>A customer finds a product through a conversation.</h3><p>Choose a step to see how a product question can move towards a more organised order conversation.</p><div className="ss-demo-step-buttons">{conversation.map((_, index) => <button type="button" key={index} className={demoStep === index ? "active" : ""} onClick={() => setDemoStep(index)} aria-pressed={demoStep === index}>0{index + 1}<span>{["Ask", "Explore", "Compare", "Order step"][index]}</span></button>)}</div></div><div className="ss-demo-chat-window"><div className="ss-demo-window-title"><span className="ss-boutique-avatar">B</span><span>Bluebird Boutique<small>Illustrative storefront</small></span><span className="ss-demo-pill">DEMO</span></div><div className="ss-demo-messages"><p className="ss-demo-customer">{activeConversation.customer}</p><p className="ss-demo-ai"><Sparkles size={14} aria-hidden="true" />{activeConversation.assistant}</p><div className="ss-demo-product-card"><div className="ss-demo-product-image" aria-hidden="true">SAGE<br />STUDIO</div><div><small>ILLUSTRATIVE PRODUCT</small><strong>Indigo kurti · Blue</strong><span>Product details shown as a concept</span></div></div><p className="ss-demo-order-note"><Check size={13} aria-hidden="true" /> Next step: confirm order details with the store</p></div><div className="ss-demo-input-faux">Illustrative conversation <ArrowUpRight size={14} aria-hidden="true" /></div></div></div>
        </section>

        <section className="ss-faq-section" id="faq">
          <div className="ss-faq-heading"><span className="ss-eyebrow">QUESTIONS, ANSWERED</span><h2>Frequently Asked <em>Questions</em></h2><p>We’ll be clear about what is available now and what is still planned.</p></div>
          <div className="ss-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </section>

        <section className="ss-final-cta"><span className="ss-eyebrow">SOCIALSELL AI BY STARK &amp; SAGE</span><h2>Ready to Make Social Selling <em>Smarter?</em></h2><p>Your customers are already discovering products on social media. Let’s make it easier for them to discover, enquire and buy.</p><div className="ss-actions"><a className="ss-button ss-button-light" href={demoHref}>Request a Demo <ArrowRight size={16} aria-hidden="true" /></a><a className="ss-button ss-button-dark-quiet" href={demoHref}>Talk to Our Team <ArrowUpRight size={15} aria-hidden="true" /></a></div></section>
      </main>

      <footer className="ss-footer"><a className="brand" href="/"><span className="brand-name">STARK <i>&amp;</i> SAGE<small>SOLUTIONS</small></span></a><p>SocialSell AI — a smarter way to organise social selling.</p><nav aria-label="SocialSell footer navigation"><a href="/">Stark &amp; Sage home</a><a href="/#solutions">Solutions</a><a href="#capabilities">Capabilities</a><a href="#faq">FAQs</a><a href={demoHref}>Request a Demo</a></nav><span>© 2026 Stark &amp; Sage Solutions. All rights reserved.</span></footer>
    </div>
  );
}

function ArrowDownIcon() {
  return <ArrowRight className="ss-arrow-down" size={15} aria-hidden="true" />;
}

function CatalogueMockup() {
  return <div className="ss-mockup ss-catalogue-mockup" aria-label="Illustrative product catalogue dashboard"><div className="ss-mockup-bar"><span>Product catalogue</span><span className="ss-mockup-control">Illustrative</span></div><div className="ss-catalogue-item"><span className="ss-mini-swatch ss-swatch-one" /><div><strong>Indigo kurti</strong><small>Fashion · Blue · Sizes vary</small></div><span>Product record</span></div><div className="ss-catalogue-item"><span className="ss-mini-swatch ss-swatch-two" /><div><strong>Everyday edit</strong><small>Collection · Product details</small></div><span>Product record</span></div><div className="ss-catalogue-item"><span className="ss-mini-swatch ss-swatch-three" /><div><strong>Festive selection</strong><small>Fashion · Availability details</small></div><span>Product record</span></div></div>;
}

function CommerceMockup() {
  return <div className="ss-mockup ss-commerce-mockup" aria-label="Illustrative order management dashboard"><div className="ss-mockup-bar"><span>Commerce workspace</span><span className="ss-mockup-control">Concept view</span></div><div className="ss-commerce-columns"><span>Customer enquiry<small>Blue kurti availability</small></span><ArrowRight aria-hidden="true" /><span>Selected product<small>Indigo kurti · Blue</small></span><ArrowRight aria-hidden="true" /><span>Order workflow<small>Details to confirm</small></span></div><div className="ss-commerce-status"><span>Conversation organised</span><span>Order details pending store confirmation</span></div></div>;
}

function RiskMockup() {
  return <div className="ss-mockup ss-risk-mockup" aria-label="Conceptual COD order-risk workflow"><div className="ss-mockup-bar"><span>COD order workflow</span><span className="ss-mockup-control">Concept</span></div><div className="ss-risk-path"><span><MessageCircle aria-hidden="true" /> Enquiry received</span><i /><span><ShieldCheck aria-hidden="true" /> Verification step</span><i /><span><PackageCheck aria-hidden="true" /> Review before dispatch</span></div><p>This workflow is a concept. Risk scores and outcomes are not shown.</p></div>;
}

function InsightsMockup() {
  return <div className="ss-mockup ss-insights-mockup" aria-label="Illustrative business insights dashboard"><div className="ss-mockup-bar"><span>Social store overview</span><span className="ss-mockup-control">Illustrative dashboard</span></div><div className="ss-insights-tabs"><span><MessageCircle aria-hidden="true" /> Enquiries</span><span><PackageCheck aria-hidden="true" /> Order status</span><span><ShoppingBag aria-hidden="true" /> Product activity</span><span><BarChart3 aria-hidden="true" /> Channel activity</span></div><div className="ss-insights-note">Example dashboard categories — no business metrics or live data shown.</div></div>;
}

export default SocialSellLanding;
