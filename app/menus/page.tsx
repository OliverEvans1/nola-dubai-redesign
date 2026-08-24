import type { Metadata } from "next";
import Image from "next/image";
import { menuPdfs } from "@/lib/site-data";

export const metadata: Metadata = { title: "Menus", description: "Food, beverages, dessert, bar, business lunch and ladies-night menus for NOLA Dubai." };

export default function MenusPage({ searchParams }: { searchParams: Promise<{ venue?: string }> }) {
  return <MenusContent searchParams={searchParams} />;
}

async function MenusContent({ searchParams }: { searchParams: Promise<{ venue?: string }> }) {
  const params = await searchParams;
  const start = params.venue === "jlt" ? "jlt" : "city-walk";
  return (
    <>
      <section className="page-hero page-hero-menus"><div><span className="eyebrow light">From our kitchen & bar</span><h1>Menus made to be passed around.</h1><p>Current menu PDFs from the live NOLA site, organized by venue instead of buried behind separate menu pages.</p></div></section>
      <section className="menus-board section-pad" data-start={start}>
        <VenueMenus title="City Walk" subtitle="Nola Bijou Bistro & Bar" items={menuPdfs.cityWalk} image="/images/city-food.webp" tone="orange" />
        <VenueMenus title="JLT" subtitle="Nola Eatery & Social House" items={menuPdfs.jlt} image="/images/jlt-food.webp" tone="pink" />
      </section>
      <section className="diet-key section-pad"><span>Menu key</span><p><b>a</b> alcohol · <b>vg</b> vegan · <b>v</b> vegetarian · <b>d</b> dairy · <b>n</b> nuts</p><p>Prices on the source menus include municipality fees, service charge and VAT.</p></section>
    </>
  );
}

function VenueMenus({ title, subtitle, items, image, tone }: { title: string; subtitle: string; items: readonly {label:string; href:string}[]; image:string; tone:string }) {
  return <article className={`menu-poster ${tone}`}><div className="menu-poster-image"><Image src={image} alt={`${title} food and drinks`} fill sizes="(max-width: 850px) 100vw, 34vw" /></div><div className="menu-poster-copy"><span className="eyebrow">{subtitle}</span><h2>{title}</h2><div className="pdf-list">{items.map((item,i)=><a href={item.href} target="_blank" rel="noreferrer" key={item.label}><span>{String(i+1).padStart(2,"0")}</span><strong>{item.label}</strong><em>Open PDF ↗</em></a>)}</div></div></article>
}
