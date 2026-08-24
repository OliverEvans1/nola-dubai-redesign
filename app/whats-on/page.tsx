import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { menuPdfs, remoteImages } from "@/lib/site-data";

export const metadata: Metadata = { title: "What’s on", description: "Business lunch, happy hour, ladies night and live jazz at NOLA Dubai." };

export default function WhatsOn(){
 return <>
  <section className="page-hero page-hero-events"><div><span className="eyebrow light">NOLA, by the hour</span><h1>Come for one thing.<br/>Stay for the room.</h1><p>Lunch turns into drinks. Drinks find the band. That’s the point.</p></div></section>
  <section className="event-editorial section-pad">
   <Event id="business-lunch" number="01" label="City Walk" title="Business lunch" time="Monday–Friday · 12:00pm–3:45pm" copy="Two courses for AED 115 or three for AED 135, with dishes spanning char-grilled broccoli, guacanola, blackened salmon, spring chicken and more." href={menuPdfs.cityWalk[2].href} image="/images/city-food.webp" tone="orange" />
   <Event id="happy-hour" number="02" label="Both venues" title="Happy hour" time="Daily · 5–7pm" copy="The easy transition from afternoon into evening. City Walk and JLT both run daily happy hour, with selected drinks and NOLA’s signature social energy." href="/reservations" image={remoteImages.cityCocktail} tone="green" />
   <Event id="ladies-night" number="03" label="JLT Tuesday · City Walk Wednesday" title="Southern Belle’s" time="7–11pm" copy="Ladies night moves across the week: Tuesday at JLT and Wednesday at City Walk. The current Southern Belle’s menu pairs food with complimentary beverages and group dining offers." href={menuPdfs.cityWalk[5].href} image="/images/jlt-food.webp" tone="pink" />
   <Event id="live-jazz" number="04" label="Music" title="Live jazz" time="JLT · Tuesday & Saturday" copy="NOLA’s sound is rooted in jazz and neighboring genres, with live performance, Nuvo Soul and resident-DJ energy shaping the room from day into late night." href="/reservations" image={remoteImages.sax} tone="blue" />
  </section>
 </>;
}

function Event({id,number,label,title,time,copy,href,image,tone}:{id:string;number:string;label:string;title:string;time:string;copy:string;href:string;image:string;tone:string}){
 const external=href.startsWith("http");
 return <article id={id} className={`editorial-event ${tone}`}><div className="event-number">{number}</div><div className="event-photo"><Image src={image} alt={title} fill sizes="(max-width: 800px) 100vw, 42vw" /></div><div className="event-copy"><span className="eyebrow">{label}</span><h2>{title}</h2><h3>{time}</h3><p>{copy}</p>{external?<a className="btn btn-ink" href={href} target="_blank" rel="noreferrer">View menu ↗</a>:<Link className="btn btn-ink" href={href}>Reserve</Link>}</div></article>
}
