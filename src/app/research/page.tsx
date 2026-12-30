import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import { ArrowUpRight, BookOpen, CalendarDays, Microscope, Sparkles } from 'lucide-react';

import { reports } from './reports';


export default function ResearchPage(){
  return <main className="research-page">
    <div className="top-glow"/>
    <SiteHeader/>
    <section className="research-hero wrap">
      <div className="eyebrow"><span className="pulse"/> OSS RESEARCH / KNOWLEDGE LIBRARY</div>
      <div className="research-hero-grid">
        <div><h1>Research that<br/><span>moves the field.</span></h1><p className="hero-lede">Independent investigations into models, methods, and systems — translated into evidence, engineering insight, and practical decisions.</p></div>
        <div className="research-hero-note"><Microscope size={22}/><span>RESEARCH DESK<br/><b>2026 / COLLECTION 01</b></span><p>Selected model releases and research milestones, organized by lab and grounded in the official sources listed in each report.</p></div>
      </div>
      <div className="research-stats"><div><b>07</b><span>RESEARCH REPORTS</span></div><div><b>2026</b><span>YEAR IN REVIEW</span></div><div><b>OPEN</b><span>SOURCE-LED RESEARCH</span></div></div>
      <div className="research-verification"><b>RESEARCH INTEGRITY NOTE</b><span>New Google, OpenAI, and Anthropic collections are based on supplied drafts. Their release names, dates, and availability claims are marked for verification against primary sources before being treated as confirmed facts.</span></div>
    </section>
    <section className="research-library wrap">
      <div className="research-section-head"><div><div className="section-kicker">01 — LATEST RESEARCH</div><h2>Model landscape<br/><em>year in review.</em></h2></div><p>Seven curated research briefings tracking the ideas, releases, and infrastructure shaping the current model ecosystem.</p></div>
      <div className="research-grid">
        {reports.map((report,index)=><article className="research-card" key={report.slug}>
          <div className="research-card-top"><span>{report.category}</span><span>0{index+1} / 07</span></div>
          <div className="research-card-icon"><BookOpen size={21}/></div>
          <div className="research-card-date"><CalendarDays size={13}/>{report.date}</div>
          <h3>{report.name}</h3><h4>{report.title}</h4><p>{report.summary}</p>
          <div className="research-tags">{report.themes.map(theme=><span key={theme}>{theme}</span>)}</div>
          <Link className="research-read-link" href={`/research/${report.slug}`}>Read full research <ArrowUpRight size={15}/></Link>
        </article>)}
      </div>
    </section>
    <section className="research-method"><div className="wrap research-method-inner"><div><div className="section-kicker">02 — HOW WE WORK</div><h2>Signal over<br/><em>speculation.</em></h2></div><div className="research-method-copy"><p>OSS research separates confirmed announcements from interpretation. We prioritize primary sources, preserve uncertainty where dates or technical details are unclear, and focus on what developments mean for builders.</p><div><span><Sparkles size={15}/> PRIMARY SOURCES FIRST</span><span><Sparkles size={15}/> CLEAR VERIFICATION NOTES</span><span><Sparkles size={15}/> ENGINEERING TAKEAWAYS</span></div></div></div></section>
    <footer className="footer wrap"><div className="footer-bottom"><span className="footer-brand">OPEN SOURCE SYSTEMS</span><span>Building intelligence into useful software.</span><span>© 2026 OSS</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
  </main>;
}