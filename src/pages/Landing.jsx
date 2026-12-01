import React from 'react';
import { THEME_CSS } from './theme.js';

const CSS = "body{margin:0;background:#1A0129;color:#FBF6EF;font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.07) 1px,transparent 1px);background-size:56px 56px}\n@keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}@keyframes blink{50%{opacity:0}}\n.fi{animation:up .8s cubic-bezier(.2,.7,.2,1) both}.btn{transition:transform .2s}.btn:hover{transform:translateY(-2px)}\n.row{transition:background-color .2s}.row:hover{background-color:rgba(157,78,221,.08)}\n.pf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.wk{display:grid;gap:6px 24px;grid-template-columns:minmax(0,1fr)}\n@media(min-width:760px){.wk{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) minmax(0,1.3fr) 24px;align-items:center}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}" + THEME_CSS;

export default class LandingPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { typed: '', ri: 0, del: false };
    this.roles = ['LLM pipelines', 'computer vision systems', 'health AI models', 'full-stack AI apps'];
    this.ci = 0;
  }
  componentDidMount() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setState({ typed: this.roles[0] }); return; }
    const tick = () => {
      let ri = this.state.ri, del = this.state.del, d = 70;
      const r = this.roles[ri];
      if (!del) { this.ci++; if (this.ci >= r.length) { this.ci = r.length; del = true; d = 1700; } }
      else { this.ci--; d = 35; if (this.ci <= 0) { this.ci = 0; del = false; ri = (ri + 1) % this.roles.length; d = 350; } }
      this.setState({ typed: r.slice(0, this.ci), del: del, ri: ri });
      this.t = setTimeout(tick, d);
    };
    this.t = setTimeout(tick, 600);
  }
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() { return { typed: this.state.typed }; }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div className="gbg" style={{ minHeight: "100vh", backgroundColor: "#1A0129", display: "flex", flexDirection: "column" }}>
        <nav aria-label="Primary" style={{ width: "100%", maxWidth: "1040px", margin: "0 auto", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <a href="#top" style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "22px", color: "#FBF6EF", textDecoration: "none" }}>
            Hoa
            <span style={{ color: "#FFC880" }}>
              .
            </span>
          </a>
          <div style={{ display: "flex", gap: "6px" }}>
            <a href="https://github.com/hoacacao07" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 14px", color: "#CBC2D2", textDecoration: "none", fontSize: "14px" }}>
              GitHub
            </a>
            <a href="/Minh_Hoa_Vu_Resume.pdf" download="Minh_Hoa_Vu_Resume.pdf" className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(157,78,221,.45)", color: "#FBF6EF", textDecoration: "none", fontSize: "14px", fontWeight: "500" }}>
              Resume
            </a>
          </div>
        </nav>
        <main id="top" style={{ flexGrow: "1", width: "100%", maxWidth: "1040px", margin: "0 auto", padding: "48px 20px 64px", display: "flex", flexDirection: "column", gap: "88px" }}>
          <section aria-labelledby="hero-h">
            <p className="fi" style={{ display: "inline-flex", alignItems: "center", gap: "10px", margin: "0 0 28px", padding: "8px 14px", borderRadius: "999px", background: "rgba(251,246,239,.06)", border: "1px solid rgba(157,78,221,.25)", fontSize: "13px", color: "#CBC2D2" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FFC880" }}>
              </span>
              Open to Summer 2027 AI internships
            </p>
            <h1 id="hero-h" className="fi" style={{ margin: "0", fontSize: "clamp(40px, 7.5vw, 80px)", lineHeight: "1.02", letterSpacing: "-0.03em", animationDelay: ".1s" }}>
              I build AI that holds up in the real world.
            </h1>
            <p className="fi" aria-hidden="true" style={{ margin: "20px 0 0", minHeight: "1.4em", fontFamily: "'JetBrains Mono', monospace", fontSize: "clamp(18px, 2.4vw, 24px)", color: "#FFC880", animationDelay: ".2s" }}>
              &gt; {v.typed}
              <span style={{ display: "inline-block", width: ".55em", height: "1em", marginLeft: "4px", verticalAlign: "-0.15em", background: "#FFC880", animation: "blink 1s steps(1) infinite" }}>
              </span>
            </p>
            <p className="fi" style={{ margin: "20px 0 0", maxWidth: "600px", fontSize: "18px", lineHeight: "1.6", color: "#CBC2D2", animationDelay: ".3s" }}>
              I'm Minh Hoa Vu, a CS student at USF building LLM pipelines, computer vision and health AI, from FPT Software to Moffitt Cancer Center.
            </p>
            <div className="fi" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px", animationDelay: ".4s" }}>
              <a href="mailto:vuminhhoa07@gmail.com" className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "999px", background: "#FFC880", color: "#1A0129", fontWeight: "600", textDecoration: "none" }}>
                Get in touch
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a href="/" className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", borderRadius: "999px", border: "1px solid rgba(157,78,221,.45)", color: "#FBF6EF", fontWeight: "600", textDecoration: "none" }}>
                Full portfolio
              </a>
            </div>
            <ul className="pf fi" style={{ listStyle: "none", padding: "0", margin: "48px 0 0", animationDelay: ".5s" }}>
              <li style={{ padding: "16px", borderRadius: "16px", background: "rgba(251,246,239,.05)", border: "1px solid rgba(157,78,221,.18)" }}>
                <strong style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 34px)" }}>
                  1x
                </strong>
                <span style={{ fontSize: "13px", color: "#CBC2D2" }}>
                  Hackathon winner
                </span>
              </li>
              <li style={{ padding: "16px", borderRadius: "16px", background: "rgba(251,246,239,.05)", border: "1px solid rgba(157,78,221,.18)" }}>
                <strong style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 34px)" }}>
                  0
                </strong>
                <span style={{ fontSize: "13px", color: "#CBC2D2" }}>
                  Collisions in 10 simulated safety tests
                </span>
              </li>
              <li style={{ padding: "16px", borderRadius: "16px", background: "rgba(251,246,239,.05)", border: "1px solid rgba(157,78,221,.18)" }}>
                <strong style={{ display: "block", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(24px, 4vw, 34px)" }}>
                  4.0
                </strong>
                <span style={{ fontSize: "13px", color: "#CBC2D2" }}>
                  GPA, Dean's List twice
                </span>
              </li>
            </ul>
          </section>
          <section aria-labelledby="projects-h">
            <h2 id="projects-h" style={{ margin: "0 0 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: "500", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFC880" }}>
              Selected <span style={{ color: "#5A189A" }}>projects</span>
            </h2>
            <ul style={{ listStyle: "none", padding: "0", margin: "0", borderTop: "1px solid rgba(157,78,221,.2)" }}>
              <li style={{ borderBottom: "1px solid rgba(157,78,221,.2)" }}>
                <a href="/case-study" className="row wk" style={{ padding: "22px 12px", color: "#FBF6EF", textDecoration: "none" }}>
                  <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "21px" }}>
                    SASE Delivery Robot
                  </strong>
                  <span style={{ fontSize: "14px", color: "#A8A2AB" }}>
                    Computer vision lead
                  </span>
                  <span style={{ fontSize: "15px", color: "#CBC2D2" }}>
                    YOLOE detection, zero collisions in 10 simulated checks
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC880" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
              <li style={{ borderBottom: "1px solid rgba(157,78,221,.2)" }}>
                <a href="/projects" className="row wk" style={{ padding: "22px 12px", color: "#FBF6EF", textDecoration: "none" }}>
                  <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "21px" }}>
                    Meeting Assistant
                  </strong>
                  <span style={{ fontSize: "14px", color: "#A8A2AB" }}>
                    AI Engineer Intern, FPT Software
                  </span>
                  <span style={{ fontSize: "15px", color: "#CBC2D2" }}>
                    LangGraph pipeline with RAG across hundreds of meetings
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC880" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
              <li style={{ borderBottom: "1px solid rgba(157,78,221,.2)" }}>
                <a href="/projects" className="row wk" style={{ padding: "22px 12px", color: "#FBF6EF", textDecoration: "none" }}>
                  <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "21px" }}>
                    RealGarden
                  </strong>
                  <span style={{ fontSize: "14px", color: "#A8A2AB" }}>
                    HackJam 2026 winner
                  </span>
                  <span style={{ fontSize: "15px", color: "#CBC2D2" }}>
                    Gemini agent with 14 tools, built in 12 hours
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC880" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
              <li style={{ borderBottom: "1px solid rgba(157,78,221,.2)" }}>
                <a href="/projects" className="row wk" style={{ padding: "22px 12px", color: "#FBF6EF", textDecoration: "none" }}>
                  <strong style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "21px" }}>
                    Mortality Risk Models
                  </strong>
                  <span style={{ fontSize: "14px", color: "#A8A2AB" }}>
                    Research Assistant, Moffitt
                  </span>
                  <span style={{ fontSize: "15px", color: "#CBC2D2" }}>
                    Survival analysis, Cox PH benchmarked against ML
                  </span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC880" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              </li>
            </ul>
          </section>
          <section aria-labelledby="cta-h" style={{ padding: "40px 32px", borderRadius: "28px", background: "#FFC880", color: "#1A0129", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div>
              <h2 id="cta-h" style={{ margin: "0 0 8px", fontSize: "clamp(26px, 4vw, 38px)", letterSpacing: "-0.02em" }}>
                Let's build something useful.
              </h2>
              <p style={{ margin: "0", fontSize: "16px", color: "#3C096C" }}>
                Internships, research or a product idea. I reply within two days.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <a href="mailto:vuminhhoa07@gmail.com" className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", fontWeight: "600", textDecoration: "none" }}>
                vuminhhoa07@gmail.com
              </a>
              <a href="https://linkedin.com/in/hoa" className="btn" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 22px", borderRadius: "999px", border: "1.5px solid #1A0129", color: "#1A0129", fontWeight: "600", textDecoration: "none" }}>
                LinkedIn
              </a>
            </div>
          </section>
        </main>
        <footer style={{ width: "100%", maxWidth: "1040px", margin: "0 auto", padding: "24px 20px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", fontSize: "13px", color: "#A8A2AB" }}>
          <p style={{ margin: "0" }}>
            © 2026 Minh Hoa Vu
          </p>
          <p style={{ margin: "0" }}>
            Tampa, Florida · USF Computer Science
          </p>
        </footer>
      </div>
      </>
    );
  }
}
