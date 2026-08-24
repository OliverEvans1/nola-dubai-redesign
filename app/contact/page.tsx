import type { Metadata } from "next";
import { links, venues } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact NOLA Dubai at City Walk and JLT.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero">
        <div>
          <span className="eyebrow light">Get in touch</span>
          <h1>
            Two addresses.
            <br />
            One good-time policy.
          </h1>
        </div>
      </section>

      <section className="contact-page section-pad">
        <VenueContact venue="cityWalk" />
        <VenueContact venue="jlt" />
      </section>
    </>
  );
}

function VenueContact({
  venue,
}: {
  venue: "cityWalk" | "jlt";
}) {
  const v = venues[venue];

  return (
    <article>
      <span className="eyebrow">{v.name}</span>

      <h2>{v.shortName}</h2>

      <p>{v.address}</p>
      <p>{v.hours}</p>

      <a href={v.phoneHref}>{v.phone}</a>

      <a href={`mailto:${v.email}`}>
        {v.email}
      </a>

      <a
        href={links.maps[venue]}
        target="_blank"
        rel="noreferrer"
      >
        Google Maps ↗
      </a>

      <a
        className="btn btn-red"
        href={links.reservations[venue]}
        target="_blank"
        rel="noreferrer"
      >
        Reserve ↗
      </a>
    </article>
  );
}
