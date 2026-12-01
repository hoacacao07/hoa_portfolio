import React from 'react';
import { THEME_CSS } from './theme.js';
import Nav from './Nav.jsx';

const CSS = "html{scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:#1A0129;color:#FBF6EF;font-family:var(--font-body)}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:var(--font-heading)}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.07) 1px,transparent 1px);background-size:56px 56px}\n.glass{background:rgba(251,246,239,.06);border:1px solid rgba(157,78,221,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n@keyframes up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}@keyframes blink{50%{opacity:0}}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(157,78,221,.55)}70%,100%{box-shadow:0 0 0 14px rgba(157,78,221,0)}}@keyframes mq{to{transform:translateX(-50%)}}@keyframes wheel{0%{transform:translateY(0);opacity:1}80%,100%{transform:translateY(12px);opacity:0}}@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}\n.fi{animation:up .9s cubic-bezier(.2,.7,.2,1) both}.rv{animation:up .8s cubic-bezier(.2,.7,.2,1) both}\n@supports (animation-timeline:view()){.rv{animation-timeline:view();animation-range:entry 0% entry 40%}.st>.rv:nth-child(2){animation-range:entry 6% entry 46%}.st>.rv:nth-child(3){animation-range:entry 12% entry 52%}.st>.rv:nth-child(4){animation-range:entry 18% entry 58%}.st>.rv:nth-child(5){animation-range:entry 24% entry 64%}.st>.rv:nth-child(6){animation-range:entry 30% entry 70%}}\n.btn{transition:transform .2s,background-color .2s,color .2s}.btn:hover{transform:translateY(-2px)}.pulse{animation:pulse 2.4s infinite}.soc{transition:transform .2s}.soc:hover{transform:scale(1.15)}\n.card{transition:transform .3s}.card:hover{transform:translateY(-4px)}.card .ov{opacity:0;transition:opacity .25s}.card:hover .ov,.card:focus-within .ov{opacity:1}\n.tab{cursor:pointer;transition:background-color .2s,color .2s}.tab:hover{color:#FBF6EF}.tab.on{background:#FFC880;color:#1A0129;border-color:#FFC880}\n.node{transition:transform .25s,box-shadow .25s}.node:hover,.node.on{transform:translate(-50%,-50%) scale(1.12)!important;box-shadow:0 0 0 6px rgba(157,78,221,.22)}\n.mq{animation:mq 70s linear infinite}.mqw:hover .mq{animation-play-state:paused}.mq>article:nth-child(even){margin-top:44px}\n.hg,.ab,.ct{display:grid;gap:40px}.sv,.ps,.fw,.ex{display:grid;gap:20px}.mas{columns:1;column-gap:24px}.dl{display:none}\n.tli{display:grid;grid-template-columns:40px minmax(0,1fr);gap:16px;position:relative}.tline{left:19px}.tli .dot{grid-column:1;grid-row:1}.tli .box{grid-column:2;grid-row:1}\n@media(min-width:720px){.mas{columns:2}.sv,.fw,.ex{grid-template-columns:repeat(3,minmax(0,1fr))}.ps{grid-template-columns:repeat(4,minmax(0,1fr))}.dl{display:block}}\n@media(min-width:960px){.hg{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}.ab{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.ct{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mas{columns:3}.tline{left:calc(50% - 1px)}.tli{grid-template-columns:minmax(0,1fr) 56px minmax(0,1fr)}.tli .dot{grid-column:2}.tli .box{grid-column:1;text-align:right}.tli:nth-child(even) .box{grid-column:3;text-align:left}.tli .tags{justify-content:flex-end}.tli:nth-child(even) .tags{justify-content:flex-start}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}" + THEME_CSS;

// Diagonal marquee band between the skills section and Featured work.
const BAND_CSS = "@keyframes band{to{transform:translateX(-50%)}}.band{animation:band 40s linear infinite}";
const BAND_ITEMS = ['LLM pipelines', 'Computer vision', 'Health AI', 'RAG and agents', 'Survival analysis', 'Full-stack AI'];

