import React from 'react';
import { THEME_CSS } from './theme.js';
import Nav from './Nav.jsx';

const CSS = "html{scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:#1A0129;color:#FBF6EF;font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.07) 1px,transparent 1px);background-size:56px 56px}\n.glass{background:rgba(251,246,239,.06);border:1px solid rgba(157,78,221,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\n@keyframes up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}@keyframes blink{50%{opacity:0}}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(157,78,221,.55)}70%,100%{box-shadow:0 0 0 14px rgba(157,78,221,0)}}@keyframes mq{to{transform:translateX(-50%)}}@keyframes wheel{0%{transform:translateY(0);opacity:1}80%,100%{transform:translateY(12px);opacity:0}}@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}\n.fi{animation:up .9s cubic-bezier(.2,.7,.2,1) both}.rv{animation:up .8s cubic-bezier(.2,.7,.2,1) both}\n@supports (animation-timeline:view()){.rv{animation-timeline:view();animation-range:entry 0% entry 40%}.st>.rv:nth-child(2){animation-range:entry 6% entry 46%}.st>.rv:nth-child(3){animation-range:entry 12% entry 52%}.st>.rv:nth-child(4){animation-range:entry 18% entry 58%}.st>.rv:nth-child(5){animation-range:entry 24% entry 64%}.st>.rv:nth-child(6){animation-range:entry 30% entry 70%}}\n.btn{transition:transform .2s,background-color .2s,color .2s}.btn:hover{transform:translateY(-2px)}.pulse{animation:pulse 2.4s infinite}.soc{transition:transform .2s}.soc:hover{transform:scale(1.15)}\n.card{transition:transform .3s}.card:hover{transform:translateY(-4px)}.card .ov{opacity:0;transition:opacity .25s}.card:hover .ov,.card:focus-within .ov{opacity:1}\n.tab{cursor:pointer;transition:background-color .2s,color .2s}.tab:hover{color:#FBF6EF}.tab.on{background:#FFC880;color:#1A0129;border-color:#FFC880}\n.node{transition:transform .25s,box-shadow .25s}.node:hover,.node.on{transform:translate(-50%,-50%) scale(1.12)!important;box-shadow:0 0 0 6px rgba(157,78,221,.22)}\n.mq{animation:mq 70s linear infinite}.mqw:hover .mq{animation-play-state:paused}.mq>article:nth-child(even){margin-top:44px}\n.hg,.ab,.ct{display:grid;gap:40px}.sv,.ps,.fw,.ex{display:grid;gap:20px}.mas{columns:1;column-gap:24px}.dl{display:none}\n.tli{display:grid;grid-template-columns:40px minmax(0,1fr);gap:16px;position:relative}.tline{left:19px}.tli .dot{grid-column:1;grid-row:1}.tli .box{grid-column:2;grid-row:1}\n@media(min-width:720px){.mas{columns:2}.sv,.fw,.ex{grid-template-columns:repeat(3,minmax(0,1fr))}.ps{grid-template-columns:repeat(4,minmax(0,1fr))}.dl{display:block}}\n@media(min-width:960px){.hg{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}.ab{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:start}.ct{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mas{columns:3}.tline{left:calc(50% - 1px)}.tli{grid-template-columns:minmax(0,1fr) 56px minmax(0,1fr)}.tli .dot{grid-column:2}.tli .box{grid-column:1;text-align:right}.tli:nth-child(even) .box{grid-column:3;text-align:left}.tli .tags{justify-content:flex-end}.tli:nth-child(even) .tags{justify-content:flex-start}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}" + THEME_CSS;

