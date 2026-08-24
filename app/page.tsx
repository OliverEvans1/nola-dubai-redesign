import Image from "next/image";
import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { links, remoteImages, venues } from "@/lib/site-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      name: venues.cityWalk.name,
      servesCuisine: ["Creole", "Cajun", "New Orleans"],
      telephone: venues.cityWalk.phone,
      email: venues.cityWalk.email,
      address: { "@type": "PostalAddress", streetAddress: "C2, City Walk", addressLocality: "Dubai", addressCountry: "AE" },
      url: "https://www.noladubai.com/city-walk",
      menu: "https://www.noladubai.com/menus?venue=city-walk",
      acceptsReservations: links.reservations.cityWalk,
    },
    {
      "@type": "Restaurant",
      name: venues.jlt.name,
      servesCuisine: ["Creole", "Cajun", "New Orleans"],
      telephone: venues.jlt.phone,
      email: venues.jlt.email,
      address: { "@type": "PostalAddress", streetAddress: "Cluster P, Jumeirah Lakes Towers", addressLocality: "Dubai", addressCountry: "AE" },
      url: "https://www.noladubai.com/jlt",
      menu: "https://www.noladubai.com/menus?venue=jlt",
      acceptsReservations: links.reservations.jlt,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero-home">
        <Image src="/images/nola-hero.webp" alt="NOLA Bijou Bistro & Bar interior" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">19th-century New Orleans · French influence · Caribbean energy</p>
          <h1><span>Laissez les</span><span>bon temps</span><span>rouler.</span></h1>
          <div className="hero-bottomline"><p>Two houses. One NOLA spirit. Food made for sharing, colorful cocktails and jazz from daylight into late night.</p><div className="hero-actions"><Link className="btn btn-red" href="/reservations">Reserve a table</Link><Link className="text-link" href="/menus">See the menus ↗</Link></div></div>
        </div>
        <div className="hero-stamp">cultivating<br />good times</div>
      </section>

      <section className="paper-story section-pad">
        <div className="story-copy"><span className="eyebrow">Oozing nostalgia</span><h2>Not a theme. A point of view.</h2><p>Drawing inspiration from 19th-century New Orleans, NOLA layers French influence, Caribbean energy and Southern flair into a Dubai rhythm of its own.</p><p className="script-note">Come early. Stay late. Let the room change around you.</p></div>
        <div className="scrap-collage">
          <figure className="scrap scrap-a"><Image src="/images/city-food.webp" alt="NOLA cocktails and food" fill sizes="(max-width: 800px) 70vw, 26vw" /><figcaption>Color, generosity, conviviality.</figcaption></figure>
          <figure className="scrap scrap-b"><Image src={remoteImages.cityLamp} alt="NOLA City Walk interior detail" fill sizes="(max-width: 800px) 55vw, 18vw" /></figure>
          <figure className="scrap scrap-c"><Image src="/images/jlt-food.webp" alt="NOLA JLT sharing table" fill sizes="(max-width: 800px) 60vw, 20vw" /></figure>
        </div>
      </section>

      <section className="venue-split section-pad">
        <article className="venue-panel venue-city"><Image src="/images/city-terrace.webp" alt="NOLA City Walk terrace" fill sizes="(max-width: 900px) 100vw, 50vw" /><div className="panel-overlay" /><div className="panel-copy"><span className="eyebrow light">Nola Bijou Bistro & Bar</span><h2>City Walk</h2><p>{venues.cityWalk.descriptor}</p><div><Link className="btn btn-paper" href="/city-walk">Enter City Walk</Link><a className="text-link light-link" href={links.reservations.cityWalk} target="_blank" rel="noreferrer">Book ↗</a></div></div></article>
        <article className="venue-panel venue-jlt"><Image src="/images/jlt-bar.webp" alt="NOLA JLT bar" fill sizes="(max-width: 900px) 100vw, 50vw" /><div className="panel-overlay" /><div className="panel-copy"><span className="eyebrow light">Nola Eatery & Social House</span><h2>JLT</h2><p>{venues.jlt.descriptor}</p><div><Link className="btn btn-paper" href="/jlt">Enter JLT</Link><a className="text-link light-link" href={links.reservations.jlt} target="_blank" rel="noreferrer">Book ↗</a></div></div></article>
      </section>

      <section className="happenings section-pad">
        <div className="section-title"><span className="eyebrow">What’s happenin’</span><h2>Pick your reason.<br />NOLA supplies the rest.</h2></div>
        <div className="event-tape">
          <Link href="/whats-on#business-lunch" className="event-slip orange"><small>City Walk</small><strong>Business lunch</strong><span>Mon–Fri · from AED 115</span></Link>
          <Link href="/whats-on#happy-hour" className="event-slip green"><small>Both venues</small><strong>Happy hour</strong><span>Daily · 5–7pm</span></Link>
          <Link href="/whats-on#ladies-night" className="event-slip pink"><small>JLT Tue · City Walk Wed</small><strong>Ladies night</strong><span>7–11pm</span></Link>
          <Link href="/whats-on#live-jazz" className="event-slip blue"><small>Music is the pulse</small><strong>Live jazz</strong><span>JLT · Tue & Sat</span></Link>
        </div>
      </section>

      <section className="music-feature section-pad">
        <div className="music-image"><Image src={remoteImages.sax} alt="Saxophone player" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="music-copy"><span className="eyebrow light">From day into late night</span><h2>Jazz, soul & the room changing gear.</h2><p>NOLA revolves around music. Expect live performances from the loved Nuvo Soul band, jazz and soul, plus high-energy sets from the resident DJ.</p><Link className="btn btn-red" href="/whats-on#live-jazz">See what’s on</Link></div>
      </section>

      <Newsletter />
    </>
  );
}
