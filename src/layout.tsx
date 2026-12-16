import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ArrowRight, ChevronDown, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { directions, fleet, phone, services, tel, whatsapp } from "./content";

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Fahari Wheels home">
      <span>
        FAHARI<span className="wordmark-accent">.</span>
      </span>
      <span>W H E E L S</span>
    </Link>
  );
}

function Navbar({ home }: { home: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setMenu(false);
    setShowServices(false);
  }, [location.key]);
  return (
    <header
      className={`site-header${!home || scrolled || menu ? " solid" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setShowServices(false);
          setMenu(false);
        }
      }}
    >
      <div className="nav-inner wrap">
        <Wordmark />
        <button
          className="menu-toggle"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={menu ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/fleet">Our Fleet</NavLink>
          <div className="nav-dropdown">
            <button
              className={location.pathname.startsWith("/services") ? "active" : ""}
              onClick={() => setShowServices(!showServices)}
              aria-expanded={showServices}
              aria-controls="service-menu"
            >
              Services <ChevronDown size={12} />
            </button>
            <div className="dropdown" id="service-menu" hidden={!showServices}>
              {services.map((s) => (
                <Link key={s.id} to={`/services/${s.id}`}>
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link className="btn nav-cta-mobile" to="/contact">
            Request a car <ArrowRight size={15} />
          </Link>
        </nav>
        <Link className="btn btn-nav" to="/contact">
          Request a car <ArrowRight size={15} />
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Wordmark />
          <p>
            Comfortable, reliable vehicle hire for business, leisure and the journeys in between.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/fleet">Our Fleet</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Request a Rental</Link>
          {fleet.map((v) => (
            <Link key={v.id} to={`/fleet?category=${v.id}`}>
              {v.category}
            </Link>
          ))}
        </div>
        <div>
          <h2>Services</h2>
          {services.map((s) => (
            <Link key={s.id} to={`/services/${s.id}`}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={tel}>
            <Phone size={14} /> {phone}
          </a>
          <a href={directions} target="_blank" rel="noreferrer">
            <MapPin size={14} /> Langata, Nairobi
          </a>
          <a href={directions} target="_blank" rel="noreferrer">
            Find us on Google Maps
          </a>
          <a href={whatsapp()} target="_blank" rel="noreferrer">
            WhatsApp Fahari Wheels
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          Website concept by <strong>Sennexa Technologies</strong>
          <small>Revenue engineering. Always on.</small>
        </span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms and Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Navbar home={location.pathname === "/"} />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
      <a
        className="whatsapp-float"
        href={whatsapp()}
        aria-label="Contact Fahari Wheels on WhatsApp"
        title="WhatsApp Fahari Wheels"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={23} />
      </a>
    </>
  );
}
