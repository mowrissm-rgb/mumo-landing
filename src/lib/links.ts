/**
 * Every destination the site links to, in one place.
 *
 * Rule for this file: nothing here is a placeholder. If a link has no real
 * destination yet, it does not belong in the UI — delete the element instead
 * of pointing it at "#".
 */

/* in-app routes (react-router) */
export const ROUTES = {
  home: "/",
  login: "/login",
} as const;

/* on-page section anchors — each must match a real id in the DOM */
export const SECTIONS = {
  top: "#top",
  stats: "#stats",
  pipeline: "#pipeline",
  capabilities: "#capabilities",
  faq: "#faq",
} as const;

/* individual capability cards, for deep links from the footer */
export const CAPABILITIES = {
  docking: "#cap-docking",
  admet: "#cap-admet",
  blast: "#cap-blast",
  interactions: "#cap-interactions",
  metabolism: "#cap-metabolism",
  uploads: "#cap-uploads",
} as const;

/* external */
export const GITHUB_REPO = "https://github.com/mowrissm-rgb/MUMO-v0.1";
export const GITHUB_ISSUES = `${GITHUB_REPO}/issues`;
export const HUGGINGFACE_SPACE = "https://huggingface.co/spaces/Mowriss/mumo";

/** True for anything that should open in a new tab. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/** True for an in-app route that react-router should handle. */
export function isInternalRoute(href: string) {
  return href.startsWith("/");
}
