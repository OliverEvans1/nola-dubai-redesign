import type { Metadata } from "next";
import { awards, links } from "@/lib/site-data";

export const metadata: Metadata = { title: "Awards", description: "NOLA Dubai awards and recognition." };
export default function Awards(){
 return <><section className="page-hero awards-hero"><div><span className="eyebrow light">Awards & recognition</span><h1>Homegrown.<br/>And repeatedly noticed.</h1><p>NOLA’s award history spans cuisine, nightlife, design, team and the social side of dining.</p></div></section><section className="awards-list section-pad">{awards.map(([year,title,org],i)=><article key={`${year}-${title}`}><span>{year}</span><h2>{title}</h2><p>{org}</p><em>{String(i+1).padStart(2,"0")}</em></article>)}</section><section className="source-link section-pad"><p>For the management group’s full, current award archive:</p><a className="btn btn-ink" href={links.external.awards} target="_blank" rel="noreferrer">Full awards archive ↗</a></section></>;
}
