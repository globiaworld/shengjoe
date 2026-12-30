
import React, { useState } from "react";
import {
  Menu, X, Globe, ArrowRight, Mail, Phone,
  Package, Ship, Handshake, Plane, Briefcase,
  Monitor, Lightbulb, ChevronDown
} from "lucide-react";

const EMAIL = "YOUR-EMAIL@example.com";
const WHATSAPP = ""; // Add your number with country code, without +

const services = [
  {
    icon: Package,
    title: "Global Sourcing & Procurement",
    description: "Sourcing products, suppliers, equipment and commercial opportunities across international markets.",
    items: "Electronics, perfumes, phones, accessories, vehicles, machinery, spare parts, agricultural products and commodities."
  },
  {
    icon: Ship,
    title: "Clearing & Forwarding",
    description: "Connecting customers with suitable shipping, freight and licensed customs-clearing partners.",
    items: "Freight connections, shipping coordination, clearing agent referrals, cargo movement and logistics enquiries."
  },
  {
    icon: Handshake,
    title: "Trade & Business Connections",
    description: "Bringing buyers, sellers, suppliers, investors and business partners together.",
    items: "Buyer and seller introductions, distributors, business opportunities, assets, inventory and commercial projects."
  },
  {
    icon: Plane,
    title: "Tourism & Travel",
    description: "Connecting people and organisations with travel and tourism-related opportunities.",
    items: "Travel services, accommodation connections, tourism partnerships and group travel enquiries."
  },
  {
    icon: Globe,
    title: "Conferences & Events",
    description: "Connecting organisers, venues, service providers, speakers and participants.",
    items: "Conferences, exhibitions, events, artist opportunities, event promotion and partnerships."
  },
  {
    icon: Briefcase,
    title: "Careers & Recruitment",
    description: "Connecting job seekers, employers and recruitment partners.",
    items: "Employer connections, candidate sourcing, recruitment partnerships and career opportunities."
  },
  {
    icon: Monitor,
    title: "Digital & Creative Services",
    description: "Supporting businesses, professionals and creators with digital development and promotion.",
    items: "Websites, digital marketing, content development, artist development, creative production and online promotion."
  },
  {
    icon: Lightbulb,
    title: "Partnerships & Innovation",
    description: "Exploring new collaborations, projects and commercial opportunities across industries.",
    items: "Strategic partnerships, project collaboration, business representation enquiries and innovation."
  }
];

