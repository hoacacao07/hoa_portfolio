import React from 'react';
import { THEME_CSS } from './theme.js';
import Nav from './Nav.jsx';

const CSS = "html{scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:#1A0129;color:#FBF6EF;font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.07) 1px,transparent 1px);background-size:56px 56px}\n.glass{background:rgba(251,246,239,.06);border:1px solid rgba(157,78,221,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n@keyframes up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}@keyframes blink{50%{opacity:0}}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(157,78,221,.55)}70%,100%{box-shadow:0 0 0 14px rgba(157,78,221,0)}}@keyframes mq{to{transform:translateX(-50%)}}@keyframes wheel{0%{transform:translateY(0);opacity:1}80%,100%{transform:translateY(12px);opacity:0}}@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}\n.fi{animation:up .9s cubic-bezier(.2,.7,.2,1) both}.rv{animation:up .8s cubic-bezier(.2,.7,.2,1) both}\n@supports (animation-timeline:view()){.rv{animation-timeline:view();animation-range:entry 0% entry 40%}.st>.rv:nth-child(2){animation-range:entry 6% entry 46%}.st>.rv:nth-child(3){animation-range:entry 12% entry 52%}.st>.rv:nth-child(4){animation-range:entry 18% entry 58%}.st>.rv:nth-child(5){animation-range:entry 24% entry 64%}.st>.rv:nth-child(6){animation-range:entry 30% entry 70%}}\n.btn{transition:transform .2s,background-color .2s,color .2s}.btn:hover{transform:translateY(-2px)}.pulse{animation:pulse 2.4s infinite}.soc{transition:transform .2s}.soc:hover{transform:scale(1.15)}\n.card{transition:transform .3s}.card:hover{transform:translateY(-4px)}.card .ov{opacity:0;transition:opacity .25s}.card:hover .ov,.card:focus-within .ov{opacity:1}\n.tab{cursor:pointer;transition:background-color .2s,color .2s}.tab:hover{color:#FBF6EF}.tab.on{background:#FFC880;color:#1A0129;border-color:#FFC880}\n.node{transition:transform .25s,box-shadow .25s}.node:hover,.node.on{transform:translate(-50%,-50%) scale(1.12)!important;box-shadow:0 0 0 6px rgba(157,78,221,.22)}\n.mq{animation:mq 70s linear infinite}.mqw:hover .mq{animation-play-state:paused}.mq>article:nth-child(even){margin-top:44px}\n.hg,.ab,.ct{display:grid;gap:40px}.sv,.ps,.fw,.ex{display:grid;gap:20px}.mas{columns:1;column-gap:24px}.dl{display:none}\n.tli{display:grid;grid-template-columns:40px minmax(0,1fr);gap:16px;position:relative}.tline{left:19px}.tli .dot{grid-column:1;grid-row:1}.tli .box{grid-column:2;grid-row:1}\n@media(min-width:720px){.mas{columns:2}.sv,.fw,.ex{grid-template-columns:repeat(3,minmax(0,1fr))}.ps{grid-template-columns:repeat(4,minmax(0,1fr))}.dl{display:block}}\n@media(min-width:960px){.hg{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}.ab{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.ct{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mas{columns:3}.tline{left:calc(50% - 1px)}.tli{grid-template-columns:minmax(0,1fr) 56px minmax(0,1fr)}.tli .dot{grid-column:2}.tli .box{grid-column:1;text-align:right}.tli:nth-child(even) .box{grid-column:3;text-align:left}.tli .tags{justify-content:flex-end}.tli:nth-child(even) .tags{justify-content:flex-start}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}" + THEME_CSS;

