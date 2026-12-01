import React from 'react';
import { THEME_CSS } from './theme.js';
import Nav from './Nav.jsx';

const CSS = "html{scroll-behavior:smooth;scroll-padding-top:88px}body{margin:0;background:#1A0129;color:#FBF6EF;font-family:Inter,system-ui,sans-serif}*{box-sizing:border-box}a{color:#FFC880}a:hover{color:#FBF6EF}h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif}\n.gbg{background-image:linear-gradient(rgba(157,78,221,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(157,78,221,.08) 1px,transparent 1px);background-size:48px 48px}\n@keyframes up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}@keyframes fade{from{opacity:0}to{opacity:1}}\n.rv{animation:up .8s cubic-bezier(.2,.7,.2,1) both}@supports (animation-timeline:view()){.rv{animation-timeline:view();animation-range:entry 0% entry 40%}}\n.btn{transition:transform .2s}.btn:hover{transform:translateY(-2px)}.thumb{transition:transform .3s,box-shadow .3s;cursor:zoom-in}.thumb:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.35)}\n.cs2,.g3,.ov4,.rs{display:grid;gap:20px}.rs{grid-template-columns:repeat(2,minmax(0,1fr))}\n@media(min-width:760px){.cs2{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.ov4{grid-template-columns:repeat(4,minmax(0,1fr))}.rs{grid-template-columns:repeat(3,minmax(0,1fr))}}\ninput[type=range].ba{-webkit-appearance:none;appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;background:transparent;cursor:ew-resize;opacity:0}\n\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}" + THEME_CSS;