const opportunities = [
  "Vehicles & automotive parts",
  "Property & real estate",
  "Machinery & industrial equipment",
  "Electronics & technology",
  "Agriculture & livestock",
  "Commodities & raw materials",
  "Construction materials",
  "Business inventory & stock",
  "Hospitality & office assets",
  "Energy & marine assets",
  "Logistics & transport",
  "Businesses & commercial projects"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General enquiry",
    message: ""
  });

  const closeMenu = () => setMenuOpen(false);

  const sendEnquiry = (e) => {
    e.preventDefault();

    const body = `
Name: ${form.name}
Email: ${form.email}
Enquiry type: ${form.subject}

Message:
${form.message}
    `;

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img src="/logo.png" alt="Shengjoe logo"
            onError={(e) => e.currentTarget.style.display = "none"} />
          <span>SHENGJOE</span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "navigation open" : "navigation"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>

          <div className="nav-dropdown">
            <a href="#services" onClick={closeMenu}>
              Services <ChevronDown size={15} />
            </a>
            <div className="dropdown-menu">
              {services.map((service) => (
                <a key={service.title} href="#services" onClick={closeMenu}>
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          <a href="#opportunities" onClick={closeMenu}>Opportunities</a>
          <a href="#partnerships" onClick={closeMenu}>Partnerships</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact Us</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="eyebrow">GLOBAL CONNECTIONS • ENDLESS POSSIBILITIES</p>
          <h1>Connecting Opportunities.<br /><span>Creating Possibilities.</span></h1>
          <p className="hero-text">
            Shengjoe connects businesses, people, products and opportunities
            across markets and industries. From sourcing and trade to logistics,
            digital services and strategic partnerships, we help bring the right
            connections together.
          </p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-gold">Explore Our Services <ArrowRight size={17} /></a>
            <a href="#contact" className="btn btn-outline">Work With Us</a>
          </div>
        </div>
        <div className="hero-mark"><Globe size={190} strokeWidth={0.7} /></div>
      </section>

      <section className="intro section">
        <p className="eyebrow">WELCOME TO SHENGJOE</p>
        <h2>One platform. Multiple opportunities.</h2>
        <p>
          We operate as a flexible business connection and services platform,
          bringing together individuals, companies, suppliers, service providers
          and organisations. Our work spans multiple industries and markets,
          allowing us to explore opportunities wherever meaningful connections
          can be created.
        </p>
      </section>

      <section id="about" className="section about-section">
        <div className="section-heading">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>About Shengjoe</h2>
        </div>
        <div className="about-grid">
          <div>
            <h3>A connection-driven business platform</h3>
            <p>
              Shengjoe is built around identifying opportunities, connecting
              the right parties and helping commercial relationships develop.
              We work across different sectors rather than limiting ourselves
              to one product, industry or geographical market.
            </p>
          </div>
          <div>
            <h3>Our approach</h3>
            <p>
              We focus on understanding client requirements, identifying
              suitable suppliers or partners, facilitating introductions and
              coordinating opportunities with relevant service providers.
              Where specialist licences are required, we work through
              appropriately qualified partners.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Our Services</h2>
          <p>Explore our business activities and areas of service.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon"><Icon size={27} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-items">{service.items}</div>
                <a href="#contact">Make an enquiry <ArrowRight size={15} /></a>
              </article>
            );
          })}
        </div>
      </section>

      <section id="opportunities" className="section opportunities-section">
        <div className="section-heading">
          <p className="eyebrow">OPEN TO OPPORTUNITIES</p>
          <h2>What We Connect</h2>
          <p>
            We welcome enquiries involving a broad range of products, assets,
            services and commercial opportunities.
          </p>
        </div>

        <div className="opportunity-grid">
          {opportunities.map((item) => (
            <div className="opportunity-item" key={item}>
              <span>◆</span> {item}
            </div>
          ))}
        </div>

        <p className="opportunity-note">
          Shengjoe facilitates connections and sourcing opportunities.
          We do not claim ownership of listed goods or assets unless expressly agreed.
        </p>
      </section>

      <section id="partnerships" className="section partnership-section">
        <p className="eyebrow">LET'S WORK TOGETHER</p>
        <h2>Partnerships That Create Value</h2>
        <p>
          We welcome collaboration with manufacturers, suppliers, distributors,
          businesses, recruitment agencies, logistics providers, tourism
          operators, creative professionals and other organisations.
        </p>
        <a href="#contact" className="btn btn-gold">Discuss a Partnership <ArrowRight size={17} /></a>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-heading">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's Connect</h2>
          <p>Tell us what you are looking for or how you would like to work with Shengjoe.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-details">
            <h3>Start a Conversation</h3>
            <p>For business enquiries, sourcing requests, partnerships and general information, contact us.</p>

            <div className="contact-line">
              <Mail size={21} />
              <div><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
            </div>

            {WHATSAPP && (
              <div className="contact-line">
                <Phone size={21} />
                <div><small>WhatsApp</small>
                  <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
                    Chat with Shengjoe
                  </a>
                </div>
              </div>
            )}
            <p className="location-note">Based in the United Arab Emirates • Connecting globally</p>
          </div>

          <form className="enquiry-form" onSubmit={sendEnquiry}>
            <label>Your Name</label>
            <input required value={form.name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              placeholder="Enter your name" />

            <label>Email Address</label>
            <input required type="email" value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              placeholder="Enter your email" />

            <label>Enquiry Type</label>
            <select value={form.subject}
              onChange={(e) => setForm({...form, subject: e.target.value})}>
              <option>General enquiry</option>
              <option>Product sourcing</option>
              <option>Clearing and forwarding</option>
              <option>Trade and business connection</option>
              <option>Tourism and events</option>
              <option>Careers and recruitment</option>
              <option>Digital and creative services</option>
              <option>Partnership proposal</option>
              <option>Other opportunity</option>
            </select>

            <label>Your Message</label>
            <textarea required rows="5" value={form.message}
              onChange={(e) => setForm({...form, message: e.target.value})}
              placeholder="How can we help?" />

            <button type="submit" className="btn btn-gold form-button">
              Send Enquiry <ArrowRight size={17} />
            </button>
            <small className="form-note">
              Your email application will open with your enquiry prepared for sending.
            </small>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <h2>SHENGJOE</h2>
            <p>Connecting Opportunities. Creating Possibilities.</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#opportunities">Opportunities</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Shengjoe. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
