
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react'
import { navItems, company } from '../data'
export function Header(){
 const [open,setOpen]=useState(false)
 const location=useLocation()
 return <header className="site-header"><div className="container nav-wrap">
  <Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">MHL</span><span className="brand-name">MELANATED HEALTH<br/>LOGISTICS <small>LLC</small></span></Link>
  <button className="mobile-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <nav className={open?'main-nav is-open':'main-nav'} aria-label="Main navigation">
   {navItems.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'active':''}>{label}</NavLink>)}
   <Link className="nav-cta" to="/contact#appointment" onClick={()=>setOpen(false)}>Request an appointment <ArrowUpRight size={15}/></Link>
  </nav>
 </div></header>
}
export function Footer(){
 return <footer className="footer"><div className="container footer-grid">
  <div><Link to="/" className="brand footer-brand"><span className="brand-mark">MHL</span><span className="brand-name">MELANATED HEALTH<br/>LOGISTICS <small>LLC</small></span></Link><p className="muted footer-copy">Connecting healthcare, wellness and logistics through professional services, education and community-focused partnerships.</p></div>
  <div><h4>Explore</h4>{navItems.slice(1,6).map(([n,p])=><Link key={p} to={p}>{n}</Link>)}</div>
  <div><h4>Connect</h4><p>{company.location}</p><p>{company.email}</p><p>{company.phone}</p><Link to="/contact">Contact MHL <ArrowUpRight size={14}/></Link></div>
  <div><h4>Helpful information</h4><Link to="/contact#payment">Payments & insurance</Link><Link to="/credentials">Credentials & compliance</Link><a href="#privacy">Privacy notice</a><a href="#terms">Terms placeholder</a></div>
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span><span>Charlotte, North Carolina</span></div></footer>
}
export function Shell({children}){return <><Header/><main>{children}</main><Footer/><a className="back-top" href="#top" aria-label="Back to top">↑</a></>}
export function PageHero({eyebrow,title,description}){return <section className="page-hero"><div className="container"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></div></section>}
export function SectionHeading({eyebrow,title,description}){return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description&&<p className="lead">{description}</p>}</div>}
export function CTA({title='Let’s start a conversation',text='Tell us what you are looking for and our team can direct your inquiry.',button='Contact MHL'}){return <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">Connect with MHL</p><h2>{title}</h2><p>{text}</p></div><Link className="button button-light" to="/contact">{button} <ArrowUpRight size={16}/></Link></div></section>}
