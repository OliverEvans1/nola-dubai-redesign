import Link from "next/link";
import { links, venues } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="wordmark wordmark-large"><span>NOLA</span><small>Dubai</small></div>
          <p>New Orleans spirit. Dubai soul.<br />Food, cocktails, music and good times.</p>
          <div className="socials">
            <a href={links.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={links.social.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={links.social.x} target="_blank" rel="noreferrer">X</a>
          </div>
        </div>
        <div><h3>City Walk</h3><p>{venues.cityWalk.address}</p><a href={venues.cityWalk.phoneHref}>{venues.cityWalk.phone}</a><a href={`mailto:${venues.cityWalk.email}`}>{venues.cityWalk.email}</a><p>{venues.cityWalk.hours}</p></div>
        <div><h3>JLT</h3><p>{venues.jlt.address}</p><a href={venues.jlt.phoneHref}>{venues.jlt.phone}</a><a href={`mailto:${venues.jlt.email}`}>{venues.jlt.email}</a><p>{venues.jlt.hours}</p></div>
        <div><h3>Explore</h3><Link href="/menus">Menus</Link><Link href="/whats-on">What’s on</Link><Link href="/reservations">Reservations</Link><Link href="/press">Press</Link></div>
      </div>
      <div className="footer-bottom"><span>© NOLA Dubai</span><span>Smart casual · age restrictions may apply</span></div>
    </footer>
  );
}