export default class ContactPage extends React.Component {
  constructor(props) { super(props); this.state = { sent: false, sending: false }; }
  componentWillUnmount() { clearTimeout(this.st); }
  renderVals() {
    const s = this.state;
    return {
      sent: s.sent, notSent: !s.sent, sending: s.sending,
      submitLabel: s.sending ? 'Sending…' : 'Send message',
      submit: (e) => {
        e.preventDefault();
        if (s.sending) return;
        this.setState({ sending: true });
        this.st = setTimeout(() => this.setState({ sending: false, sent: true }), 900);
      },
      reset: () => this.setState({ sent: false })
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div style={{ width: "100%", overflowX: "hidden" }}>
        <Nav active="contact" />
        <main>
          <section id="contact" aria-labelledby="contact-h" className="gbg lt" style={{ backgroundColor: "#FBF6EF", padding: "72px 20px 112px" }}>
            <div className="ct rv" style={{ maxWidth: "1200px", margin: "0 auto", alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <p style={{ margin: "0", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#5A189A" }}>
                  Contact
                </p>
                <h2 id="contact-h" style={{ margin: "0", fontSize: "clamp(36px, 5.5vw, 60px)", lineHeight: "1.04", letterSpacing: "-0.03em" }}>
                  Have a problem worth a model? Let's build it.
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#5B4863" }}>
                  Recruiting for an AI or ML internship, or looking for a research assistant? I reply within two days.
                </p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#6E5F78" }}>
                  You get a builder who reads the paper, writes the tests and explains the tradeoffs in plain language.
                </p>
                <ul style={{ listStyle: "none", padding: "0", margin: "8px 0 0", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A189A" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    <a href="mailto:vuminhhoa07@gmail.com" style={{ color: "#1A0129", textDecoration: "none", fontSize: "16px" }}>
                      vuminhhoa07@gmail.com
                    </a>
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5A189A" strokeWidth="1.8" aria-hidden="true">
                      <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                    <a href="tel:+16562122867" style={{ color: "#1A0129", textDecoration: "none", fontSize: "16px" }}>
                      +1 (656) 212-2867
                    </a>
                  </li>
                </ul>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a href="https://github.com/hoacacao07" aria-label="GitHub profile" className="soc glass" style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A0129" strokeWidth="1.8" aria-hidden="true">
                      <path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.5s-1.1-.4-3.6 1.4a12 12 0 0 0-6.4 0C6.1 1.1 5 1.4 5 1.4a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 3.5 8.5c0 5.1 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21" />
                    </svg>
                  </a>
                  <a href="https://linkedin.com/in/hoa" aria-label="LinkedIn profile" className="soc glass" style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A0129" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                    </svg>
                  </a>
                  <a href="mailto:vuminhhoa07@gmail.com" aria-label="Send an email" className="soc glass" style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A0129" strokeWidth="1.8" aria-hidden="true">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                    </svg>
                  </a>
                </div>
                <a href="#contact-form" className="btn pulse" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 28px", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", fontWeight: "600", textDecoration: "none", marginTop: "6px" }}>
                  Send a message
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <div className="glass" style={{ padding: "28px", borderRadius: "26px" }}>
                {v.sent && (<>
                  <div role="status" style={{ minHeight: "420px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "16px", animation: "pop .5s cubic-bezier(.2,.9,.3,1.3) both" }}>
                    <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
                      <circle cx="42" cy="42" r="38" fill="none" stroke="#5A189A" strokeWidth="3" strokeDasharray="240" strokeDashoffset="240" style={{ animation: "draw .7s ease forwards" }} />
                      <path d="M27 43l10 10 20-22" fill="none" stroke="#5A189A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="50" strokeDashoffset="50" style={{ animation: "draw .4s .6s ease forwards" }} />
                    </svg>
                    <h3 style={{ margin: "0", fontSize: "26px" }}>
                      Message sent
                    </h3>
                    <p style={{ margin: "0", maxWidth: "320px", color: "#5B4863", lineHeight: "1.6" }}>
                      Thanks for reaching out. I will get back to you within two days.
                    </p>
                    <button type="button" onClick={v.reset} className="btn" style={{ minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "1px solid rgba(157,78,221,.5)", background: "transparent", color: "#1A0129", font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
                      Send another
                    </button>
                  </div>
                </>)}
                {v.notSent && (<>
                  <form id="contact-form" onSubmit={v.submit} aria-labelledby="form-h" className="st" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    <h3 id="form-h" className="rv" style={{ margin: "0", fontSize: "22px" }}>
                      Tell me about your project
                    </h3>
                    <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="cf-name" style={{ fontSize: "14px", color: "#5B4863" }}>
                        Name
                      </label>
                      <input id="cf-name" name="name" type="text" required autoComplete="name" style={{ minHeight: "48px", padding: "0 16px", borderRadius: "12px", border: "1px solid rgba(157,78,221,.3)", background: "#FFFFFF", color: "#1A0129", font: "16px Inter, sans-serif" }} />
                    </div>
                    <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="cf-email" style={{ fontSize: "14px", color: "#5B4863" }}>
                        Email
                      </label>
                      <input id="cf-email" name="email" type="email" required autoComplete="email" style={{ minHeight: "48px", padding: "0 16px", borderRadius: "12px", border: "1px solid rgba(157,78,221,.3)", background: "#FFFFFF", color: "#1A0129", font: "16px Inter, sans-serif" }} />
                    </div>
                    <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="cf-type" style={{ fontSize: "14px", color: "#5B4863" }}>
                        Project type
                      </label>
                      <select id="cf-type" name="type" style={{ minHeight: "48px", padding: "0 12px", borderRadius: "12px", border: "1px solid rgba(157,78,221,.3)", background: "#FFFFFF", color: "#1A0129", font: "16px Inter, sans-serif" }}>
                        <option>
                          Internship or full-time role
                        </option>
                        <option>
                          Research collaboration
                        </option>
                        <option>
                          LLM or agent app
                        </option>
                        <option>
                          Computer vision
                        </option>
                        <option>
                          Something else
                        </option>
                      </select>
                    </div>
                    <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="cf-msg" style={{ fontSize: "14px", color: "#5B4863" }}>
                        Message
                      </label>
                      <textarea id="cf-msg" name="message" rows="4" required aria-describedby="cf-hint" style={{ padding: "14px 16px", borderRadius: "12px", border: "1px solid rgba(157,78,221,.3)", background: "#FFFFFF", color: "#1A0129", font: "16px/1.5 Inter, sans-serif", resize: "vertical" }}>
                      </textarea>
                      <span id="cf-hint" style={{ fontSize: "12px", color: "#6E5F78" }}>
                        A few lines on the problem and timeline is plenty.
                      </span>
                    </div>
                    <button type="submit" className="btn rv" aria-busy={v.sending} style={{ minHeight: "52px", border: "0", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", font: "600 16px Inter, sans-serif", cursor: "pointer" }}>
                      {v.submitLabel}
                    </button>
                  </form>
                </>)}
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