export default class ExperiencePage extends React.Component {
  renderVals() {
    const timeline = [
      { date: 'Nov 2026 · Now', logo: 'MCC', title: 'Undergraduate Research Assistant, Moffitt Cancer Center', desc: 'Building survival analysis models in Python to predict mortality risk from national health survey data. Benchmarking a Cox PH baseline against ML models and packaging the work with a prediction API.', tags: ['Kaplan-Meier from scratch', 'Cox PH vs ML', 'Subgroup AUC'] },
      { date: 'Jun 2026 · Sep 2026', logo: 'FPT', title: 'AI Engineer Intern, FPT Software', desc: 'Architected the Meeting Assistant pipeline in Atomi Cowork with FastAPI, LangGraph and Celery. Shipped grounded summaries, action items and a cross-meeting RAG chatbot.', tags: ['LangGraph pipeline', 'Speaker-aware RAG', 'Query scoping'] },
      { date: 'Jun 2026 · Now', logo: 'SASE', title: 'Project Director of Operations, SASE at USF', desc: 'Helping and keeping track of 7 project teams. Run schedules, rosters, rooms and onboarding so teams can focus on building.', tags: ['Team operations', 'Cross-team coordination', 'Onboarding'] },
      { date: 'Apr 2026 · Now', logo: 'BCI', title: 'Technical Chair, Brain Computer Interface at USF', desc: 'Lead the technical side of the club, from hands-on workshops to semester ML projects on club hardware. Help members move from a first workshop to a working project.', tags: ['Workshops', 'ML projects', 'Club hardware'] },
      { date: 'May 2024 · Jul 2024', logo: 'PITI', title: 'Game Design Assistant, PITI Studio', desc: 'Helped design interfaces for game projects in Hà Nội. Ran accessibility surveys with volunteers to shape the final builds.', tags: ['Interface design', 'Accessibility research', 'Game dev'] },
      { date: 'May 2023 · Jun 2023', logo: 'HSGS', title: 'Teaching Assistant, HSGS Code Camp', desc: 'Taught C++ to middle school students and coached them through Codeforces problems. Helped write the final course tests.', tags: ['C++', 'Codeforces', 'Mentoring'] }
    ];

    return { timeline: timeline };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div style={{ width: "100%", overflowX: "hidden" }}>
        <Nav active="experience" />
        <main>
          <section id="experience" aria-labelledby="experience-h" style={{ background: "#1A0129", padding: "0 20px 112px" }}>
            <div style={{ position: "sticky", top: "72px", zIndex: "5", margin: "0 -20px", padding: "28px 20px 20px", background: "rgba(26,1,41,.88)", backdropFilter: "blur(10px)", WebkitbackdropFilter: "blur(10px)", borderBottom: "1px solid rgba(157,78,221,.15)" }}>
              <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                <h2 id="experience-h" style={{ margin: "0", fontSize: "clamp(26px, 3.5vw, 36px)", letterSpacing: "-0.02em" }}>
                  Experience
                </h2>
                <p style={{ margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#A8A2AB" }}>
                  Internships · Research · Leadership
                </p>
              </div>
            </div>
            <ol style={{ position: "relative", listStyle: "none", maxWidth: "1100px", margin: "56px auto 0", padding: "0", display: "flex", flexDirection: "column", gap: "40px" }}>
              <span aria-hidden="true" className="tline" style={{ position: "absolute", top: "0", bottom: "0", width: "2px", background: "rgba(157,78,221,.25)" }}>
              </span>
              {(v.timeline || []).map((m, $index) => (
                <React.Fragment key={$index}>
                  <li className="tli rv">
                    <div className="dot" style={{ display: "flex", justifyContent: "center", paddingTop: "18px" }}>
                      <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#3C096C", border: "2px solid #FFC880", display: "flex", alignItems: "center", justifyContent: "center", font: "600 11px 'JetBrains Mono', monospace", color: "#FBF6EF", position: "relative" }}>
                        {m.logo}
                      </span>
                    </div>
                    <div className="box glass" style={{ padding: "22px 24px", borderRadius: "20px" }}>
                      <p style={{ margin: "0 0 6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#FFC880" }}>
                        {m.date}
                      </p>
                      <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>
                        {m.title}
                      </h3>
                      <p style={{ margin: "0 0 14px", fontSize: "15px", lineHeight: "1.55", color: "#CBC2D2" }}>
                        {m.desc}
                      </p>
                      <ul className="tags" style={{ listStyle: "none", padding: "0", margin: "0", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {(m.tags || []).map((g, $index) => (
                          <React.Fragment key={$index}>
                            <li style={{ padding: "5px 12px", borderRadius: "999px", background: "rgba(157,78,221,.14)", fontSize: "12px", color: "#FBF6EF" }}>
                              {g}
                            </li>
                          </React.Fragment>
                        ))}
                      </ul>
                    </div>
                  </li>
                </React.Fragment>
              ))}
            </ol>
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
