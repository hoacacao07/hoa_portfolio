// Shared styles appended to every page's CSS string.

// Type: Merriweather for headings, Poppins for everything else.
const TYPE_CSS =
  ":root{--font-heading:'Merriweather',Georgia,'Times New Roman',serif;--font-body:'Poppins',system-ui,-apple-system,'Segoe UI',sans-serif}" +
  "body{font-family:var(--font-body)}button,input,select,textarea{font-family:inherit}" +
  ".font-heading{font-family:var(--font-heading)!important}.font-body{font-family:var(--font-body)!important}" +
  "h1,h2,h3{font-family:var(--font-heading)!important;text-transform:none;text-wrap:balance}h1{font-weight:900}" +
  ".hero-h{font-size:30px;line-height:1.1;letter-spacing:-0.025em;font-weight:900}.hero-typed{white-space:nowrap;font-size:.85em!important}@media(min-width:768px){.hero-h{font-size:48px}.hero-typed{font-size:1em!important}}";

// Light sections: warm paper background, ink text, white glass cards, faint violet grid.
const LIGHT_CSS =
  ".lt{background-color:#FBF6EF;color:#1A0129}" +
  ".lt .glass{background:rgba(255,255,255,.72);border-color:rgba(26,1,41,.1)}" +
  ".lt.gbg,.lt .gbg-l{background-image:linear-gradient(rgba(90,24,154,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(90,24,154,.07) 1px,transparent 1px)}" +
  ".lt a:hover{color:#5A189A}" +
  ".lt .tab:hover{color:#1A0129}.lt .tab.on{background:#1A0129;color:#FBF6EF;border-color:#1A0129}" +
  ".lt .node:hover,.lt .node.on{box-shadow:0 0 0 6px rgba(90,24,154,.18)}";

export const THEME_CSS = '\n' + TYPE_CSS + '\n' + LIGHT_CSS;
