import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  MapPin,
  Phone,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";
import { enquiryMessage, fleet, localDate, services, whatsapp } from "./content";

export function ServiceSelect({
  value = "",
  required = false,
}: {
  value?: string;
  required?: boolean;
}) {
  const options = [...services.map((s) => s.title), "Corporate rental", "Not sure yet"];
  return (
    <select name="service" defaultValue={options.includes(value) ? value : ""} required={required}>
      <option value="">Select rental type</option>
      {options.map((s) => (
        <option key={s}>{s}</option>
      ))}
    </select>
  );
}

export function VehicleSelect({ value = "" }: { value?: string }) {
  const options = ["Sedans", "SUVs", "Vans", ...fleet.map((v) => v.name)];
  return (
    <select name="vehicle" defaultValue={options.includes(value) ? value : ""}>
      <option value="">Any vehicle</option>
      {options.map((s) => (
        <option key={s} value={s}>
          {fleet.some((v) => v.name === s) ? `${s} (illustrative)` : s}
        </option>
      ))}
    </select>
  );
}

function DateFields({ quick, initial = "" }: { quick?: boolean; initial?: string }) {
  const [params] = useSearchParams();
  const [pickup, setPickup] = useState(initial);
  const validReturn = params.get("return") ?? "";
  return (
    <>
      <label>
        {quick && <CalendarDays />}
        <span>Pickup date</span>
        <input
          type="date"
          name="pickup"
          min={localDate()}
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          required={!quick}
        />
      </label>
      <label>
        {quick && <CalendarDays />}
        <span>Return date</span>
        <input
          type="date"
          name="return"
          min={pickup || localDate()}
          defaultValue={validReturn}
          required={!quick}
        />
      </label>
    </>
  );
}

export function QuickEnquiry() {
  const navigate = useNavigate();
  function next(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const filled = new URLSearchParams();
    for (const [k, v] of new FormData(e.currentTarget))
      if (v && k !== "phone") filled.set(k, String(v));
    navigate(`/contact?${filled}`, {
      state: { phone: new FormData(e.currentTarget).get("phone") },
    });
  }
  return (
    <section className="quick-shell wrap" aria-label="Start a rental enquiry" id="start-enquiry">
      <form className="quick-form" onSubmit={next}>
        <label>
          <SlidersHorizontal />
          <span>Rental type</span>
          <ServiceSelect />
        </label>
        <label>
          <CarFront />
          <span>Vehicle</span>
          <VehicleSelect />
        </label>
        <DateFields quick />
        <label>
          <MapPin />
          <span>Pickup location</span>
          <input name="location" placeholder="e.g. Langata" maxLength={120} />
        </label>
        <label>
          <Phone />
          <span>Contact</span>
          <input name="phone" type="tel" placeholder="Phone number" maxLength={28} />
        </label>
        <button className="btn btn-solid" type="submit">
          Find your ride <ArrowRight size={16} />
        </button>
      </form>
      <p className="quick-note">
        Start an enquiry. Vehicle availability is confirmed directly by Fahari Wheels.
      </p>
    </section>
  );
}

export default function EnquiryForm({ initialPhone = "" }: { initialPhone?: string }) {
  const [params] = useSearchParams();
  const [ready, setReady] = useState("");
  const param = (name: string) => (params.get(name) ?? "").slice(0, 120);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setReady(whatsapp(enquiryMessage(new FormData(e.currentTarget))));
  }
  return (
    <form className="form-panel" onSubmit={prepare} onChange={() => ready && setReady("")}>
      <h2>Request a car.</h2>
      <p>
        Prepare your enquiry here, then send it to Fahari Wheels on WhatsApp. This does not reserve
        a vehicle.
      </p>
      <div className="contact-fields">
        <label>
          <span>Full name *</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>Telephone *</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={initialPhone}
            pattern="\+?[0-9 .\-\(\)]{7,25}"
            title="Enter a telephone number with 7 to 25 characters, including any country code."
            required
          />
        </label>
        <label className="full">
          <span>Email address</span>
          <input type="email" name="email" autoComplete="email" maxLength={160} />
        </label>
        <label>
          <span>Rental type *</span>
          <ServiceSelect required value={param("service")} />
        </label>
        <label>
          <span>Preferred vehicle</span>
          <VehicleSelect value={param("vehicle")} />
        </label>
        <DateFields initial={param("pickup")} />
        <label>
          <span>Pickup location *</span>
          <input name="location" defaultValue={param("location")} maxLength={120} required />
        </label>
        <label>
          <span>Destination or intended use</span>
          <input name="destination" maxLength={150} />
        </label>
        <label className="full">
          <span>Additional requirements</span>
          <textarea name="notes" rows={3} maxLength={1000} />
        </label>
      </div>
      {ready ? (
        <div className="ready" role="status">
          <p>Your message is ready. Open WhatsApp and press Send to contact Fahari Wheels.</p>
          <a className="btn btn-solid" href={ready} target="_blank" rel="noreferrer">
            Open WhatsApp <MessageCircle size={16} />
          </a>
        </div>
      ) : (
        <button className="btn btn-solid" type="submit">
          Prepare enquiry <ArrowRight size={16} />
        </button>
      )}
    </form>
  );
}
