import { useEffect } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CarFront,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import { address, directions, fleet, phone, services, tel, whatsapp } from "./content";
import EnquiryForm, { QuickEnquiry } from "./enquiry";

const image = (name: string) => `/images/${name}.webp`;
const contactLink = (fields: Record<string, string>) => `/contact?${new URLSearchParams(fields)}`;
const homeDescription =
  "Explore sedan, SUV and van hire in Nairobi with Fahari Wheels, plus chauffeur services, airport transfers and long-term rental enquiries.";

function Meta({ title, description = homeDescription }: { title: string; description?: string }) {
  const { pathname } = useLocation();
  const origin = import.meta.env.VITE_SITE_ORIGIN?.replace(/\/$/, "");
  const canonical = origin ? `${origin}${pathname}` : "";
  const fullTitle = `${title} | Fahari Wheels`;
  useEffect(() => {
    document.title = fullTitle;
    for (const [selector, value] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', fullTitle],
      ['meta[property="og:description"]', description],
    ]) {
      const tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (tag) tag.content = value;
    }
  }, [fullTitle, description]);
  return (
    <>
      <meta property="og:type" content="website" />
      {canonical && (
        <>
          <link rel="canonical" href={canonical} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={`${origin}${image("hero")}`} />
        </>
      )}
    </>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function TextLink({ to, children }: { to: string; children: string }) {
  return (
    <Link className="text-link" to={to}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}

function Hero() {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 700px)" srcSet={image("hero-small")} />
        <img
          src={image("hero")}
          alt="Illustrative luxury SUV overlooking a mountain valley at dusk"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Eyebrow>Premium vehicle hire · Nairobi</Eyebrow>
          <h1>
            The art of
            <br /> <em>the journey.</em>
          </h1>
          <p>
            Discover a better way to travel. Comfortable and reliable vehicle hire for business,
            leisure and every journey in between.
          </p>
          <div className="actions">
            <Link className="btn btn-solid" to="/fleet">
              Explore our fleet <ArrowRight size={17} />
            </Link>
            <Link className="btn btn-outline" to="/contact">
              Request a car <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-foot">
          <span>
            <MapPin size={15} /> Nairobi, Kenya
          </span>
          <a href="#start-enquiry">
            Scroll to explore <span className="down-line" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Intro({ full = false }: { full?: boolean }) {
  return (
    <section className="wrap intro section-space">
      <figure className="intro-image">
        <img
          loading="lazy"
          src={image("journey")}
          alt="Illustrative SUV on a winding road in the Kenyan highlands"
        />
        <figcaption>
          <span /> THE JOURNEY IS YOURS
        </figcaption>
      </figure>
      <div className="intro-copy">
        <Eyebrow>01 / The Fahari experience</Eyebrow>
        <h2>
          Drive with
          <br /> <em>confidence.</em>
        </h2>
        <p>
          Fahari Wheels is committed to providing quality vehicle hire experiences through reliable,
          comfortable and well-maintained vehicles.
        </p>
        <p>
          Whether travelling for business or pleasure, discover rental options designed around your
          journey.
        </p>
        {full ? (
          <TextLink to="/contact">Talk to Fahari Wheels</TextLink>
        ) : (
          <TextLink to="/about">Discover Fahari Wheels</TextLink>
        )}
      </div>
    </section>
  );
}

function VehicleCard({ vehicle, index }: { vehicle: (typeof fleet)[number]; index: number }) {
  return (
    <article className="vehicle-card">
      <Link
        className="vehicle-image"
        to={`/fleet/${vehicle.id}`}
        aria-label={`View ${vehicle.name} demonstration vehicle`}
      >
        <img loading="lazy" src={image(vehicle.id)} alt={vehicle.alt} />
        <span>Illustrative</span>
      </Link>
      <div className="vehicle-copy">
        <span className="micro">
          0{index + 1} / {vehicle.category}
        </span>
        <h3>
          <Link to={`/fleet/${vehicle.id}`}>{vehicle.name}</Link>
        </h3>
        <p>{vehicle.description}</p>
        <TextLink to={`/fleet/${vehicle.id}`}>View details</TextLink>
      </div>
    </article>
  );
}

function FleetShowcase({ full = false }: { full?: boolean }) {
  const [params, setParams] = useSearchParams();
  const filter = params.get("category") ?? "";
  return (
    <section className={`fleet-section ${full ? "fleet-full" : ""}`} id="fleet">
      <div className="wrap section-space">
        {!full && (
          <div className="section-heading">
            <div>
              <Eyebrow>02 / The showroom</Eyebrow>
              <h2>
                Find your <em>kind of ride.</em>
              </h2>
            </div>
            <TextLink to="/fleet">Explore all vehicles</TextLink>
          </div>
        )}
        <div className="fleet-toolbar">
          <div className="filters" aria-label="Filter by vehicle category">
            {[{ id: "", category: "All vehicles" }, ...fleet].map((v) => (
              <button
                key={v.id}
                aria-pressed={
                  filter === v.id || (!fleet.some((item) => item.id === filter) && !v.id)
                }
                onClick={() =>
                  setParams(v.id ? { category: v.id } : {}, {
                    replace: true,
                    preventScrollReset: true,
                  })
                }
              >
                {v.category}
              </button>
            ))}
          </div>
          <p>Illustrative catalogue · Not live inventory</p>
        </div>
        <div className="fleet-grid" aria-live="polite">
          {fleet.map((vehicle, index) =>
            !fleet.some((v) => v.id === filter) || vehicle.id === filter ? (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}

function ServiceShowcase() {
  return (
    <section className="services-section">
      <div className="wrap section-space">
        <div className="section-heading">
          <div>
            <Eyebrow>03 / Our services</Eyebrow>
            <h2>
              Travel <em>your way.</em>
            </h2>
          </div>
          <p>
            From your first mile to the road ahead, explore hire options for the way you need to
            travel.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.id}>
              <img loading="lazy" src={image(s.id)} alt={s.alt} />
              <div className="service-copy">
                <span className="micro">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <TextLink to={`/services/${s.id}`}>{s.action}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Priorities() {
  const values = [
    {
      Icon: CarFront,
      title: "Vehicle quality",
      text: "Explore sedans, SUVs and vans to match different journeys.",
    },
    {
      Icon: ShieldCheck,
      title: "Safety & comfort",
      text: "Reliability, safety and comfort are priorities for every hire.",
    },
    {
      Icon: Wrench,
      title: "Regular maintenance",
      text: "Fahari Wheels regularly services and maintains its vehicles.",
    },
    {
      Icon: HeartHandshake,
      title: "Customer experience",
      text: "Share your travel plans to discuss a hire option that suits you.",
    },
  ];
  return (
    <section className="wrap priorities section-space">
      <Eyebrow>04 / Why Fahari Wheels</Eyebrow>
      <h2>
        More than a ride. <em>A better journey.</em>
      </h2>
      <div className="priorities-grid">
        {values.map(({ Icon, title, text }) => (
          <div key={title}>
            <Icon size={26} strokeWidth={1.4} />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="reviews">
      <div className="wrap section-space">
        <div>
          <Eyebrow>05 / Customer experiences</Eyebrow>
          <h2>
            Trust built through
            <br />
            <em>every journey.</em>
          </h2>
        </div>
        <div className="rating">
          <div className="stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={17} fill="currentColor" />
            ))}
          </div>
          <p>
            <strong>5.0</strong> / 5 <span>·</span> 51 Google reviews
          </p>
          <small>
            Supplied Google Business snapshot. See Google for the latest rating and reviews.
          </small>
          <a className="text-link" href={directions} target="_blank" rel="noreferrer">
            Find Fahari Wheels on Google <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Corporate() {
  return (
    <section className="corporate">
      <div className="wrap corporate-grid section-space">
        <div>
          <Eyebrow>06 / Business & extended hire</Eyebrow>
          <h2>
            Mobility that works
            <br />
            <em>for your business.</em>
          </h2>
          <p>
            Explore vehicle rental arrangements for your business and longer-term transport
            requirements.
          </p>
          <Link className="btn btn-solid" to={contactLink({ service: "Corporate rental" })}>
            Discuss a rental requirement <ArrowRight size={16} />
          </Link>
        </div>
        <img
          loading="lazy"
          src={image("long-term")}
          alt="Illustrative executive sedan outside a modern office"
        />
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing">
      <div className="wrap section-space">
        <Eyebrow>Make it your journey</Eyebrow>
        <h2>
          Your next journey <em>starts here.</em>
        </h2>
        <p>
          Tell us where you are going and let Fahari Wheels help you explore the right vehicle
          rental option.
        </p>
        <div className="actions">
          <Link className="btn btn-solid" to="/contact">
            Request a car <ArrowRight size={16} />
          </Link>
          <a className="btn btn-outline" href={tel}>
            Call Fahari Wheels <Phone size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Meta title="Car Hire in Nairobi, Kenya" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoRental",
          name: "Fahari Wheels",
          telephone: "+254724568989",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Langata, Sultan Suits, Ngong View Road",
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
        })}
      </script>
      <Hero />
      <QuickEnquiry />
      <Intro />
      <FleetShowcase />
      <ServiceShowcase />
      <Priorities />
      <Reviews />
      <Corporate />
      <Closing />
    </>
  );
}

function PageHead({
  label,
  title,
  accent,
  copy,
}: {
  label: string;
  title: string;
  accent?: string;
  copy?: string;
}) {
  useEffect(() => {
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  }, [title]);
  return (
    <section className="page-head">
      <div className="wrap">
        <Eyebrow>{label}</Eyebrow>
        <h1 tabIndex={-1}>
          {title}
          {accent && (
            <>
              {" "}
              <em>{accent}</em>
            </>
          )}
        </h1>
        {copy && <p>{copy}</p>}
      </div>
    </section>
  );
}

export function FleetPage() {
  return (
    <>
      <Meta
        title="Sedan, SUV & Van Hire in Nairobi"
        description="Browse Fahari Wheels’ illustrative sedan, SUV and van catalogue and start a Nairobi vehicle hire enquiry."
      />
      <PageHead
        label="The showroom · Nairobi"
        title="Our"
        accent="fleet."
        copy="Explore sedans, SUVs and vans, and tell us what kind of vehicle you need for your journey."
      />
      <FleetShowcase full />
      <Closing />
    </>
  );
}

export function VehiclePage() {
  const { vehicleId } = useParams();
  const vehicle = fleet.find((v) => v.id === vehicleId);
  if (!vehicle) return <NotFound />;
  const other = fleet.filter((v) => v.id !== vehicle.id);
  return (
    <>
      <Meta title={`${vehicle.name} Hire in Nairobi`} description={vehicle.description} />
      <PageHead label={`${vehicle.category} · Illustrative vehicle`} title={vehicle.name} />
      <section className="wrap detail-grid section-space">
        <figure>
          <a
            href={image(vehicle.id)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open larger image of ${vehicle.name}`}
          >
            <img className="detail-image" src={image(vehicle.id)} alt={vehicle.alt} />
          </a>
          <figcaption>Illustrative photography · Select the image to enlarge</figcaption>
        </figure>
        <div className="detail-copy">
          <Eyebrow>About this vehicle category</Eyebrow>
          <h2>
            Is it right for <em>your journey?</em>
          </h2>
          <p>{vehicle.description}</p>
          <p className="notice">
            This demonstration listing is not actual Fahari Wheels inventory. Confirm specific
            models, features, rates and availability directly with the business.
          </p>
          <div className="actions">
            <Link className="btn btn-dark" to={contactLink({ vehicle: vehicle.name })}>
              Enquire about this option <ArrowRight size={16} />
            </Link>
            <a
              className="text-link"
              href={whatsapp(
                `Hello Fahari Wheels, I would like to enquire about hiring a vehicle in the ${vehicle.category} category.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask on WhatsApp <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>
      <section className="fleet-section">
        <div className="wrap section-space">
          <div className="section-heading">
            <h2>
              Explore other <em>options.</em>
            </h2>
            <TextLink to="/fleet">Back to the showroom</TextLink>
          </div>
          <div className="fleet-grid">
            {other.map((v) => (
              <VehicleCard key={v.id} vehicle={v} index={fleet.indexOf(v)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ServicePage() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);
  if (!service) return <NotFound />;
  return (
    <>
      <Meta title={`${service.title} in Nairobi`} description={service.summary} />
      <PageHead label="How we help · Nairobi" title={service.title} copy={service.summary} />
      <section className="wrap detail-grid section-space">
        <img className="detail-image" src={image(service.id)} alt={service.alt} />
        <div className="detail-copy">
          <Eyebrow>Plan your journey</Eyebrow>
          <h2>{service.lead}</h2>
          <p>{service.detail}</p>
          <div className="actions">
            <Link className="btn btn-dark" to={contactLink({ service: service.title })}>
              {service.action} <ArrowRight size={16} />
            </Link>
            <a
              className="text-link"
              href={whatsapp(
                `Hello Fahari Wheels, I would like to enquire about ${service.title.toLowerCase()}.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask on WhatsApp <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </section>
      {service.id === "long-term" && <Corporate />}
      <ServiceShowcase />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <Meta
        title="About Our Nairobi Car Hire Service"
        description="Fahari Wheels is a Nairobi car hire service focused on reliable, safe, comfortable and regularly maintained vehicles."
      />
      <PageHead
        label="Our approach · Nairobi"
        title="About"
        accent="Fahari Wheels."
        copy="Quality vehicle hire for business, pleasure and every journey in between."
      />
      <Intro full />
      <Priorities />
      <Closing />
    </>
  );
}

export function ContactPage() {
  const location = useLocation();
  return (
    <>
      <Meta
        title="Contact & Rental Enquiries in Nairobi"
        description="Request a vehicle hire enquiry and contact Fahari Wheels by WhatsApp or telephone in Langata, Nairobi."
      />
      <PageHead
        label="Contact · Nairobi"
        title="Let’s plan"
        accent="your journey."
        copy="Tell us what you need and reach Fahari Wheels directly."
      />
      <section className="wrap contact-grid section-space">
        <EnquiryForm
          key={location.key}
          initialPhone={typeof location.state?.phone === "string" ? location.state.phone : ""}
        />
        <aside className="contact-aside">
          <Eyebrow>Talk to Fahari Wheels</Eyebrow>
          <h2>
            Here to <em>help.</em>
          </h2>
          <dl>
            <dt>
              <Phone size={16} /> Telephone
            </dt>
            <dd>
              <a href={tel}>{phone}</a>
            </dd>
            <dt>
              <MapPin size={16} /> Location
            </dt>
            <dd>
              {address}
              <br />
              <a className="text-link" href={directions} target="_blank" rel="noreferrer">
                Get directions <ArrowUpRight size={16} />
              </a>
            </dd>
          </dl>
          <p>Confirm current opening hours directly before visiting.</p>
          <a className="btn btn-dark" href={whatsapp()} target="_blank" rel="noreferrer">
            Chat on WhatsApp <MessageCircle size={16} />
          </a>
        </aside>
      </section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <Meta
        title="Privacy Policy"
        description="How contact details are handled in the Fahari Wheels website concept."
      />
      <PageHead label="Website information" title="Privacy" accent="policy." />
      <section className="wrap minor-page section-space">
        <h2>Enquiry information</h2>
        <p>
          This demonstration site does not submit or store enquiries on a website backend. The
          enquiry form prepares a message on your device. If you choose to open WhatsApp, the
          prepared message is passed to WhatsApp and you can choose whether to send it to Fahari
          Wheels.
        </p>
        <p>
          Third-party services, including WhatsApp and Google Maps, have their own privacy policies.
          For questions about how Fahari Wheels handles messages it receives,{" "}
          <Link to="/contact">contact the business directly</Link>.
        </p>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <Meta
        title="Terms and Conditions"
        description="Demonstration website terms and rental enquiry information for Fahari Wheels."
      />
      <PageHead label="Website information" title="Terms and" accent="conditions." />
      <section className="wrap minor-page section-space">
        <h2>Demonstration website</h2>
        <p>
          Vehicle images and showroom entries are illustrative. This website does not display live
          availability or approved rates and does not accept payments or reserve vehicles.
        </p>
        <p>
          Confirm rental terms, availability and the details of any proposed arrangement directly
          with <Link to="/contact">Fahari Wheels</Link>.
        </p>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <Meta title="Page Not Found" />
      <PageHead
        label="404"
        title="Off the beaten"
        accent="track."
        copy="We couldn’t find the page you were looking for."
      />
      <div className="wrap section-space">
        <TextLink to="/">Back to the homepage</TextLink>
      </div>
    </>
  );
}
