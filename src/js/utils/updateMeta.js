const SITE_URL = "https://friends-tv-series-alamin.netlify.app";

function ensureMeta(nameOrProp, attrValue, isProperty = false) {
  const selector = isProperty
    ? `meta[property="${nameOrProp}"]`
    : `meta[name="${nameOrProp}"]`;

  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    if (isProperty) el.setAttribute("property", nameOrProp);
    else el.setAttribute("name", nameOrProp);
    document.head.appendChild(el);
  }
  el.setAttribute("content", attrValue);
}

function ensureLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function ensureOG(prop, value) {
  ensureMeta(prop, value, true);
}

function setJSONLD(obj) {
  let script = document.head.querySelector("script#ld-webpage");
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.id = "ld-webpage";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(obj);
}

export default function updateMeta({ title, description, image, url } = {}) {
  if (title) document.title = title;
  if (description) ensureMeta("description", description);
  ensureMeta("robots", "index,follow");

  const pageUrl = url ? url : SITE_URL + (location.hash ? location.hash : "/");
  ensureLink("canonical", pageUrl);

  ensureOG("og:title", title || document.title);
  ensureOG(
    "og:description",
    description || "Watch Friends episodes in a clean, ad-free interface.",
  );
  ensureOG("og:url", pageUrl);
  if (image) ensureOG("og:image", image);

  ensureMeta("twitter:card", "summary_large_image");
  ensureMeta("twitter:title", title || document.title);
  ensureMeta(
    "twitter:description",
    description || "Watch Friends episodes in a clean, ad-free interface.",
  );
  if (image) ensureMeta("twitter:image", image);

  // JSON-LD WebPage schema
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl + "#webpage",
    url: pageUrl,
    name: title || document.title,
    description:
      description || "Watch Friends episodes in a clean, ad-free interface.",
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Alamin",
      url: "https://github.com/CodeWithAlamin",
    },
  };

  setJSONLD(ld);
}

export { SITE_URL };

