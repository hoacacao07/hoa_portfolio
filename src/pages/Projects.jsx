import React from 'react';
import { THEME_CSS } from './theme.js';
import Nav from './Nav.jsx';

const CSS = "html{scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:#1A0129;color:#FBF6EF;font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.07) 1px,transparent 1px);background-size:56px 56px}\n.glass{background:rgba(251,246,239,.06);border:1px solid rgba(157,78,221,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n@keyframes up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}@keyframes blink{50%{opacity:0}}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(157,78,221,.55)}70%,100%{box-shadow:0 0 0 14px rgba(157,78,221,0)}}@keyframes mq{to{transform:translateX(-50%)}}@keyframes wheel{0%{transform:translateY(0);opacity:1}80%,100%{transform:translateY(12px);opacity:0}}@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}\n.fi{animation:up .9s cubic-bezier(.2,.7,.2,1) both}.rv{animation:up .8s cubic-bezier(.2,.7,.2,1) both}\n@supports (animation-timeline:view()){.rv{animation-timeline:view();animation-range:entry 0% entry 40%}.st>.rv:nth-child(2){animation-range:entry 6% entry 46%}.st>.rv:nth-child(3){animation-range:entry 12% entry 52%}.st>.rv:nth-child(4){animation-range:entry 18% entry 58%}.st>.rv:nth-child(5){animation-range:entry 24% entry 64%}.st>.rv:nth-child(6){animation-range:entry 30% entry 70%}}\n.btn{transition:transform .2s,background-color .2s,color .2s}.btn:hover{transform:translateY(-2px)}.pulse{animation:pulse 2.4s infinite}.soc{transition:transform .2s}.soc:hover{transform:scale(1.15)}\n.card{transition:transform .3s}.card:hover{transform:translateY(-4px)}.card .ov{opacity:0;transition:opacity .25s}.card:hover .ov,.card:focus-within .ov{opacity:1}\n.tab{cursor:pointer;transition:background-color .2s,color .2s}.tab:hover{color:#FBF6EF}.tab.on{background:#FFC880;color:#1A0129;border-color:#FFC880}\n.node{transition:transform .25s,box-shadow .25s}.node:hover,.node.on{transform:translate(-50%,-50%) scale(1.12)!important;box-shadow:0 0 0 6px rgba(157,78,221,.22)}\n.mq{animation:mq 70s linear infinite}.mqw:hover .mq{animation-play-state:paused}.mq>article:nth-child(even){margin-top:44px}\n.hg,.ab,.ct{display:grid;gap:40px}.sv,.ps,.fw,.ex{display:grid;gap:20px}.mas{columns:1;column-gap:24px}.dl{display:none}\n.tli{display:grid;grid-template-columns:40px minmax(0,1fr);gap:16px;position:relative}.tline{left:19px}.tli .dot{grid-column:1;grid-row:1}.tli .box{grid-column:2;grid-row:1}\n@media(min-width:720px){.mas{columns:2}.sv,.fw,.ex{grid-template-columns:repeat(3,minmax(0,1fr))}.ps{grid-template-columns:repeat(4,minmax(0,1fr))}.dl{display:block}}\n@media(min-width:960px){.hg{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}.ab{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.ct{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mas{columns:3}.tline{left:calc(50% - 1px)}.tli{grid-template-columns:minmax(0,1fr) 56px minmax(0,1fr)}.tli .dot{grid-column:2}.tli .box{grid-column:1;text-align:right}.tli:nth-child(even) .box{grid-column:3;text-align:left}.tli .tags{justify-content:flex-end}.tli:nth-child(even) .tags{justify-content:flex-start}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}" + THEME_CSS;

