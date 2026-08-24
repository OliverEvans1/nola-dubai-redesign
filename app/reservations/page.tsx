import type { Metadata } from "next";
import Image from "next/image";
import { links, venues } from "@/lib/site-data";

export const metadata: Metadata = { title: "Reservations", description: "Book NOLA City Walk or JLT through the restaurant’s live Eat App booking endpoints." };

export default function Reservations(){
 return <>
  <section className="page-hero reservation-hero"><div><span className="eyebrow light">Make a reservation</span><h1>Which NOLA<br/>are you in the mood for?</h1><p>Booking stays connected to NOLA’s live Eat App inventory. Choose your venue and continue to the official reservation flow.</p></div></section>
  <section className="booking-choice section-pad">
   <Booking venue="cityWalk" image="/images/city-terrace.webp" reserve={links.reservations.cityWalk} map={links.maps.cityWalk}/>
   <Booking venue="jlt" image="/images/jlt-bar.webp" reserve={links.reservations.jlt} map={links.maps.jlt}/>
  </section>
  <section className="booking-terms section-pad"><h2>Before you book</h2><div className="terms-grid"><p>Online reservations are limited to a maximum of 8 guests. For larger groups, contact the restaurant directly.</p><p>Tables are held for up to 15 minutes past the reservation time. Standard dining duration is up to 3 hours.</p><p>Smart casual dress code. Family friendly. Some bookings may involve age-restricted access — contact the venue for clarification.</p><p>Smoking and non-smoking seating is available; cigarettes, cigars and cigarillos are restricted to designated outdoor seating.</p></div></section>
 </>;
}

function Booking({venue,image,reserve,map}:{venue:"cityWalk"|"jlt";image:string;reserve:string;map:string}){
 const v=venues[venue];
 return <article className="booking-card"><div className="booking-photo"><Image src={image} alt={v.name} fill sizes="(max-width: 850px) 100vw, 50vw"/></div><div className="booking-copy"><span className="eyebrow">{v.name}</span><h2>{v.shortName}</h2><p>{v.address}</p><p>{v.hours}</p><div className="booking-links"><a className="btn btn-red" href={reserve} target="_blank" rel="noreferrer">Check live availability ↗</a><a href={v.phoneHref}>{v.phone}</a><a href={map} target="_blank" rel="noreferrer">Directions ↗</a></div></div></article>
}
