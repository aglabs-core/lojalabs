(() => {
  const config = document.currentScript?.dataset;
  if (!config) return;

  const meta = /^\d{5,24}$/.test(config.meta) ? config.meta : "";
  const google = /^G-[A-Z0-9]{4,20}$/.test(config.ga4) ? config.ga4 : "";
  const clarity = /^[a-z0-9]{4,32}$/.test(config.clarity) ? config.clarity : "";
  if (!meta && !google && !clarity) return;

  const storageKey = "ag-cookies-v1:" + [meta, google, clarity].join(":");
  const utmKeys = ["utm_id", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  const checkoutHosts = new Set(["members.ia.br", "pay.cakto.com.br"]);
  const internalCampaignHosts = new Set(["fornecedores.lojalabs.com.br", "pack.lojalabs.com.br"]);
  const originalHrefs = new Map();
  const loaded = { analytics: false, marketing: false };
  let choice = readChoice();

  function readChoice() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey));
      if (typeof value?.analytics === "boolean" && typeof value?.marketing === "boolean") return value;
    } catch {
      // A página e os links continuam disponíveis sem armazenamento.
    }
    return null;
  }

  function script(src) {
    const tag = document.createElement("script");
    tag.src = src;
    tag.async = true;
    document.head.append(tag);
  }

  function decorateLinks() {
    if (!choice?.analytics && !choice?.marketing) return;
    const campaign = new URL(location.href).searchParams;
    for (const link of document.querySelectorAll("a[data-checkout-item], a[data-campaign-link]")) {
      const destination = new URL(link.href);
      const hosts = link.hasAttribute("data-checkout-item") ? checkoutHosts : internalCampaignHosts;
      if (destination.protocol !== "https:" || !hosts.has(destination.hostname)) continue;
      let changed = false;
      for (const key of utmKeys) {
        const value = campaign.get(key);
        if (value && value.length <= 200 && !destination.searchParams.has(key)) {
          destination.searchParams.set(key, value);
          changed = true;
        }
      }
      if (changed) {
        originalHrefs.set(link, link.getAttribute("href"));
        link.href = destination.href;
      }
    }
  }

  function itemFrom(itemId, itemName, rawValue) {
    const item = { item_id: itemId, item_name: itemName, quantity: 1 };
    const value = rawValue === undefined || rawValue === "" ? NaN : Number(rawValue);
    return Number.isFinite(value) && value >= 0
      ? { currency: "BRL", value, items: [{ ...item, price: value }] }
      : { items: [item] };
  }

  function viewOrCheckout(kind, itemId, itemName, rawValue, rawTotal = rawValue, permissions = choice) {
    const product = itemFrom(itemId, itemName, rawValue);
    const total = itemFrom(itemId, itemName, rawTotal);
    if (permissions?.analytics && google) {
      window.gtag("event", kind === "ViewContent" ? "view_item" : "begin_checkout", product);
    }
    if (permissions?.marketing && meta) {
      window.fbq("track", kind, {
        content_ids: [itemId], content_name: itemName, content_type: "product",
        ...(total.value === undefined ? {} : { value: total.value, currency: "BRL" }),
      });
    }
    if (permissions?.analytics && clarity) window.clarity("event", kind);
  }

  function startTracking() {
    const measurement = choice?.analytics && !loaded.analytics && (google || clarity);
    const advertising = choice?.marketing && !loaded.marketing && meta;
    if (measurement) {
      loaded.analytics = true;
      if (google) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", google, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
        window.gtag("event", "page_view");
        script("https://www.googletagmanager.com/gtag/js?id=" + google);
      }
      if (clarity) {
        window.clarity = window.clarity || function () { (window.clarity.q ||= []).push(arguments); };
        window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
        script("https://www.clarity.ms/tag/" + clarity);
      }
    }
    if (advertising) {
      loaded.marketing = true;
      if (!window.fbq) {
        const queue = function () {
          if (queue.callMethod) queue.callMethod.apply(queue, arguments);
          else queue.queue.push(arguments);
        };
        queue.push = queue;
        queue.loaded = true;
        queue.version = "2.0";
        queue.queue = [];
        window.fbq = queue;
        window._fbq ||= queue;
        script("https://connect.facebook.net/en_US/fbevents.js");
      }
      window.fbq("init", meta);
      window.fbq("track", "PageView");
    }

    if (config.product && (measurement || advertising)) {
      // Uma visualização por fornecedor, mesmo quando o visitante aceita em etapas.
      viewOrCheckout("ViewContent", config.product, config.productName, config.value, config.total,
        { analytics: Boolean(measurement), marketing: Boolean(advertising) });
    }
    decorateLinks();
  }

  const panel = document.createElement("section");
  panel.className = "ag-cookies";
  panel.hidden = true;
  panel.setAttribute("aria-labelledby", "ag-cookie-title");
  panel.innerHTML = `
    <h2 id="ag-cookie-title" tabindex="-1">Preferências de cookies</h2>
    <p>Você escolhe se podemos medir visitas e cliques ou avaliar nossos anúncios.</p>
    <div class="ag-cookie-actions">
      <button type="button" data-choice="reject">Recusar opcionais</button>
      <button type="button" data-choice="accept">Aceitar opcionais</button>
      <button type="button" data-choice="customize" aria-expanded="false" aria-controls="ag-cookie-options">Escolher por tipo</button>
    </div>
    <fieldset id="ag-cookie-options" hidden>
      <legend>Cookies opcionais</legend>
      <label data-cookie-type="analytics"><input type="checkbox" name="analytics"> Medição de visitas e cliques</label>
      <label data-cookie-type="marketing"><input type="checkbox" name="marketing"> Medição de anúncios</label>
      <button type="button" data-choice="save">Salvar preferências</button>
    </fieldset>`;
  const controls = document.createElement("button");
  controls.type = "button";
  controls.className = "ag-cookie-settings";
  controls.textContent = "Preferências de cookies";
  panel.id = "ag-cookie-panel";
  controls.setAttribute("aria-controls", panel.id);
  document.body.append(panel, controls);

  const analytics = panel.querySelector("[name=analytics]");
  const marketing = panel.querySelector("[name=marketing]");
  const options = panel.querySelector("fieldset");
  const customize = panel.querySelector("[data-choice=customize]");
  analytics.parentElement.hidden = !google && !clarity;
  marketing.parentElement.hidden = !meta;
  panel.querySelector("p").textContent = meta && (google || clarity)
    ? "Você escolhe se podemos medir visitas e cliques ou avaliar nossos anúncios."
    : meta ? "Com sua autorização, medimos o resultado dos anúncios."
      : "Com sua autorização, medimos visitas e cliques no site.";

  function toggle(open, moveFocus) {
    panel.hidden = !open;
    controls.setAttribute("aria-expanded", String(open));
    if (!moveFocus) return;
    (open ? panel.querySelector("h2") : controls).focus();
  }

  function applyChoice(next, persist) {
    const revoked = (loaded.analytics && !next?.analytics) || (loaded.marketing && !next?.marketing);
    choice = next;
    if (persist) {
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Preferência desta visita. */ }
    }
    if (revoked) {
      if (!next?.marketing && loaded.marketing) window.fbq?.("consent", "revoke");
      if (!next?.analytics && loaded.analytics) {
        if (google) window["ga-disable-" + google] = true;
        if (clarity) window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      }
      for (const [link, href] of originalHrefs) link.setAttribute("href", href);
      location.reload();
      return;
    }
    startTracking();
  }

  controls.addEventListener("click", () => {
    analytics.checked = Boolean(choice?.analytics);
    marketing.checked = Boolean(choice?.marketing);
    toggle(panel.hidden, true);
  });
  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-choice]")?.dataset.choice;
    if (action === "customize") {
      options.hidden = !options.hidden;
      customize.setAttribute("aria-expanded", String(!options.hidden));
    }
    if (action === "accept" || action === "reject" || action === "save") {
      const next = {
        analytics: Boolean((google || clarity) && (action === "accept" || (action === "save" && analytics.checked))),
        marketing: Boolean(meta && (action === "accept" || (action === "save" && marketing.checked))),
      };
      applyChoice(next, true);
      toggle(false, true);
    }
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggle(false, true);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) {
      applyChoice(readChoice(), false);
      toggle(!choice, false);
    }
  });

  function trackLink(event) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = event.target.closest("a[data-checkout-item], a[data-affiliate-product]");
    if (!link) return;
    if (link.dataset.affiliateProduct && choice?.analytics) {
      const id = link.dataset.affiliateProduct;
      if (google) window.gtag("event", "affiliate_click", { item_id: id, retailer: "amazon" });
      if (clarity) {
        window.clarity("set", "affiliate_product", id);
        window.clarity("event", "affiliate_click");
      }
    } else if (link.dataset.checkoutItem && (choice?.analytics || choice?.marketing)) {
      const destination = new URL(link.href);
      if (checkoutHosts.has(destination.hostname) && destination.protocol === "https:") {
        viewOrCheckout("InitiateCheckout", link.dataset.checkoutItem, link.dataset.checkoutName,
          link.dataset.checkoutValue, link.dataset.checkoutTotal);
      }
    }
  }
  document.addEventListener("click", trackLink);
  document.addEventListener("auxclick", trackLink);

  toggle(!choice, false);
  startTracking();
})();