export default class MainPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { typed: '', ri: 0, del: false, mx: 0, my: 0, sy: 0, vh: 900, skill: 'py' };
    this.roles = ['LLM pipelines', 'computer vision systems', 'health AI models', 'full-stack AI apps'];
    this.ci = 0;
  }
  componentDidMount() {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.setState({ typed: this.roles[0] }); }
    else {
      const tick = () => {
        let ri = this.state.ri, del = this.state.del, d = 70;
        const r = this.roles[ri];
        if (!del) { this.ci++; if (this.ci >= r.length) { this.ci = r.length; del = true; d = 1700; } }
        else { this.ci--; d = 35; if (this.ci <= 0) { this.ci = 0; del = false; ri = (ri + 1) % this.roles.length; d = 350; } }
        this.setState({ typed: r.slice(0, this.ci), del: del, ri: ri });
        this.t = setTimeout(tick, d);
      };
      this.t = setTimeout(tick, 700);
    }
    this.onScroll = () => {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => { this.raf = 0; this.setState({ sy: window.scrollY || 0, vh: window.innerHeight || 900 }); });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }
  componentWillUnmount() {
    clearTimeout(this.t); clearTimeout(this.st);
    window.removeEventListener('scroll', this.onScroll);
    if (this.raf) cancelAnimationFrame(this.raf);
  }
  skillVals() {
    const s = this.state;
    const C = { lang: '#FFC880', ml: '#9D4EDD', llm: '#FF9100', web: '#E0C3FC', hw: '#CBC2D2' };
    const cats = [
      { name: 'Languages', color: C.lang }, { name: 'AI and ML', color: C.ml }, { name: 'LLM and agents', color: C.llm },
      { name: 'Web and backend', color: C.web }, { name: 'Hardware and tools', color: C.hw }
    ];
    const catName = { lang: 'Languages', ml: 'AI and ML', llm: 'LLM and agents', web: 'Web and backend', hw: 'Hardware and tools' };
    const N = [
      ['cpp', 'C / C++', 'lang', 130, 120, 3, 'Competitive programming, HSGS Code Camp teaching, Data Structures projects'],
      ['py', 'Python', 'lang', 270, 250, 4, 'Delivery Robot, Moffitt, FPT Meeting Assistant, Diamond Cafe'],
      ['ts', 'TypeScript', 'lang', 140, 400, 1, 'RealGarden'],
      ['sql', 'SQL', 'lang', 300, 470, 1, 'RealGarden (Prisma + Supabase)'],
      ['torch', 'PyTorch', 'ml', 460, 150, 1, 'Diamond Cafe (BiLSTM + attention)'],
      ['yolo', 'YOLOE + OpenVINO', 'ml', 590, 70, 1, 'SASE Delivery Robot'],
      ['clip', 'CLIP', 'ml', 610, 220, 1, 'Diamond Cafe menu search'],
      ['surv', 'Survival analysis', 'ml', 430, 330, 1, 'Moffitt (Kaplan-Meier, Cox PH)'],
      ['np', 'pandas + NumPy', 'ml', 450, 480, 2, 'Moffitt, Diamond Cafe'],
      ['lg', 'LangGraph', 'llm', 760, 160, 1, 'FPT Meeting Assistant'],
      ['rag', 'RAG + Qdrant', 'llm', 880, 260, 1, 'FPT cross-meeting chatbot'],
      ['gem', 'Gemini API', 'llm', 760, 330, 2, 'RealGarden agent, Diamond Cafe fallback'],
      ['fast', 'FastAPI', 'web', 640, 400, 3, 'FPT Meeting Assistant, Diamond Cafe, Moffitt prediction API'],
      ['next', 'Next.js + React', 'web', 820, 450, 1, 'RealGarden'],
      ['celery', 'Celery + Redis', 'web', 690, 500, 1, 'FPT async transcript processing'],
      ['pi', 'Raspberry Pi + ESP32', 'hw', 880, 100, 1, 'SASE Delivery Robot controller'],
      ['webots', 'Webots', 'hw', 920, 400, 1, 'SASE Delivery Robot simulation']
    ];
    const E = [['cpp','py'],['py','torch'],['py','np'],['py','surv'],['np','surv'],['torch','clip'],['torch','yolo'],['yolo','pi'],['pi','webots'],['yolo','webots'],['py','fast'],['fast','lg'],['lg','rag'],['lg','gem'],['gem','next'],['ts','next'],['ts','sql'],['sql','next'],['fast','celery'],['clip','fast'],['rag','gem'],['cpp','pi']];
    const byId = {}; N.forEach((n) => { byId[n[0]] = n; });
    const act = byId[s.skill] || N[1];
    const nodes = N.map((n) => {
      const size = 30 + Math.min(n[5], 4) * 10;
      return {
        name: n[1], color: C[n[2]], l: (n[3] / 10) + '%', t: (n[4] / 5.6) + '%', s: size + 'px',
        cls: n[0] === s.skill ? 'on' : '',
        aria: n[1] + ', used in ' + n[6],
        pick: () => this.setState({ skill: n[0] })
      };
    });
    const links = E.map((e) => {
      const a = byId[e[0]], b = byId[e[1]], hot = e[0] === s.skill || e[1] === s.skill;
      return { x1: a[3], y1: a[4], x2: b[3], y2: b[4], op: hot ? 0.85 : 0.22 };
    });
    const active = { name: act[1], cat: catName[act[2]], shipped: act[5] + (act[5] === 1 ? ' project' : ' projects'), where: act[6] };
    return { cats: cats, nodes: nodes, links: links, active: active };
  }
  renderVals() {
    const s = this.state, mx = s.mx, my = s.my, sy = Math.min(s.sy, 1400);
    const tr = (k, r, rot) => 'translate3d(' + (mx * k).toFixed(1) + 'px,' + (my * k + sy * r).toFixed(1) + 'px,0)' + (rot ? ' rotate(' + (rot + sy * 0.05 + mx * 10).toFixed(1) + 'deg)' : '');
    return {
      typed: s.typed,
      onMove: (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.setState({ mx: (e.clientX - r.left) / r.width - 0.5, my: (e.clientY - r.top) / r.height - 0.5 });
      },
      t1: tr(-36, 0.25), t2: tr(24, 0.12), t3: tr(-28, -0.18, 18), t4: tr(30, 0.35, 0), t5: tr(-18, -0.3), t6: tr(-10, -0.08),
      cueOpacity: s.sy > 60 ? 0 : 1,
      band: [0, 1, 2, 3],
      ...this.skillVals()
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS + BAND_CSS}</style>
      <div style={{ width: "100%", overflowX: "hidden" }}>
        <Nav active="home" />
        <main>
          <section id="top" className="gbg lt" onMouseMove={v.onMove} style={{ position: "relative", minHeight: "100vh", marginTop: "-72px", paddingTop: "72px", display: "flex", flexDirection: "column", overflow: "hidden", backgroundColor: "#FBF6EF", color: "#1A0129" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none" }}>
              <div style={{ position: "absolute", top: "9%", right: "-90px", width: "380px", height: "380px", borderRadius: "50%", border: "1.5px solid rgba(90,24,154,.3)", transform: v.t1 }}>
              </div>
              <div style={{ position: "absolute", top: "18%", right: "40px", width: "220px", height: "220px", borderRadius: "50%", border: "1px dashed rgba(110,95,120,.35)", transform: v.t2 }}>
              </div>
              <div style={{ position: "absolute", left: "4%", bottom: "16%", width: "120px", height: "120px", border: "1.5px solid #9D4EDD", opacity: ".45", transform: v.t3 }}>
              </div>
              <svg width="140" height="124" viewBox="0 0 140 124" style={{ position: "absolute", left: "46%", top: "8%", opacity: ".45", transform: v.t4 }}>
                <polygon points="70,4 136,120 4,120" fill="none" stroke="#5A189A" strokeWidth="1.5" />
              </svg>
              <div style={{ position: "absolute", left: "30%", bottom: "8%", width: "72px", height: "72px", borderRadius: "50%", background: "#FFC880", opacity: ".7", transform: v.t5 }}>
              </div>
              <div style={{ position: "absolute", right: "12%", bottom: "22%", width: "10px", height: "10px", borderRadius: "50%", background: "#5A189A", transform: v.t2 }}>
              </div>
            </div>
            <div className="hg" style={{ position: "relative", zIndex: "2", flexGrow: "1", width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "40px 20px 120px" }}>
              <div style={{ minWidth: "0" }}>
                <p className="fi glass" style={{ display: "inline-flex", alignItems: "center", gap: "10px", margin: "0 0 28px", padding: "8px 14px", borderRadius: "999px", fontSize: "13px", color: "#5B4863", animationDelay: ".1s" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF9100" }}>
                  </span>
                  Open to Summer 2027 AI internships
                </p>
                <h1 className="fi font-heading hero-h" style={{ margin: "0", animationDelay: ".25s" }}>
                  I build
                  <br />
                  <span className="font-heading hero-typed" style={{ display: "inline-block", minHeight: "1.1em", color: "#5A189A", fontStyle: "italic", fontWeight: "inherit", fontSize: "1em", letterSpacing: "inherit" }}>
                    {v.typed}
                    <span aria-hidden="true" style={{ display: "inline-block", width: "3px", height: ".9em", marginLeft: "4px", verticalAlign: "-0.08em", background: "#5A189A", animation: "blink 1s steps(1) infinite" }}>
                    </span>
                  </span>
                  <br />
                  that hold up in the real world.
                </h1>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  I build LLM pipelines, computer vision systems, health AI models and full-stack AI apps.
                </span>
                <p className="fi" style={{ margin: "28px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#5B4863", animationDelay: ".45s" }}>
                  Minh Hoa Vu, CS student at USF and former AI Engineer Intern at FPT Software, turning research into systems people actually use.
                </p>
                <div className="fi" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px", animationDelay: ".6s" }}>
                  <a href="/projects" className="btn pulse" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", fontWeight: "600", textDecoration: "none" }}>
                    View Portfolio
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  <a href="/Minh_Hoa_Vu_Resume.pdf" download="Minh_Hoa_Vu_Resume.pdf" className="btn glass" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "999px", color: "#1A0129", fontWeight: "600", textDecoration: "none" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 3v12M6 11l6 6 6-6M4 21h16" />
                    </svg>
                    Download CV
                  </a>
                </div>
                <ul className="fi" aria-label="Awards" style={{ listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px", padding: "0", margin: "44px 0 0", maxWidth: "640px", animationDelay: ".75s" }}>
                  <li style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px", borderRadius: "22px", background: "#FFC880", color: "#1A0129", boxShadow: "0 14px 30px rgba(26,1,41,.14)" }}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1A0129" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
                      <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                    </svg>
                    <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: "900", fontSize: "56px", lineHeight: ".9" }}>
                      1x
                    </strong>
                    <span style={{ fontSize: "17px", fontWeight: "700" }}>
                      Hackathon winner
                    </span>
                    <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#3C096C" }}>
                      Best Use of Google Gemini API, HackJam 2026, 45+ teams
                    </span>
                  </li>
                  <li style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "22px", borderRadius: "22px", background: "#1A0129", color: "#FBF6EF", boxShadow: "0 14px 30px rgba(26,1,41,.14)" }}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFC880" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
                    </svg>
                    <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontWeight: "900", fontSize: "56px", lineHeight: ".9", color: "#FFC880" }}>
                      4.0
                    </strong>
                    <span style={{ fontSize: "17px", fontWeight: "700" }}>
                      GPA, Dean's List twice
                    </span>
                    <span style={{ fontSize: "13px", lineHeight: "1.45", color: "#CBC2D2" }}>
                      Fall 2025 and Spring 2026, University of South Florida
                    </span>
                  </li>
                </ul>
              </div>
              <div className="fi" style={{ display: "flex", flexDirection: "column", gap: "14px", animationDelay: ".5s", transform: v.t6 }}>
                <p style={{ margin: "0", fontFamily: "var(--font-body)", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#6E5F78" }}>
                  Now building
                </p>
                <article className="glass" style={{ padding: "20px", borderRadius: "20px" }}>
                  <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#5A189A", fontFamily: "var(--font-body)" }}>
                    Moffitt Cancer Center
                  </p>
                  <h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>
                    Survival models for mortality risk
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5B4863" }}>
                    Kaplan-Meier from scratch, Cox PH vs ML, and how AUC holds up on unseen subgroups.
                  </p>
                </article>
                <article className="glass" style={{ padding: "20px", borderRadius: "20px", marginLeft: "24px" }}>
                  <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#5A189A", fontFamily: "var(--font-body)" }}>
                    SASE Delivery Robot
                  </p>
                  <h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>
                    Real-time obstacle detection
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5B4863" }}>
                    YOLOE on 48 outdoor classes, zero collisions in 10 simulated safety checks.
                  </p>
                </article>
                <article className="glass" style={{ padding: "20px", borderRadius: "20px" }}>
                  <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#5A189A", fontFamily: "var(--font-body)" }}>
                    Diamond Cafe app
                  </p>
                  <h3 style={{ margin: "0 0 6px", fontSize: "18px" }}>
                    Menu search in plain language
                  </h3>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.5", color: "#5B4863" }}>
                    A BiLSTM reads Vietnamese feedback, and CLIP matches cravings to real dish photos.
                  </p>
                </article>
              </div>
            </div>
            <a href="#skills" aria-label="Scroll to skills" style={{ position: "absolute", zIndex: "2", left: "50%", bottom: "28px", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", color: "#6E5F78", textDecoration: "none", fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", opacity: v.cueOpacity }}>
              <span style={{ width: "26px", height: "42px", border: "1.5px solid #6E5F78", borderRadius: "14px", display: "flex", justifyContent: "center", paddingTop: "8px" }}>
                <span style={{ width: "4px", height: "8px", borderRadius: "2px", background: "#5A189A", animation: "wheel 1.8s ease-in-out infinite" }}>
                </span>
              </span>
              Scroll{" "}
            </a>
          </section>
          <section id="skills" aria-labelledby="skills-h" className="gbg" style={{ backgroundColor: "#1A0129", padding: "112px 20px 136px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div className="rv" style={{ maxWidth: "640px" }}>
                <p style={{ margin: "0 0 14px", fontFamily: "var(--font-body)", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFC880" }}>
                  Skills
                </p>
                <h2 id="skills-h" style={{ margin: "0 0 14px", fontSize: "clamp(26px, 3.4vw, 36px)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
                  A constellation, not a checklist.
                </h2>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#CBC2D2" }}>
                  Bigger stars were used in more shipped projects. Lines connect tools I combine. Hover or tab to a star to see where I used it.
                </p>
              </div>
              <ul style={{ listStyle: "none", padding: "0", margin: "28px 0 0", display: "flex", flexWrap: "wrap", gap: "18px", fontSize: "13px", color: "#CBC2D2" }}>
                {(v.cats || []).map((c, $index) => (
                  <React.Fragment key={$index}>
                    <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: c.color }}>
                      </span>
                      {c.name}
                    </li>
                  </React.Fragment>
                ))}
              </ul>
              <div style={{ display: "grid", gap: "24px", marginTop: "24px" }}>
                <div style={{ overflowX: "auto", borderRadius: "24px", border: "1px solid rgba(157,78,221,.18)", background: "rgba(60,9,108,.55)" }}>
                  <div style={{ position: "relative", minWidth: "760px", aspectRatio: "1000 / 560" }}>
                    <svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                      {(v.links || []).map((l, $index) => (
                        <React.Fragment key={$index}>
                          <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#FFC880" strokeOpacity={l.op} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                        </React.Fragment>
                      ))}
                    </svg>
                    {(v.nodes || []).map((n, $index) => (
                      <React.Fragment key={$index}>
                        <button type="button" className={`node ${n.cls}`} aria-label={n.aria} onMouseEnter={n.pick} onFocus={n.pick} onClick={n.pick} style={{ position: "absolute", left: n.l, top: n.t, width: n.s, height: n.s, transform: "translate(-50%, -50%)", borderRadius: "50%", border: "0", padding: "0", cursor: "pointer", background: n.color }}>
                          <span style={{ position: "absolute", left: "50%", top: "100%", transform: "translateX(-50%)", marginTop: "8px", whiteSpace: "nowrap", fontSize: "13px", fontWeight: "500", color: "#FBF6EF" }}>
                            {n.name}
                          </span>
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="glass" aria-live="polite" style={{ padding: "22px 24px", borderRadius: "20px", display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "center" }}>
                  <div style={{ minWidth: "180px" }}>
                    <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#FFC880", fontFamily: "var(--font-body)" }}>
                      {v.active.cat}
                    </p>
                    <h3 style={{ margin: "0", fontSize: "24px" }}>
                      {v.active.name}
                    </h3>
                  </div>
                  <div>
                    <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#A8A2AB" }}>
                      Shipped in
                    </p>
                    <p style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>
                      {v.active.shipped}
                    </p>
                  </div>
                  <div style={{ flex: "1 1 260px" }}>
                    <p style={{ margin: "0 0 4px", fontSize: "12px", color: "#A8A2AB" }}>
                      Where
                    </p>
                    <p style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>
                      {v.active.where}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div aria-hidden="true" style={{ position: "relative", zIndex: "3", height: "0" }}>
            <div style={{ position: "absolute", left: "-5%", width: "110%", top: "-34px", height: "68px", display: "flex", alignItems: "center", overflow: "hidden", background: "#FFC880", color: "#1A0129", transform: "rotate(-2.2deg)", boxShadow: "0 12px 30px rgba(26,1,41,.35)" }}>
              <div className="band" style={{ display: "flex", width: "max-content", whiteSpace: "nowrap", fontFamily: "var(--font-heading)", fontSize: "30px", textTransform: "uppercase", lineHeight: "1" }}>
                {v.band.map((r) => (
                  <React.Fragment key={r}>
                    {BAND_ITEMS.map((t, i) => (
                      <span key={i} style={{ paddingLeft: "24px" }}>
                        {t}
                        <span style={{ color: "#5A189A", paddingLeft: "24px" }}>
                          /
                        </span>
                      </span>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          <section id="featured" aria-labelledby="feat-h" style={{ background: "#3C096C", padding: "136px 20px 104px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div className="rv" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", marginBottom: "36px" }}>
                <div>
                  <p style={{ margin: "0 0 14px", fontFamily: "var(--font-body)", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFC880" }}>
                    Featured work
                  </p>
                  <h2 id="feat-h" style={{ margin: "0", fontSize: "clamp(26px, 3.4vw, 36px)", lineHeight: "1.1", letterSpacing: "-0.02em" }}>
                    Three projects to start with
                  </h2>
                </div>
                <a href="/projects" className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid rgba(255,200,128,.55)", color: "#FBF6EF", textDecoration: "none", fontWeight: "600" }}>
                  All projects
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <div className="fw st">
                <a href="/case-study" className="card rv" style={{ display: "block", borderRadius: "22px", overflow: "hidden", background: "#1A0129", border: "1px solid rgba(157,78,221,.25)", textDecoration: "none", color: "#FBF6EF" }}>
                  <div className="gbg" style={{ height: "200px", backgroundColor: "#5A189A", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                    <span aria-hidden="true" style={{ font: "500 30px var(--font-body)" }}>
                      YOLOE
                    </span>
                  </div>
                  <div style={{ padding: "20px 22px 24px" }}>
                    <p style={{ margin: "0 0 8px", fontSize: "12px", color: "#FFC880", fontFamily: "var(--font-body)" }}>
                      Robotics · Autonomy
                    </p>
                    <h3 style={{ margin: "0 0 8px", fontSize: "21px" }}>
                      SASE Delivery Robot
                    </h3>
                    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#CBC2D2" }}>
                      Zero collisions in 10 simulated safety checks.
                    </p>
                  </div>
                </a>
                <a href="/projects" className="card rv" style={{ display: "block", borderRadius: "22px", overflow: "hidden", background: "#1A0129", border: "1px solid rgba(157,78,221,.25)", textDecoration: "none", color: "#FBF6EF" }}>
                  <div className="gbg" style={{ height: "200px", backgroundColor: "#B38553", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                    <span aria-hidden="true" style={{ font: "500 30px var(--font-body)" }}>
                      14 tools
                    </span>
                  </div>
                  <div style={{ padding: "20px 22px 24px" }}>
                    <p style={{ margin: "0 0 8px", fontSize: "12px", color: "#FFC880", fontFamily: "var(--font-body)" }}>
                      Sustainability · HackJam 2026
                    </p>
                    <h3 style={{ margin: "0 0 8px", fontSize: "21px" }}>
                      RealGarden
                    </h3>
                    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#CBC2D2" }}>
                      Best Use of Gemini API among 45+ teams.
                    </p>
                  </div>
                </a>
                <a href="/projects" className="card rv" style={{ display: "block", borderRadius: "22px", overflow: "hidden", background: "#1A0129", border: "1px solid rgba(157,78,221,.25)", textDecoration: "none", color: "#FBF6EF" }}>
                  <div className="gbg" style={{ height: "200px", backgroundColor: "#440052", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                    <span aria-hidden="true" style={{ font: "500 30px var(--font-body)" }}>
                      S(t)
                    </span>
                  </div>
                  <div style={{ padding: "20px 22px 24px" }}>
                    <p style={{ margin: "0 0 8px", fontSize: "12px", color: "#FFC880", fontFamily: "var(--font-body)" }}>
                      Healthcare · Moffitt
                    </p>
                    <h3 style={{ margin: "0 0 8px", fontSize: "21px" }}>
                      Mortality Risk Models
                    </h3>
                    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#CBC2D2" }}>
                      Cox PH vs ML on national health data.
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </section>
          <section aria-labelledby="ex-h" className="lt" style={{ backgroundColor: "#E6D7FA", color: "#1A0129", padding: "104px 20px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <h2 id="ex-h" className="rv" style={{ margin: "0 0 32px", fontSize: "clamp(24px, 3vw, 32px)", letterSpacing: "-0.02em" }}>
                Get to know me
              </h2>
              <div className="ex st">
                <a href="/projects" className="card glass rv" style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "28px", borderRadius: "22px", textDecoration: "none", color: "#1A0129" }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#5A189A" }}>
                    01 · Projects
                  </span>
                  <h3 style={{ margin: "0", fontSize: "22px" }}>
                    Five projects
                  </h3>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5B4863" }}>
                    Robotics, LLM agents and health AI, each with the result it delivered.
                  </p>
                </a>
                <a href="/experience" className="card glass rv" style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "28px", borderRadius: "22px", textDecoration: "none", color: "#1A0129" }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#5A189A" }}>
                    02 · Experience
                  </span>
                  <h3 style={{ margin: "0", fontSize: "22px" }}>
                    Internships, research and leadership
                  </h3>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5B4863" }}>
                    From FPT Software and Moffitt Cancer Center to running operations for SASE.
                  </p>
                </a>
                <a href="/Minh_Hoa_Vu_Resume.pdf" download="Minh_Hoa_Vu_Resume.pdf" className="card glass rv" style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "28px", borderRadius: "22px", textDecoration: "none", color: "#1A0129" }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#5A189A" }}>
                    03 · Resume
                  </span>
                  <h3 style={{ margin: "0", fontSize: "22px" }}>
                    One-page CV
                  </h3>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#5B4863" }}>
                    Education, experience and the full skill list, ready to forward to your team.
                  </p>
                </a>
              </div>
              <div className="rv" style={{ marginTop: "56px", padding: "40px 32px", borderRadius: "28px", background: "#1A0129", color: "#FBF6EF", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
                <h3 style={{ margin: "0", fontSize: "clamp(22px, 2.8vw, 30px)", letterSpacing: "-0.02em", maxWidth: "620px" }}>
                  Hiring for Summer 2027 or have a project in mind?
                </h3>
                <a href="/contact" className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", borderRadius: "999px", background: "#FFC880", color: "#1A0129", fontWeight: "600", textDecoration: "none" }}>
                  Start a conversation
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer style={{ background: "#1A0129", borderTop: "1px solid rgba(157,78,221,.15)", padding: "40px 20px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
            <a href="/" style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "20px", color: "#FBF6EF", textDecoration: "none" }}>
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
