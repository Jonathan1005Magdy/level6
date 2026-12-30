import SiteHeader from '@/components/site-header';
import { ArrowUpRight, BookOpen, CalendarDays, Microscope, Sparkles } from 'lucide-react';

const reports = [
  {
    slug:'deepseek', name:'DeepSeek', category:'MODEL LANDSCAPE', title:'A year of efficient frontier models', date:'2026 YEAR IN REVIEW',
    summary:'From conditional memory and inference infrastructure to million-token context, agentic coding, visual understanding, and a broader developer API platform.',
    themes:['Long-context efficiency','Agentic coding & tools','Multimodal expansion','Developer APIs'],
    highlights:[['JAN','Engram conditional memory and DeepSeek-OCR 2'],['FEB','DualPath targets the storage-bandwidth bottleneck in agentic inference'],['APR','DeepSeek-V4 Preview: Pro and Flash, with a million-token context window'],['AUG','V4-Pro general availability and experimental vision API'],['NOV','Application APIs expand to search, files, OCR, speech, and more'],['DEC','V4.1-Flash update focuses on agentic work and parallel tool calling']],
    sources:[['Research & news','https://deepseek.com/en/news/'],['API changelog','https://api-docs.deepseek.com/updates/'],['Transparency Center','https://www.deepseek.com/en/transparency/'],['V4 Preview','https://www.deepseek.com/en/news/v4-preview/']]
  },
  {
    slug:'qwen', name:'Qwen', category:'MODEL LANDSCAPE', title:'A broad push toward agentic work', date:'2026 YEAR IN REVIEW',
    summary:'A fast-moving portfolio spanning reasoning, coding, multimodal retrieval, image generation, speech, translation, and long-horizon agent workflows.',
    themes:['Coding agents & orchestration','Open-weight releases','Speech and vision','Long-horizon work'],
    highlights:[['JAN','Qwen3-VL retrieval models, Max-Thinking, and open ASR'],['FEB','Qwen3-Coder-Next and Qwen-Image-2.0'],['APR','Qwen3.6 family advances agentic coding and multimodal reasoning'],['MAY','Qwen3.7-Max emphasizes MCP and multi-agent orchestration'],['AUG','Qwen3.8-Max scales the hosted flagship portfolio'],['NOV','Qwen4-Max introduces a new architecture and million-token context'],['DEC','Qwen-SVG research and Qwen-Image-3.5']],
    sources:[['Research & releases','https://qwen.ai/research'],['Qwen Blog','https://qwen.ai/blog/qwen3'],['Alibaba Cloud Press Room','https://www.alibabacloud.com/en/press-room'],['Qwen4-Max','https://qwen.ai/blog?id=qwen4-max']]
  },
  {
    slug:'moonshot-kimi', name:'Moonshot AI · Kimi', category:'MODEL LANDSCAPE', title:'From long context to coordinated agents', date:'2026 YEAR IN REVIEW',
    summary:'Kimi’s public milestones point toward long-context assistants, visual perception, multi-agent coordination, and increasingly demanding long-horizon coding and knowledge work.',
    themes:['Million-token context','Agent Swarm','Visual perception','Long-horizon coding'],
    highlights:[['JAN','Kimi Vendor Verifier and Kimi K2.5'],['FEB','WorldVQA and Agent Swarm'],['APR','Kimi K2.6 appears in the research lineup'],['JUL','Kimi K3 and PerceptionBench'],['OCT','Kimi K3.1 Pro targets complex coding and agentic work'],['DEC','Kimi K3.2 Flash appears in the official research listing']],
    sources:[['Kimi Research Blog','https://www.kimi.com/en/blog/'],['Kimi K3 announcement','https://forum.moonshot.ai/t/kimi-k3-is-here-our-most-capable-model/480'],['Moonshot AI','https://www.moonshot.ai/']]
  },
  {
    slug:'minimax', name:'MiniMax', category:'MODEL LANDSCAPE', title:'Multimodal generation meets agentic systems', date:'2026 YEAR IN REVIEW',
    summary:'MiniMax expanded across speech, coding and computer use, video generation, and efficient long-context models for sustained agent workflows.',
    themes:['Speech & media generation','Computer use','Inference efficiency','Open model ecosystem'],
    highlights:[['JAN','MiniMax Speech 2.8 focuses on natural synthetic speech'],['JUN','MiniMax M3 combines coding, multimodal input, and computer use'],['JUL–AUG','MiniMax H3 launches and is open-sourced'],['OCT','M3.1 Flash emphasizes faster agentic inference'],['DEC','M4 is featured as the latest flagship on the research site']],
    sources:[['Research blog','https://www.minimax.io/blog'],['News','https://www.minimax.io/news'],['MiniMax M3','https://www.minimax.io/blog/minimax-m3'],['MiniMax M4','https://www.minimax.io/blog/m4']]
  }
];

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
      <div className="research-stats"><div><b>04</b><span>RESEARCH REPORTS</span></div><div><b>2026</b><span>YEAR IN REVIEW</span></div><div><b>OPEN</b><span>SOURCE-LED RESEARCH</span></div></div>
    </section>
    <section className="research-library wrap">
      <div className="research-section-head"><div><div className="section-kicker">01 — LATEST RESEARCH</div><h2>Model landscape<br/><em>year in review.</em></h2></div><p>Four curated research briefings tracking the ideas, releases, and infrastructure shaping the current model ecosystem.</p></div>
      <div className="research-grid">
        {reports.map((report,index)=><article className="research-card" key={report.slug}>
          <div className="research-card-top"><span>{report.category}</span><span>0{index+1} / 04</span></div>
          <div className="research-card-icon"><BookOpen size={21}/></div>
          <div className="research-card-date"><CalendarDays size={13}/>{report.date}</div>
          <h3>{report.name}</h3><h4>{report.title}</h4><p>{report.summary}</p>
          <div className="research-tags">{report.themes.map(theme=><span key={theme}>{theme}</span>)}</div>
          <details className="research-details"><summary>Explore key milestones <span>＋</span></summary><div className="research-timeline">{report.highlights.map(([month,event])=><div key={month}><b>{month}</b><span>{event}</span></div>)}</div><div className="research-sources"><b>OFFICIAL SOURCES</b>{report.sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13}/></a>)}</div></details>
        </article>)}
      </div>
    </section>
    <section className="research-method"><div className="wrap research-method-inner"><div><div className="section-kicker">02 — HOW WE WORK</div><h2>Signal over<br/><em>speculation.</em></h2></div><div className="research-method-copy"><p>OSS research separates confirmed announcements from interpretation. We prioritize primary sources, preserve uncertainty where dates or technical details are unclear, and focus on what developments mean for builders.</p><div><span><Sparkles size={15}/> PRIMARY SOURCES FIRST</span><span><Sparkles size={15}/> CLEAR VERIFICATION NOTES</span><span><Sparkles size={15}/> ENGINEERING TAKEAWAYS</span></div></div></div></section>
    <footer className="footer wrap"><div className="footer-bottom"><span className="footer-brand">OPEN SOURCE SYSTEMS</span><span>Building intelligence into useful software.</span><span>© 2026 OSS</span><a href="/">BACK TO HOME ↑</a></div></footer>
  </main>;
}