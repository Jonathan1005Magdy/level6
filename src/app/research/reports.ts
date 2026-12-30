export type ResearchReport = {
  slug: string; name: string; category: string; title: string; date: string; summary: string;
  themes: string[]; highlights: [string, string][]; sources: [string, string][];
};

export const reports: ResearchReport[] = [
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
  },
  {
    slug:'google-deepmind', name:'Google · DeepMind', category:'FRONTIER LAB', title:'The transition to agentic Gemini', date:'2026 YEAR IN REVIEW · USER-SUPPLIED',
    summary:'A supplied recap describing Google’s shift toward agentic Gemini workflows across models, Workspace, Android, creative tools, robotics, and AI infrastructure. All named releases and dates require primary-source verification.',
    themes:['Gemini agents','Open models & TPUs','Multimodal systems','Robotics & products'],
    highlights:[['JAN–MAR','Gemini integrations across Gmail, Chrome, Maps, and Workspace; Project Genie and Stitch'],['APR','Gemma 4, eighth-generation TPUs, and Cloud Next announcements'],['MAY–JUN','I/O announcements, Gemini Omni claims, Android 17, and developer model releases'],['JUL–AUG','Flash model claims, robotics, FireSat, Pixel, travel, and transcription'],['SEP–OCT','Gemini Argon and 3.8 family claims; Suncatcher, Carbon, and EmbeddingGemma 2'],['NOV–DEC','Gemini 4 family and late-year model claims; requires careful source validation']],
    sources:[['Google Blog','https://blog.google/'],['Google DeepMind','https://deepmind.google/'],['Google AI','https://ai.google/']]
  },
  {
    slug:'openai', name:'OpenAI', category:'FRONTIER LAB', title:'From models to systems that do work', date:'2026 YEAR IN REVIEW · USER-SUPPLIED',
    summary:'A supplied recap covering GPT model generations, Codex, computer use, multimodal experiences, developer infrastructure, and agent platforms. Treat model names, dates, and product availability as unverified until checked against official release records.',
    themes:['GPT model generations','Codex & computer use','Realtime multimodality','Agent developer platform'],
    highlights:[['JAN–MAR','Healthcare, Codex desktop, GPT-5.3-Codex, and GPT-5.4 claims'],['APR–JUN','GPT-5.5, GPT Image 2, Realtime 2, MCP connectivity, and API expansion claims'],['JUL–AUG','Tool orchestration, Realtime updates, cybersecurity programs, and API infrastructure'],['SEP–OCT','GPT-6 family and DevDay announcements; verify model naming and release status'],['NOV–DEC','GPT-6.2/6.3, image updates, live video, Skydive, and research program claims']],
    sources:[['OpenAI Newsroom','https://openai.com/news/'],['Product Releases','https://openai.com/news/product-releases/'],['Research Releases','https://openai.com/research/index/release/'],['Model Release Notes','https://help.openai.com/en/articles/9624314-model-release-notes'],['API Changelog','https://developers.openai.com/api/docs/changelog']]
  },
  {
    slug:'anthropic', name:'Anthropic · Claude', category:'FRONTIER LAB', title:'Claude moves toward agents and enterprise work', date:'2026 YEAR IN REVIEW · USER-SUPPLIED',
    summary:'A supplied recap of Claude model releases, Cowork, MCP-connected apps, managed agents, enterprise workflows, and restricted cybersecurity research. Several model names and events rely on secondary trackers and need confirmation.',
    themes:['Claude model family','Cowork & Claude Code','Managed agents','Enterprise & security'],
    highlights:[['JAN–MAR','Interactive apps, Cowork preview, Opus and Sonnet releases, Memory, and Skills claims'],['APR–JUN','Mythos Preview, Managed Agents, and Fable/Mythos access claims; verify against official statements'],['JUL–SEP','Unverified Opus 5 and 5.1 family claims; reported product consolidation and workspace tools'],['OCT–NOV','API versioning, Fable/Mythos 5.2, Sheets, Whiteboards, and Claude Data claims'],['DEC','Async tools, Claude Science, and Opus/Sonnet 5.6 claims']],
    sources:[['Anthropic Newsroom','https://www.anthropic.com/news'],['Anthropic Research','https://www.anthropic.com/research'],['Claude Docs','https://docs.anthropic.com/']]
  },
];;

export function getResearchReport(slug: string) {
  return reports.find((report) => report.slug === slug);
}