export default class CaseStudyPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = { split: 50, lb: -1, p: 0 };
  }
  componentDidMount() {
    const el = document.getElementById('results');
    const run = () => {
      if (this.started) return; this.started = true;
      const t0 = performance.now(), dur = 1600;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        this.setState({ p: 1 - Math.pow(1 - k, 3) });
        if (k < 1) this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setState({ p: 1 }); return; }
    if (el && 'IntersectionObserver' in window) {
      this.io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { run(); this.io.disconnect(); } }, { threshold: 0.3 });
      this.io.observe(el);
    } else { run(); }
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); if (this.raf) cancelAnimationFrame(this.raf); }
  renderVals() {
    const s = this.state, p = s.p;
    const shots = [
      { title: 'Detection pipeline', cap: 'YOLOE tracking with distance and TTC', glyph: 'YOLOE', bg: '#5A189A' },
      { title: 'Control architecture', cap: 'Pi 5 to ESP32 over a custom serial protocol', glyph: '20 Hz', bg: '#B38553' },
      { title: 'Webots stress tests', cap: 'Delay and dropout scenarios, 10 safety checks', glyph: 'SIM', bg: '#571F7D' }
    ].map((g, i) => ({ ...g, aria: 'Open ' + g.title + ' image', open: () => this.setState({ lb: i }) }));
    const n = shots.length, cur = s.lb >= 0 ? shots[s.lb] : shots[0];
    const fmt = (v, d) => (v * p).toFixed(d);
    return {
      tools: [
        { ab: 'Py', name: 'Python' }, { ab: 'YO', name: 'YOLOE' }, { ab: 'OV', name: 'OpenVINO' }, { ab: 'NC', name: 'NCNN' },
        { ab: 'RPi', name: 'Raspberry Pi 5' }, { ab: 'ESP', name: 'ESP32' }, { ab: 'WB', name: 'Webots' }
      ],
      split: s.split, pos: s.split + '%', clipRight: (100 - s.split) + '%',
      onSplit: (e) => this.setState({ split: Number(e.target.value) }),
      shots: shots,
      lbOpen: s.lb >= 0,
      lb: { title: cur.title, cap: cur.cap, glyph: cur.glyph, bg: cur.bg, count: (s.lb + 1) + ' of ' + n },
      closeLb: () => this.setState({ lb: -1 }),
      prevLb: () => this.setState({ lb: (s.lb - 1 + n) % n }),
      nextLb: () => this.setState({ lb: (s.lb + 1) % n }),
      onLbKey: (e) => {
        if (e.key === 'Escape') this.setState({ lb: -1 });
        else if (e.key === 'ArrowLeft') this.setState({ lb: (s.lb - 1 + n) % n });
        else if (e.key === 'ArrowRight') this.setState({ lb: (s.lb + 1) % n });
      },
      stats: [
        { val: fmt(10, 0), unit: '/ 10', label: 'Safety checks passed in simulation' },
        { val: fmt(48, 0), unit: '', label: 'Outdoor object categories detected' },
        { val: fmt(0.75, 2), unit: 's', label: 'Worst-case stop after camera blockage' },
        { val: fmt(149, 0), unit: '', label: 'Unit tests backing the system' },
        { val: fmt(20, 0), unit: 'Hz', label: 'Stop or go control loop' },
        { val: fmt(300, 0), unit: 'ms', label: 'Firmware watchdog before auto-brake' }
      ]
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div style={{ width: "100%", overflowX: "hidden" }}>
        <Nav active="work" />
        <header className="gbg" style={{ position: "relative", backgroundColor: "#3C096C", minHeight: "72vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none" }}>
            <div style={{ position: "absolute", right: "-120px", top: "-80px", width: "520px", height: "520px", borderRadius: "50%", border: "1.5px solid rgba(157,78,221,.35)" }}>
            </div>
            <div style={{ position: "absolute", right: "8%", top: "18%", width: "230px", height: "150px", border: "2px solid #FFC880", borderRadius: "6px" }}>
              <span style={{ position: "absolute", top: "-26px", left: "-2px", padding: "3px 8px", background: "#FFC880", color: "#1A0129", font: "600 12px 'JetBrains Mono', monospace" }}>
                person · 0.92 · 3.4 m
              </span>
            </div>
            <div style={{ position: "absolute", right: "30%", top: "40%", width: "120px", height: "120px", border: "2px dashed #A8A2AB", borderRadius: "6px" }}>
              <span style={{ position: "absolute", top: "-26px", left: "-2px", padding: "3px 8px", background: "#A8A2AB", color: "#1A0129", font: "600 12px 'JetBrains Mono', monospace" }}>
                bench · 0.81
              </span>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", maxWidth: "1100px", margin: "0 auto", padding: "64px 20px 64px" }}>
            <a href="/projects" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", marginBottom: "40px", color: "#CBC2D2", textDecoration: "none", fontSize: "14px" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              All projects
            </a>
            <p className="rv" style={{ margin: "0 0 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFC880" }}>
              Case study · Robotics · 2026
            </p>
            <h1 className="rv" style={{ margin: "0", maxWidth: "820px", fontSize: "clamp(40px, 7vw, 80px)", lineHeight: "1.02", letterSpacing: "-0.03em" }}>
              SASE Delivery Robot
            </h1>
            <p className="rv" style={{ margin: "20px 0 0", maxWidth: "620px", fontSize: "20px", lineHeight: "1.55", color: "#CBC2D2" }}>
              Teaching a campus delivery robot to see, judge distance and stop safely, even when its own sensors fail.
            </p>
            <p style={{ margin: "28px 0 0", fontSize: "12px", color: "#A8A2AB" }}>
              [Hero image, replace with a full-width photo of the robot]
            </p>
          </div>
        </header>
        <main>
          <section aria-labelledby="ov-h" className="lt" style={{ padding: "96px 20px 48px", background: "#FBF6EF" }}>
            <div style={{ maxWidth: "760px", margin: "0 auto" }}>
              <h2 id="ov-h" className="rv" style={{ margin: "0 0 20px", fontSize: "32px", letterSpacing: "-0.02em" }}>
                Overview
              </h2>
              <p className="rv" style={{ margin: "0", fontSize: "19px", lineHeight: "1.8", color: "#5B4863" }}>
                The Society of Asian Scientists and Engineers at USF set out to build an autonomous robot that carries small deliveries across outdoor paths. As Computer Vision Lead, I owned how the robot perceives the world and how that perception turns into a safe decision to stop or go.
              </p>
            </div>
            <dl className="ov4 rv" style={{ maxWidth: "1100px", margin: "56px auto 0", padding: "28px", borderRadius: "22px", border: "1px solid rgba(157,78,221,.2)" }}>
              <div>
                <dt style={{ fontSize: "12px", color: "#6E5F78", marginBottom: "6px" }}>
                  Role
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  Computer Vision Lead
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: "12px", color: "#6E5F78", marginBottom: "6px" }}>
                  Timeline
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  Sep to Nov 2026
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: "12px", color: "#6E5F78", marginBottom: "6px" }}>
                  Team
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  SASE Projects Team
                </dd>
              </div>
              <div>
                <dt style={{ fontSize: "12px", color: "#6E5F78", marginBottom: "6px" }}>
                  Platform
                </dt>
                <dd style={{ margin: "0", fontWeight: "600" }}>
                  Raspberry Pi 5 + ESP32
                </dd>
              </div>
            </dl>
          </section>
          <section aria-label="Challenge and solution" className="lt" style={{ padding: "48px 20px 96px", background: "#FBF6EF" }}>
            <div className="cs2" style={{ maxWidth: "1100px", margin: "0 auto" }}>
              <article className="rv" style={{ padding: "36px", borderRadius: "24px", background: "#1A0129", color: "#FBF6EF" }}>
                <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFC880" }}>
                  The challenge
                </p>
                <h3 style={{ margin: "0 0 16px", fontSize: "26px", lineHeight: "1.25" }}>
                  Outdoor paths are messy, and small hardware is slow.
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.75", color: "#CBC2D2" }}>
                  The robot had to recognize dozens of everyday obstacles, estimate how far away they were and react in real time on a Raspberry Pi. Worse, a frozen camera or a dropped serial message could leave it driving blind.
                </p>
              </article>
              <article className="rv" style={{ padding: "36px", borderRadius: "24px", background: "#5A189A", color: "#FBF6EF" }}>
                <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FBF6EF" }}>
                  The solution
                </p>
                <h3 style={{ margin: "0 0 16px", fontSize: "26px", lineHeight: "1.25" }}>
                  Open-vocabulary detection with a controller that assumes the worst.
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.75", color: "#FBF6EF" }}>
                  I adapted a pretrained YOLOE model to 48 outdoor categories, added tracking, monocular distance and time-to-collision. A 20 Hz stop or go controller fuses camera, three ultrasonic sensors and gyro heading, and a 300 ms watchdog brakes on stale input.
                </p>
              </article>
            </div>
          </section>
          <section aria-labelledby="tools-h" style={{ padding: "96px 20px", background: "#1A0129" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
              <h2 id="tools-h" className="rv" style={{ margin: "0 0 24px", fontSize: "22px" }}>
                Tools used
              </h2>
              <ul className="rv" style={{ listStyle: "none", padding: "0", margin: "0", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {(v.tools || []).map((t, $index) => (
                  <React.Fragment key={$index}>
                    <li style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 18px", borderRadius: "14px", border: "1px solid rgba(157,78,221,.25)", background: "rgba(251,246,239,.04)" }}>
                      <span aria-hidden="true" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#B38553", display: "flex", alignItems: "center", justifyContent: "center", font: "600 11px 'JetBrains Mono', monospace", color: "#FBF6EF" }}>
                        {t.ab}
                      </span>
                      <span style={{ fontSize: "15px", fontWeight: "500" }}>
                        {t.name}
                      </span>
                    </li>
                  </React.Fragment>
                ))}
              </ul>
            </div>
          </section>
          <section aria-labelledby="ba-h" style={{ padding: "96px 20px", background: "#FBF6EF", color: "#1A0129" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
              <p className="rv" style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#5A189A" }}>
                Before and after
              </p>
              <h2 id="ba-h" className="rv" style={{ margin: "0 0 32px", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}>
                From a raw frame to a decision
              </h2>
              <div className="rv" style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "22px", overflow: "hidden", background: "#FFFFFF", boxShadow: "0 24px 60px rgba(26,1,41,.18)" }}>
                <div className="gbg" style={{ position: "absolute", inset: "0", backgroundColor: "#5A189A", display: "flex", alignItems: "flex-end", padding: "20px" }}>
                  <span style={{ position: "absolute", left: "58%", top: "22%", width: "22%", height: "46%", border: "3px solid #FFC880", borderRadius: "6px" }}>
                    <span style={{ position: "absolute", top: "-28px", left: "-3px", padding: "3px 8px", background: "#FFC880", color: "#1A0129", font: "600 12px 'JetBrains Mono', monospace" }}>
                      person · 3.4 m · TTC 2.1 s
                    </span>
                  </span>
                  <span style={{ position: "absolute", left: "22%", top: "48%", width: "16%", height: "30%", border: "3px solid #FBF6EF", borderRadius: "6px" }}>
                    <span style={{ position: "absolute", top: "-28px", left: "-3px", padding: "3px 8px", background: "#FBF6EF", color: "#1A0129", font: "600 12px 'JetBrains Mono', monospace" }}>
                      bicycle · 6.0 m
                    </span>
                  </span>
                  <span style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", fontSize: "13px", fontWeight: "600" }}>
                    After · detection + distance
                  </span>
                </div>
                <div className="gbg" style={{ position: "absolute", inset: "0", backgroundColor: "#E0C3FC", clipPath: `inset(0 ${v.clipRight} 0 0)`, display: "flex", alignItems: "flex-end", padding: "20px" }}>
                  <span style={{ padding: "6px 12px", borderRadius: "999px", background: "#1A0129", color: "#FBF6EF", fontSize: "13px", fontWeight: "600" }}>
                    Before · raw camera frame
                  </span>
                </div>
                <div aria-hidden="true" style={{ position: "absolute", top: "0", bottom: "0", left: v.pos, width: "3px", marginLeft: "-1.5px", background: "#FFFFFF", pointerEvents: "none" }}>
                  <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "48px", height: "48px", borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 4px 16px rgba(0,0,0,.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A0129" strokeWidth="2">
                      <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
                <label htmlFor="ba-range" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Compare before and after
                </label>
                <input id="ba-range" className="ba" type="range" min="0" max="100" value={v.split} onInput={v.onSplit} onChange={v.onSplit} />
              </div>
              <p style={{ margin: "14px 0 0", fontSize: "12px", color: "#5B4863" }}>
                [Illustration, replace with a real camera frame and its annotated output]
              </p>
              <p className="rv" style={{ margin: "28px 0 0", maxWidth: "760px", fontSize: "17px", lineHeight: "1.7", color: "#3C096C" }}>
                Each frame is turned into tracked objects with a distance and a time-to-collision, so the controller reasons about how soon, not only what.{" "}
                <strong>
                  48 categories
                </strong>
                {" "}recognized with open-vocabulary prompts, no retraining from scratch.
              </p>
            </div>
          </section>
          <section aria-labelledby="dl-h" style={{ padding: "96px 20px", background: "#1A0129" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
              <h2 id="dl-h" className="rv" style={{ margin: "0 0 12px", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}>
                Deliverables
              </h2>
              <p className="rv" style={{ margin: "0 0 32px", color: "#CBC2D2", fontSize: "16px" }}>
                Select an image to enlarge it.
              </p>
              <div className="g3">
                {(v.shots || []).map((g, $index) => (
                  <React.Fragment key={$index}>
                    <figure className="rv" style={{ margin: "0" }}>
                      <button type="button" className="thumb gbg" onClick={g.open} aria-label={g.aria} style={{ width: "100%", aspectRatio: "4 / 3", border: "0", borderRadius: "18px", backgroundColor: g.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "#FBF6EF", font: "500 22px 'JetBrains Mono', monospace" }}>
                        {g.glyph}
                      </button>
                      <figcaption style={{ marginTop: "12px" }}>
                        <strong style={{ display: "block", fontSize: "16px" }}>
                          {g.title}
                        </strong>
                        <span style={{ fontSize: "14px", color: "#CBC2D2" }}>
                          {g.cap}
                        </span>
                      </figcaption>
                    </figure>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          <section id="results" aria-labelledby="res-h" className="gbg lt" style={{ padding: "96px 20px", backgroundColor: "#E6D7FA" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
              <h2 id="res-h" className="rv" style={{ margin: "0 0 40px", fontSize: "clamp(28px, 4vw, 40px)", letterSpacing: "-0.02em" }}>
                Results
              </h2>
              <div className="rs">
                {(v.stats || []).map((s, $index) => (
                  <React.Fragment key={$index}>
                    <div style={{ padding: "26px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid rgba(26,1,41,.1)" }}>
                      <p style={{ margin: "0", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(36px, 5vw, 54px)", fontWeight: "700", lineHeight: "1", color: "#5A189A" }}>
                        {s.val}
                        <span style={{ fontSize: ".5em", color: "#1A0129", marginLeft: "4px" }}>
                          {s.unit}
                        </span>
                      </p>
                      <p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#5B4863" }}>
                        {s.label}
                      </p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <p className="rv" style={{ margin: "36px 0 0", maxWidth: "760px", fontSize: "17px", lineHeight: "1.7", color: "#5B4863" }}>
                Validated in Webots under sensor delay and dropout stress. The robot passed every safety check with zero collisions.
              </p>
            </div>
          </section>
          <section aria-label="Next project" style={{ padding: "0 20px" }}>
            <a href="/projects" className="btn" style={{ display: "block", maxWidth: "1100px", margin: "96px auto", padding: "48px 36px", borderRadius: "28px", background: "#FFC880", color: "#1A0129", textDecoration: "none" }}>
              <span style={{ display: "block", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase" }}>
                Next project
              </span>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", marginTop: "12px", fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(30px, 5vw, 52px)", fontWeight: "700", letterSpacing: "-0.02em" }}>
                RealGarden
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </section>
        </main>
        <footer style={{ borderTop: "1px solid rgba(157,78,221,.15)", padding: "28px 20px" }}>
          <p style={{ maxWidth: "1100px", margin: "0 auto", fontSize: "13px", color: "#A8A2AB" }}>
            © 2026 Minh Hoa Vu
          </p>
        </footer>
        {v.lbOpen && (<>
          <div role="dialog" aria-modal="true" aria-label={v.lb.title} tabIndex="-1" onKeyDown={v.onLbKey} style={{ position: "fixed", inset: "0", zIndex: "100", background: "rgba(20,10,24,.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: "72px 16px", animation: "fade .25s ease both" }}>
            <button type="button" onClick={v.closeLb} aria-label="Close" style={{ position: "absolute", top: "16px", right: "16px", width: "48px", height: "48px", borderRadius: "50%", border: "1px solid rgba(251,246,239,.3)", background: "transparent", color: "#FBF6EF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <button type="button" onClick={v.prevLb} aria-label="Previous image" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "48px", height: "48px", borderRadius: "50%", border: "1px solid rgba(251,246,239,.3)", background: "transparent", color: "#FBF6EF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <figure style={{ margin: "0", width: "100%", maxWidth: "960px" }}>
              <div className="gbg" style={{ aspectRatio: "16 / 10", borderRadius: "16px", backgroundColor: v.lb.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "#FBF6EF", font: "500 40px 'JetBrains Mono', monospace" }}>
                {v.lb.glyph}
              </div>
              <figcaption style={{ marginTop: "16px", textAlign: "center", color: "#FBF6EF" }}>
                <strong>
                  {v.lb.title}
                </strong>
                <span style={{ color: "#CBC2D2" }}>
                  {" "}· {v.lb.cap} · {v.lb.count}
                </span>
              </figcaption>
            </figure>
            <button type="button" onClick={v.nextLb} aria-label="Next image" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", width: "48px", height: "48px", borderRadius: "50%", border: "1px solid rgba(251,246,239,.3)", background: "transparent", color: "#FBF6EF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </>)}
      </div>
      </>
    );
  }
}
