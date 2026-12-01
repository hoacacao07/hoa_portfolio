// Shared styles appended to every page's CSS string.

// Display type: Anton for h1 and section h2s. Small mono label h2s are left alone.
const TYPE_CSS =
  "h1,h2:not([style*=\"JetBrains\"]){font-family:Anton,'Space Grotesk',sans-serif!important;font-weight:400!important;text-transform:uppercase;letter-spacing:.005em!important}" +
  "h1{font-size:clamp(48px,9vw,112px)!important;line-height:.95!important}" +
  "h2:not([style*=\"JetBrains\"]){font-size:clamp(38px,5.6vw,68px)!important;line-height:.98!important}";

// Light sections: warm paper background, ink text, white glass cards, faint violet grid.
const LIGHT_CSS =
  ".lt{background-color:#FBF6EF;color:#1A0129}" +
  ".lt .glass{background:rgba(255,255,255,.72);border-color:rgba(26,1,41,.1)}" +
  ".lt.gbg,.lt .gbg-l{background-image:linear-gradient(rgba(90,24,154,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(90,24,154,.07) 1px,transparent 1px)}" +
  ".lt a:hover{color:#5A189A}" +
  ".lt .tab:hover{color:#1A0129}.lt .tab.on{background:#1A0129;color:#FBF6EF;border-color:#1A0129}" +
  ".lt .node:hover,.lt .node.on{box-shadow:0 0 0 6px rgba(90,24,154,.18)}";

export const THEME_CSS = '\n' + TYPE_CSS + '\n' + LIGHT_CSS;
