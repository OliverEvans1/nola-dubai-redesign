import Image from "next/image";
import Link from "next/link";
import { links, menuPdfs, remoteImages, venues } from "@/lib/site-data";

type VenueKey = "cityWalk" | "jlt";

export function VenuePage({ venue }: { venue: VenueKey }) {
  const data = venues[venue];
  const isCity = venue === "cityWalk";
  const reserve = links.reservations[venue];
  const map = links.maps[venue];
  const gallery = isCity
    ? ["/images/city-terrace.webp", remoteImages.cityBar, remoteImages.cityWaiter, remoteImages.cityLongTable, remoteImages.cityArt]
    : ["/images/jlt-bar.webp", remoteImages.jltPatio, "/images/jlt-food.webp", remoteImages.jltSeating, remoteImages.jltGarden];

  return (
    <>
      <section className={`venue-hero ${isCity ? "city" : "jlt"}`}>
        <Image src={isCity ? "/images/city-terrace.webp" : "/images/jlt-bar.webp"} alt={`${data.name} venue`} fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="venue-hero-copy"><span className="eyebrow light">{data.name}</span><h1>{data.shortName}</h1><p>{data.descriptor}</p><div><a className="btn btn-red" href={reserve} target="_blank" rel="noreferrer">Reserve on Eat App</a><a className="text-link light-link" href={map} target="_blank" rel="noreferrer">Directions ↗</a></div></div>
      </section>

      <section className="venue-story section-pad">
        <div><span className="eyebrow">The house</span><h2>{isCity ? "A rural New Orleans colonial house, reimagined in Dubai." : "Old Southern hospitality, made social."}</h2></div>
        <div className="long-copy">{isCity ? <><p>Guests enter a setting that is chic yet intimate, with moody stairs and art walls inspired by 19th-century collectors’ homes.</p><p>At the center is the marble-top jewel-box bar, detailed with carved wood and deliberately off-beat touches. The menu is generous and convivial: sharing plates, raw-bar seafood and signature mains.</p></> : <><p>NOLA JLT brings Louisiana-style hospitality into a convivial neighbourhood setting, backed by diverse, colorful cocktails.</p><p>The menu takes cues from New Orleans’ vibrant culinary scene and adds sophistication to Creole and Cajun traditions — expressive flavors without losing the easygoing spirit.</p></>}</div>
      </section>

      <section className="offer-stack section-pad">
        <div className="section-title"><span className="eyebrow">Reasons to come by</span><h2>Different hour.<br />Different NOLA.</h2></div>
        <div className="offer-list">{data.offers.map((o, i) => <article className={`offer-row row-${i}`} key={o.title}><span>0{i+1}</span><h3>{o.title}</h3><p>{o.detail}</p><small>{o.note}</small></article>)}</div>
      </section>

      <section className="gallery-rail" aria-label={`${data.shortName} gallery`}>
        {gallery.map((src, i) => <figure key={src} className={`gallery-shot shot-${i}`}><Image src={src} alt={`${data.shortName} atmosphere ${i+1}`} fill sizes="(max-width: 700px) 78vw, 30vw" /></figure>)}
      </section>

      <section className="menu-callout section-pad"><div><span className="eyebrow">Eat & drink</span><h2>{isCity ? "Raw bar, little plates, big mains." : "Creole roots. Cajun heat. NOLAtails."}</h2></div><div className="menu-links">{menuPdfs[venue].slice(0, 5).map((m)=><a href={m.href} target="_blank" rel="noreferrer" key={m.label}>{m.label}<span>PDF ↗</span></a>)}<Link className="btn btn-red" href={`/menus?venue=${isCity ? "city-walk" : "jlt"}`}>All menus</Link></div></section>

      <section className="contact-band section-pad"><div><span className="eyebrow light">Find us</span><h2>{data.address}</h2><p>{data.hours}</p></div><div className="contact-actions"><a href={data.phoneHref}>{data.phone}</a><a href={`mailto:${data.email}`}>{data.email}</a><a href={map} target="_blank" rel="noreferrer">Open in Google Maps ↗</a><a className="btn btn-paper" href={reserve} target="_blank" rel="noreferrer">Reserve a table</a></div></section>
    </>
  );
}