export default class ProjectsPage extends React.Component {
  constructor(props) { super(props); this.state = { filter: 'all' }; }
  renderVals() {
    const s = this.state;
    const tabDefs = [['all', 'All'], ['ai', 'AI and LLM'], ['cv', 'Computer Vision'], ['health', 'Health AI'], ['web', 'Full-stack']];
    const tabs = tabDefs.map((t) => ({ label: t[1], on: s.filter === t[0], cls: s.filter === t[0] ? 'on' : '', pick: () => this.setState({ filter: t[0] }) }));
    const gh = 'https://github.com/hoacacao07';
    const P = [
      { name: 'SASE Delivery Robot', industry: 'Robotics · Autonomy', role: 'Computer Vision Lead', result: 'Passed 10 of 10 simulated safety checks with zero collisions, stopping within 0.75 s of camera blockage.', stack: ['YOLOE', 'OpenVINO', 'ESP32', 'Webots'], glyph: 'YOLOE', bg: '#5A189A', h: '280px', cats: ['cv'], cta: 'Read the case study', href: '/case-study' },
      { name: 'RealGarden', industry: 'Sustainability · HackJam 2026', role: 'Team of 3, 12 hours', result: 'Won Best Use of Google Gemini API among 45+ teams with a 14-tool agent grounded in each garden.', stack: ['Gemini', 'Next.js', 'Prisma', 'Supabase'], glyph: '14 tools', bg: '#B38553', h: '200px', cats: ['ai', 'web'], cta: 'View on GitHub', href: gh },
      { name: 'Atomi Meeting Assistant', industry: 'Enterprise SaaS · FPT Software', role: 'AI Engineer Intern', result: 'Built grounded summaries, action items and a RAG chatbot that scopes queries across hundreds of meetings.', stack: ['LangGraph', 'FastAPI', 'Celery', 'Qdrant'], glyph: 'RAG', bg: '#571F7D', h: '240px', cats: ['ai', 'web'], cta: 'Internal product, ask me about it', href: '/contact' },
      { name: 'Mortality Risk Models', industry: 'Healthcare · Moffitt Cancer Center', role: 'Undergraduate Research Assistant', result: 'Benchmarking a Cox PH baseline against ML models and measuring AUC drop on unseen subgroups.', stack: ['Python', 'Kaplan-Meier', 'Cox PH', 'FastAPI'], glyph: 'S(t)', bg: '#440052', h: '220px', cats: ['health'], cta: 'View on GitHub', href: gh },
      { name: 'Diamond Cafe App', industry: 'Food and Beverage', role: 'Solo builder', result: 'Classifies Vietnamese feedback with a BiLSTM plus attention, and finds dishes from plain-language cravings with CLIP.', stack: ['PyTorch', 'CLIP', 'FastAPI', 'Gemini'], glyph: 'CLIP', bg: '#7E3285', h: '260px', cats: ['ai', 'cv'], cta: 'View on GitHub', href: gh },
    ];
    const projects = P.filter((p) => s.filter === 'all' || p.cats.indexOf(s.filter) > -1);

    return { tabs: tabs, projects: projects };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div style={{ width: "100%", overflowX: "hidden" }}>
        <Nav active="projects" />
        <main>
          <section id="projects" aria-labelledby="projects-h" className="lt" style={{ background: "#FBF6EF", padding: "72px 20px 112px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div className="rv" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
                <div style={{ maxWidth: "600px" }}>
                  <p style={{ margin: "0 0 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#5A189A" }}>
                    Projects
                  </p>
                  <h2 id="projects-h" style={{ margin: "0", fontSize: "clamp(32px, 4.5vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
                    Five projects, each with a number to show for it.
                  </h2>
                </div>
              </div>
              <div role="group" aria-label="Filter projects" style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "32px 0 28px" }}>
                {(v.tabs || []).map((t, $index) => (
                  <React.Fragment key={$index}>
                    <button type="button" className={`tab ${t.cls}`} aria-pressed={t.on} onClick={t.pick} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(157,78,221,.35)", background: "transparent", color: "#5B4863", font: "500 14px Inter, sans-serif" }}>
                      {t.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <div className="mas">
                {(v.projects || []).map((p, $index) => (
                  <React.Fragment key={$index}>
                    <article className="card rv" style={{ breakInside: "avoid", margin: "0 0 24px", borderRadius: "22px", overflow: "hidden", background: "#FFFFFF", border: "1px solid rgba(26,1,41,.1)", boxShadow: "0 10px 30px rgba(26,1,41,.06)" }}>
                      <div className="gbg" style={{ position: "relative", height: p.h, backgroundColor: p.bg, display: "flex", alignItems: "flex-end", padding: "20px", overflow: "hidden" }}>
                        <span aria-hidden="true" style={{ position: "absolute", right: "-40px", top: "-40px", width: "180px", height: "180px", borderRadius: "50%", border: "1.5px solid rgba(251,246,239,.25)" }}>
                        </span>
                        <span aria-hidden="true" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "34px", fontWeight: "500", color: "#FBF6EF", letterSpacing: "-0.03em" }}>
                          {p.glyph}
                        </span>
                        <div className="ov" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(26,1,41,.72)" }}>
                          <a href={p.href} className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "999px", background: "#FFC880", color: "#1A0129", fontWeight: "600", textDecoration: "none" }}>
                            {p.cta}
                          </a>
                        </div>
                      </div>
                      <div style={{ padding: "20px 22px 24px" }}>
                        <p style={{ margin: "0 0 8px", fontSize: "12px", color: "#5A189A", fontFamily: "'JetBrains Mono', monospace" }}>
                          {p.industry}
                        </p>
                        <h3 style={{ margin: "0 0 4px", fontSize: "21px" }}>
                          {p.name}
                        </h3>
                        <p style={{ margin: "0 0 10px", fontSize: "13px", color: "#6E5F78" }}>
                          {p.role}
                        </p>
                        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#5B4863" }}>
                          {p.result}
                        </p>
                        <ul aria-label="Stack" style={{ listStyle: "none", padding: "0", margin: "14px 0 0", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {(p.stack || []).map((t, i) => (
                            <li key={i} style={{ padding: "4px 10px", borderRadius: "999px", background: "#E6D7FA", color: "#3C096C", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px" }}>
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
        </main>
        <footer style={{ background: "#1A0129", borderTop: "1px solid rgba(157,78,221,.15)", padding: "40px 20px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
            <a href="/" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "20px", color: "#FBF6EF", textDecoration: "none" }}>
              Hoa
              <span style={{ color: "#FFC880" }}>
                .
              </span>
            </a>
            <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "4px 20px", fontSize: "14px" }}>
              <li>
                <a href="/projects" style={{ color: "#CBC2D2", textDecoration: "none" }}>
                  Projects
                </a>
              </li>
              <li>
                <a href="/experience" style={{ color: "#CBC2D2", textDecoration: "none" }}>
                  Experience
                </a>
              </li>
              <li>
                <a href="/contact" style={{ color: "#CBC2D2", textDecoration: "none" }}>
                  Contact
                </a>
              </li>
              <li>
                <a href="/Minh_Hoa_Vu_Resume.pdf" download="Minh_Hoa_Vu_Resume.pdf" style={{ color: "#FFC880", textDecoration: "none" }}>
                  Resume
                </a>
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "13px", color: "#A8A2AB" }}>
              © 2026 Minh Hoa Vu · Tampa, FL
            </p>
          </div>
        </footer>
      </div>
      </>
    );
  }
}
