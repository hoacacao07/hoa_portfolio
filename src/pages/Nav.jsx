import React from 'react';

const CSS = "body{margin:0}.navl::-webkit-scrollbar{display:none}.navl a{transition:background-color .2s,color .2s}.navl a:not([aria-current]):hover{background:#FFFFFF!important;color:#1A0129!important}";

export default class Nav extends React.Component {
  renderVals() {
    const active = this.props.active ?? 'home';
    const L = [['home', 'Home', '/'], ['projects', 'Projects', '/projects'], ['experience', 'Experience', '/experience'], ['contact', 'Contact', '/contact']];
    return {
      links: L.map((l) => ({
        label: l[1], href: l[2],
        cur: l[0] === active ? 'page' : undefined,
        color: l[0] === active ? '#FBF6EF' : '#5B4863',
        bg: l[0] === active ? '#1A0129' : 'rgba(255,255,255,.6)',
        border: l[0] === active ? '#1A0129' : 'rgba(26,1,41,.12)'
      }))
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <>
        <style>{CSS}</style>
      <div style={{ height: "72px", fontFamily: "Inter, system-ui, sans-serif", color: "#1A0129" }}>
        <header style={{ position: "fixed", top: "0", left: "0", right: "0", zIndex: "60", background: "rgba(251,246,239,.86)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(26,1,41,.1)" }}>
          <nav aria-label="Primary" style={{ maxWidth: "1200px", height: "72px", margin: "0 auto", padding: "0 16px 0 20px", display: "flex", alignItems: "center", gap: "16px" }}>
            <a href="/" aria-label="Hoa, home" style={{ flexShrink: "0", fontFamily: "'Space Grotesk', sans-serif", fontWeight: "700", fontSize: "22px", color: "#1A0129", textDecoration: "none" }}>
              Hoa
              <span style={{ color: "#5A189A" }}>
                .
              </span>
            </a>
            <ul className="navl" style={{ flex: "0 1 auto", minWidth: "0", margin: "0 0 0 auto", display: "flex", gap: "6px", listStyle: "none", padding: "4px 0", overflowX: "auto", scrollbarWidth: "none" }}>
              {(v.links || []).map((l, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ flexShrink: "0" }}>
                    <a href={l.href} aria-current={l.cur} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px", borderRadius: "999px", fontSize: "15px", fontWeight: "500", textDecoration: "none", whiteSpace: "nowrap", color: l.color, background: l.bg, border: `1px solid ${l.border}` }}>
                      {l.label}
                    </a>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </nav>
        </header>
      </div>
      </>
    );
  }
}
