(() => {
  "use strict";
  const S = window.SITE, IMG = "assets/img/";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* Builds elements with textContent only, so typed or edited text can never run as code. */
  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v;
      else if (k === "on") Object.entries(v).forEach(([n, f]) => e.addEventListener(n, f));
      else e.setAttribute(k, v);
    }
    e.append(...kids); return e;
  };
  const icon = (n) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), u = document.createElementNS("http://www.w3.org/2000/svg", "use"); s.setAttribute("class", "i"); s.setAttribute("aria-hidden", "true"); u.setAttribute("href", "#i-" + n); s.append(u); return s; };
  const photo = (n, alt, sizes, w) => el("img", { src: IMG + n + "-s.webp", srcset: `${IMG + n}-s.webp 480w, ${IMG + n}.webp ${w}w`, sizes, alt, loading: "lazy", decoding: "async" });
  const intl = (n) => n.replace(/\D/g, "").replace(/^0/, "233");
  const wa = (t) => `https://wa.me/${intl(S.whatsapp)}?text=${encodeURIComponent(t)}`;
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  const work = (n) => S.works.find((x) => x.photo === n) || { w: 800, text: "" };

  /* Contact details */
  const hello = `Hello ${S.name}, I visited your website and I am interested in renting pillar moulds. Please provide information about available sizes, rental prices, and availability.`;
  $$("[data-wa]").forEach((a) => { a.href = wa(hello); a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-tel]").forEach((a) => { a.href = "tel:+" + intl(S.phone); });
  $$("[data-map]").forEach((a) => { a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.location); a.target = "_blank"; a.rel = "noopener noreferrer"; });
  $$("[data-t]").forEach((e) => { e.textContent = S[e.dataset.t]; });
  $("#hours").textContent = S.hours || "Call or WhatsApp to arrange a visit";
  S.social.forEach((x) => $("#social").append(el("a", { href: x.url, text: x.name, ...ext })));
  $("#year").textContent = new Date().getFullYear();

  /* Menu */
  const nav = $("#nav"), burger = $("#burger");
  const menu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && menu(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); } });
  const spy = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && $$("a", nav).forEach((a) => a.getAttribute("href") === "#" + x.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))), { rootMargin: "-35% 0px -60%" });
  $$("main section[id]").forEach((s) => spy.observe(s));
  const top = $("#top-btn");
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 900), { passive: true });

  /* Services */
  S.services.filter((x) => x.confirmed).forEach((x) => $("#service-list").append(el("li", {}, icon(x.icon), el("h3", { text: x.name }), el("p", { text: x.text }))));

  /* Catalogue */
  const chips = (box, names, pick) => names.forEach((n, i) => box.append(el("button", { type: "button", text: n, "aria-pressed": i === 0, on: { click: (e) => { $$("button", box).forEach((b) => b.setAttribute("aria-pressed", b === e.currentTarget)); pick(n); } } })));
  let cat = "All";
  const ask = (m) => { $("#mould").value = m.name; $("#contact").scrollIntoView(); $("#size").focus({ preventScroll: true }); save(); };
  const spec = (k, v, d) => el("div", {}, el("dt", { text: k }), el("dd", { text: v || d }));
  const drawMoulds = () => {
    const q = $("#find").value.trim().toLowerCase(), list = $("#mould-list");
    const hit = S.moulds.filter((m) => (cat === "All" || m.category === cat) && Object.values(m).join(" ").toLowerCase().includes(q));
    list.replaceChildren(...hit.map((m) => el("article", { class: "card" },
      photo(m.photo, work(m.photo).text, "(max-width:640px) 92vw, (max-width:1000px) 45vw, 380px", work(m.photo).w),
      el("div", { class: "body" }, el("h3", { text: m.name }), el("p", { text: m.about }),
        el("dl", {}, spec("Sizes", m.sizes, "Contact us"), spec("Available", m.quantity, "Contact us"), spec("Rental price", m.price, "Contact us"), spec("Rental period", m.duration, "Agreed with you")),
        el("div", { class: "two" },
          el("button", { type: "button", class: "btn line", text: "Request availability", on: { click: () => ask(m) } }),
          el("a", { class: "btn green", href: wa(`Hello ${S.name}, I would like to rent this mould.\n\nMould type: ${m.name}\nSize needed: \nQuantity: \nRental duration: \nMy location: \n\nPlease tell me the price and if it is available.`), ...ext, "aria-label": `Ask about ${m.name} on WhatsApp` }, icon("wa"), "WhatsApp"))))));
    if (cat === "All" && !q) list.append(el("div", { class: "help" }, el("h3", { text: "Not sure which one you need?" }), el("p", { text: "Send us a photo of your drawing on WhatsApp. We will help you pick the right mould and size." }), el("a", { class: "btn green", href: wa(`Hello ${S.name}, please help me choose the right pillar moulds. I will send my drawing.`), ...ext }, icon("wa"), "Send my drawing")));
    $("#none").hidden = hit.length > 0;
    $("#count").textContent = hit.length === 1 ? "1 mould type" : hit.length + " mould types";
  };
  chips($("#mould-chips"), ["All", ...new Set(S.moulds.map((m) => m.category))], (n) => { cat = n; drawMoulds(); });
  $("#find").addEventListener("input", drawMoulds);
  $("#clear").addEventListener("click", () => { $("#find").value = ""; $("#mould-chips button").click(); });
  drawMoulds();

  /* Our works and photo viewer */
  let shown = [], at = 0;
  const box = $("#viewer");
  const view = (i) => { at = (i + shown.length) % shown.length; const x = shown[at]; $("#v-img").src = IMG + x.photo + ".webp"; $("#v-img").alt = x.text; $("#v-text").textContent = `${x.text} (${at + 1} of ${shown.length})`; };
  const drawWorks = (g) => {
    shown = S.works.filter((x) => g === "All" || x.group === g);
    $("#works").replaceChildren(...shown.map((x, i) => {
      const im = photo(x.photo, "", "(max-width:640px) 46vw, (max-width:1000px) 31vw, 290px", x.w); im.width = x.w; im.height = x.h;
      return el("button", { type: "button", "aria-label": "Open photo: " + x.text, on: { click: () => { view(i); box.showModal(); } } }, im, el("span", { text: x.text }));
    }));
  };
  chips($("#work-chips"), ["All", ...new Set(S.works.map((x) => x.group))], drawWorks);
  drawWorks("All");
  $("#v-prev").addEventListener("click", () => view(at - 1));
  $("#v-next").addEventListener("click", () => view(at + 1));
  $("#v-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => e.target === box && box.close());
  box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") view(at - 1); if (e.key === "ArrowRight") view(at + 1); });

  /* Prices */
  $("#price-note").hidden = S.prices.every((p) => p.price);
  S.prices.forEach((p) => $("#price-list").append(el("li", {}, el("div", {}, el("h3", { text: p.name }), el("p", { text: p.note })), el("strong", { text: p.price || "Contact us" }),
    el("a", { class: "btn orange", href: "#contact", text: "Request a quote", "aria-label": "Request a quote: " + p.name, on: { click: () => { const n = $("#notes"); if (!n.value.trim()) n.value = "Please quote me for: " + p.name; save(); } } }))));

  /* Reviews: only real ones, only when added */
  if (S.reviews.length) { $("#reviews").hidden = false; S.reviews.forEach((r) => $("#review-list").append(el("li", {}, el("blockquote", { text: r.quote }), el("p", {}, el("strong", { text: r.name }), " " + (r.project || ""))))); }

  /* Enquiry form */
  const form = $("#enquiry"), KEY = "pin-odois-enquiry";
  S.moulds.forEach((m) => $("#mould").append(new Option(m.name, m.name)));
  $("#mould").append(new Option("Not sure, please help me", "Not sure, please help me"));
  const now = new Date(), pad = (n) => String(n).padStart(2, "0"), today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  $("#start").min = today;
  const fields = $$("input,select,textarea", form);
  /* Keeps a half-filled form if the page reloads. Cleared when the tab closes. */
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(fields.map((f) => f.value))); } catch {} }
  try { const d = JSON.parse(sessionStorage.getItem(KEY)); if (Array.isArray(d) && d.length === fields.length) fields.forEach((f, i) => { const o = f.value; f.value = d[i]; if (f.tagName === "SELECT" && f.selectedIndex < 0) f.value = o; }); } catch {}
  const phoneOk = (v) => { const d = v.replace(/[\s()-]/g, ""); return /^0\d{9}$/.test(d) || /^\+?233\d{9}$/.test(d) || /^\+\d{8,15}$/.test(d); };
  const problem = (f) => {
    const v = f.value.trim();
    if (f.required && !v) return f.tagName === "SELECT" ? "Please choose one." : "Please fill this in.";
    if (!v) return "";
    if (f.type === "tel" && !phoneOk(v)) return "Check the number. It should look like 024 000 0000.";
    if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) return "Check the email address.";
    if (f.type === "number" && !(Number.isInteger(+v) && +v >= 1)) return "Enter a whole number, 1 or more.";
    if (f.id === "start" && v < today) return "Choose today or a later date.";
    return "";
  };
  const check = (f) => {
    const m = problem(f), id = f.id + "-err"; let e = document.getElementById(id);
    if (!e) { e = el("small", { class: "err", id }); f.closest("label").append(e); f.setAttribute("aria-describedby", id); }
    e.textContent = m; f.setAttribute("aria-invalid", !!m); return !m;
  };
  form.addEventListener("input", (e) => { save(); if (e.target.getAttribute("aria-invalid") === "true") check(e.target); $("#ready").hidden = true; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { $("#ready").hidden = true; $("#form-err").textContent = bad.length === 1 ? "One answer needs your attention." : bad.length + " answers need your attention."; bad[0].focus(); return; }
    $("#form-err").textContent = "";
    const v = (i) => $("#" + i).value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").trim(), [y, m, d] = v("start").split("-");
    const n = +v("time"), unit = v("unit").replace(/s$/, "") + (n === 1 ? "" : "s");
    const text = [`Hello ${S.name}, I would like to rent pillar moulds.`, "",
      ["Name", v("name")], ["Phone", v("tel")], ["WhatsApp", v("wapp")], ["Email", v("email")], ["Project location", v("site")],
      ["Mould type", v("mould")], ["Size needed", v("size")], ["Quantity", v("qty")], ["Rental duration", `${n} ${unit}`],
      ["Collection or delivery", v("move")], ["Start date", new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })], ["More information", v("notes")],
      "", "Please tell me the price and if they are available."].filter((x) => !Array.isArray(x) || x[1]).map((x) => Array.isArray(x) ? `${x[0]}: ${x[1]}` : x).join("\n");
    $("#preview").textContent = text; $("#send").href = wa(text);
    $("#ready").hidden = false; $("#ready").focus(); $("#ready").scrollIntoView({ block: "center" });
  });
  $("#copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText($("#preview").textContent); b.textContent = "Copied"; }
    catch { const r = document.createRange(); r.selectNodeContents($("#preview")); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = "Selected, now copy it"; }
    setTimeout(() => { b.textContent = "Copy message"; }, 2500);
  });
})();
