import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { getResearchReport, reports } from '../reports';

export function generateStaticParams() {
  return reports.map(({ slug }) => ({ slug }));
}

type ResearchDetailPageProps = { params: Promise<{ slug: string }> };

export default async function ResearchDetailPage({ params }: ResearchDetailPageProps) {
  const { slug } = await params;
  const report = getResearchReport(slug);
  if (!report) notFound();

  return <main className="research-page research-detail-page">
    <div className="top-glow" />
    <SiteHeader />
    <article className="research-report wrap">
      <Link className="research-back-link" href="/research"><ArrowLeft size={15} /> BACK TO RESEARCH LIBRARY</Link>
      <div className="eyebrow"><span className="pulse" /> OSS RESEARCH / {report.category}</div>
      <div className="research-report-heading">
        <div className="research-card-date"><CalendarDays size={13} /> {report.date}</div>
        <h1>{report.name}<br /><span>{report.title}</span></h1>
        <p className="research-report-summary">{report.summary}</p>
      </div>
      <section className="research-report-section">
        <div className="section-kicker">01 — RESEARCH THEMES</div>
        <div className="research-report-themes">{report.themes.map((theme) => <span key={theme}>{theme}</span>)}</div>
      </section>
      <section className="research-report-section">
        <div className="section-kicker">02 — KEY MILESTONES</div>
        <h2>What changed<br /><em>through the year.</em></h2>
        <div className="research-report-timeline">{report.highlights.map(([month, event], index) => <div className="research-report-milestone" key={`${month}-${index}`}><b>{month}</b><p>{event}</p></div>)}</div>
      </section>
      <section className="research-report-section research-report-sources">
        <div className="section-kicker">03 — SOURCE MATERIAL</div>
        <h2>Follow the<br /><em>primary sources.</em></h2>
        <p>Use these links to verify announcements, dates, model names, and availability. Where the collection is marked user-supplied, treat claims as provisional until confirmed by primary records.</p>
        <div className="research-sources">{report.sources.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13} /></a>)}</div>
      </section>
      <footer className="research-report-footer"><Link href="/research"><ArrowLeft size={15} /> Back to all research</Link><span>OPEN SOURCE SYSTEMS · 2026</span></footer>
    </article>
  </main>;
}
