var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// plant-pages.mjs
import product0 from "./c62ed358cbd88b9b00455dadf3bca8b5256801ee-canopy-spectrum-product.html";
import study0 from "./54fcf66e39e0bff02ce8eca29fa67636dea1f6c1-canopy-spectrum-study.html";
import zip0 from "./df0b8d83c53c252f669042b5d05194ef30775947-canopy-spectrum.zip";
import product1 from "./3a9280976556a09006f9a47228da1792682c918c-leaf-headspace-product.html";
import study1 from "./ffa7a0954193adc87993a4cdd17d4ea1742ae842-leaf-headspace-study.html";
import zip1 from "./69f5a1dd53b0638810cf158bfcd0721e7e32dadb-leaf-headspace.zip";
import product2 from "./80815ae5ddad2cde7dd92b7c7916869fd946707e-tray-brush-product.html";
import study2 from "./2dababca845908c8f21f7ff208f3dff9b083712c-tray-brush-study.html";
import zip2 from "./a83c12f1b084ef45685b2800b595101054f65bb6-tray-brush.zip";
import product3 from "./54ee82ca96f02ee84fb9046827131f05c673f9f5-leaf-vibration-product.html";
import study3 from "./652e368d6af7f02a2b59d7d44a7d69c5cf8e3e47-leaf-vibration-study.html";
import zip3 from "./8e46d2f52f0fe6f66fa03635012c687e0b8af33b-leaf-vibration.zip";
import product4 from "./38e2df851fb154a1e9f623b2638065f5698237f8-shoot-angle-product.html";
import study4 from "./05783dd4aa6781a605abeae2e29ea0089adf5e87-shoot-angle-study.html";
import zip4 from "./655e4d324d886f764bd534e4c77a813ad6a17948-shoot-angle.zip";
import product5 from "./eaa12f6e861bf38672051cfdda4b34189ef5e99e-drought-history-product.html";
import study5 from "./b24091bc0fa1f052af6d0b6a898248a7846d8bae-drought-history-study.html";
import zip5 from "./68779b704347f8cf9d7d4577212d560801f9ad4c-drought-history.zip";
import hub from "./a630fc34bb5c1d7a9939a3054c9536a2660d20a7-index.html";
var plantPages = /* @__PURE__ */ new Map([
  ["/products/canopy-spectrum/", [product0, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/canopy-spectrum/", [study0, "text/html; charset=utf-8"]],
  ["/products/canopy-spectrum/kit.zip", [zip0, "application/zip"]],
  ["/products/leaf-headspace/", [product1, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/leaf-headspace/", [study1, "text/html; charset=utf-8"]],
  ["/products/leaf-headspace/kit.zip", [zip1, "application/zip"]],
  ["/products/tray-brush/", [product2, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/tray-brush/", [study2, "text/html; charset=utf-8"]],
  ["/products/tray-brush/kit.zip", [zip2, "application/zip"]],
  ["/products/leaf-vibration/", [product3, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/leaf-vibration/", [study3, "text/html; charset=utf-8"]],
  ["/products/leaf-vibration/kit.zip", [zip3, "application/zip"]],
  ["/products/shoot-angle/", [product4, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/shoot-angle/", [study4, "text/html; charset=utf-8"]],
  ["/products/shoot-angle/kit.zip", [zip4, "application/zip"]],
  ["/products/drought-history/", [product5, "text/html; charset=utf-8"]],
  ["/studies/plant-senses/drought-history/", [study5, "text/html; charset=utf-8"]],
  ["/products/drought-history/kit.zip", [zip5, "application/zip"]],
  ["/studies/plant-senses/", [hub, "text/html; charset=utf-8"]]
]);

// index.mjs
import chrome from "./ecc40d45d4a60f04a8947f095f0581aa3249641c-chrome.css";
import library from "./241cfdd1cd1d5f02b535b0dd8906348dc48dc1e2-library.css";
import drum from "./c91c3dc59de1fc98425f46928fab124e42963423-drum.css";
import viewer from "./f674ef8dd8843d2a8ee6693f5435ac74e84cc6de-viewer.css";
import validation from "./59bca2c9bd56493f640fcb3361438b4212b79e9f-validation.html";
import concepts from "./964f73722832b2dd302e265032945ee70d96fc8d-concepts.html";
var styles = {
  "/assets/css/chrome.css": ["CATALOG", chrome],
  "/studies/library.css": ["STUDIES", library],
  "/products/drumline/lab/css/style.css": ["DRUMLINE", drum]
};
function updatedHeaders(response) {
  const h = new Headers(response.headers);
  for (const key of ["etag", "content-length", "content-encoding", "last-modified", "content-range"]) h.delete(key);
  h.set("cache-control", "public, max-age=120");
  h.set("x-oasis-design", "field-1");
  return h;
}
__name(updatedHeaders, "updatedHeaders");
var index_default = {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
    const plantPage = plantPages.get(path);
    if (plantPage) {
      const [body, contentType] = plantPage;
      return new Response(request.method === "HEAD" ? null : body, {
        headers: { "content-type": contentType, "cache-control": "public, max-age=120" }
      });
    }
    if (!path.endsWith("/") && plantPages.has(path + "/")) {
      const destination = new URL(request.url);
      destination.pathname += "/";
      return Response.redirect(destination.toString(), 308);
    }
    if (path === "/studies/validation/") return new Response(request.method === "HEAD" ? null : validation, { headers: { "content-type": "text/html; charset=utf-8", "x-oasis-design": "field-1" } });
    const style = styles[path];
    const service = style?.[0] ?? (path === "/studies/" ? "STUDIES" : "CATALOG");
    const forwarded = new Request(request.url, { headers: request.headers });
    for (const key of ["if-none-match", "if-modified-since", "range", "if-range"]) forwarded.headers.delete(key);
    const res = await env[service].fetch(forwarded);
    if (!res.ok) return res;
    const headers = updatedHeaders(res);
    if (request.method === "HEAD") return new Response(null, { headers, status: res.status });
    if (style) return new Response(await res.text() + "\n" + style[1], { headers });
    const html = new Response(res.body, { headers, status: res.status });
    if (path === "/studies/") {
      return new HTMLRewriter().on("main nav", {
        element(nav) {
          nav.prepend('<a href="/studies/plant-senses/">What plants know</a><a href="#product-concepts">New product concepts</a><a href="/studies/validation/">Field validation protocols</a>', { html: true });
          nav.after(concepts, { html: true });
        }
      }).transform(html);
    }
    return new HTMLRewriter().on("style", { element(e) {
      e.append(viewer, { html: true });
    } }).on("main small", { element(e) {
      e.setInnerContent('<a href="/products/spectrafeed/">SpectraFeed</a> / Spectrum viewer', { html: true });
    } }).transform(html);
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
