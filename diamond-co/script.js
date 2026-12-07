/* Diamond Co. demo site: shared data, header, footer and page behavior. No build step. */

const EVENT = {
  label: "The Holiday Edit",
  dates: "December 1 – 24, 2026",
  endsAt: new Date("2026-12-25T06:59:00Z"), // Dec 24, 11:59 pm Mountain
};

const img = (name) => `images/${name}.jpg`;

const CUTS = ["Oval", "Emerald", "Pear", "Marquise", "Round", "Cushion", "Radiant", "Princess"];

const RINGS = [
  { name: "Oval Prong-Set Ring", cut: "Oval", metal: "18K Yellow Gold", carat: "3.02", was: 3700, price: 2960, image: "oval", note: "An elongated stone on a slender band. The quiet classic." },
  { name: "Oval Solitaire", cut: "Oval", metal: "14K White Gold", carat: "2.49", was: 4100, price: 3075, image: "oval", note: "Cool white metal, four prongs, nothing else competing." },
  { name: "Hidden Halo Ring", cut: "Round", metal: "18K Yellow Gold", carat: "3.10", was: 3800, price: 3040, image: "round", note: "A halo tucked beneath the stone, catching light from the side." },
  { name: "Rectangular Solitaire", cut: "Emerald", metal: "14K Yellow Gold", carat: "3.65", was: 4800, price: 3840, image: "emerald", note: "Clean architectural lines in warm gold." },
  { name: "Pear Solitaire", cut: "Pear", metal: "14K Yellow Gold", carat: "2.20", was: 3500, price: 2800, image: "pear", note: "A soft teardrop on a knife-edge band." },
  { name: "Marquise East-West", cut: "Marquise", metal: "Platinum", carat: "2.05", was: 3600, price: 2880, image: "marquise", note: "Set sideways for a modern, low profile." },
  { name: "Cushion Halo Ring", cut: "Cushion", metal: "14K White Gold", carat: "2.75", was: 4200, price: 3360, image: "cushion", note: "Rounded corners and a fine pavé halo." },
  { name: "Radiant Accented Ring", cut: "Radiant", metal: "14K Yellow Gold", carat: "3.00", was: 4000, price: 3000, image: "radiant", note: "Accent stones along the shoulders, set low and even." },
  { name: "Princess Solitaire", cut: "Princess", metal: "Platinum", carat: "2.10", was: 3400, price: 2720, image: "princess", note: "Crisp square lines in bright platinum." },
  { name: "Bezel Statement Ring", cut: "Emerald", metal: "14K Yellow Gold", carat: "7.33", was: 9000, price: 6750, image: "emerald", note: "A full bezel around a seven-carat stone. Unmistakable." },
];

const BANDS = [
  { name: "Emerald Half-Eternity Band", metal: "14K Yellow Gold", carat: "1.22", was: 1700, price: 1360, image: "emerald" },
  { name: "Round Eternity Band", metal: "Platinum", carat: "1.64", was: 1600, price: 1280, image: "round" },
  { name: "Round Half-Eternity Band", metal: "Platinum", carat: "1.86", was: 2800, price: 2100, image: "marquise" },
  { name: "Asscher Eternity Band", metal: "14K White Gold", carat: "3.42", was: 2700, price: 2160, image: "princess" },
  { name: "Cushion Eternity Band", metal: "14K White Gold", carat: "5.58", was: 5000, price: 3750, image: "cushion" },
  { name: "Radiant Eternity Band", metal: "18K Yellow Gold", carat: "2.40", was: 3100, price: 2480, image: "radiant" },
];

const STUDS = [
  { ctw: "2.00", price: 899 },
  { ctw: "3.00", price: 1299 },
  { ctw: "4.00", price: 1999 },
  { ctw: "5.00", price: 2499 },
  { ctw: "6.00", price: 2999 },
];
const STUD_DETAILS = "IGI-certified lab-grown diamonds · 14K gold";

const GIFT_TIERS = [
  { threshold: 2500, gift: "0.25 ct lab-grown diamond studs", value: 450 },
  { threshold: 4500, gift: "0.50 ct lab-grown diamond studs", value: 890 },
  { threshold: 7500, gift: "A lab-grown diamond line bracelet", value: 1850 },
];

const usd = (n) => "$" + Number(n).toLocaleString("en-US");
const giftFor = (amount) => {
  const tier = [...GIFT_TIERS].reverse().find((t) => amount >= t.threshold);
  return tier ? `Gift: ${tier.gift}` : "";
};
const orderLink = (item, price, details) =>
  "checkout.html?" + new URLSearchParams({ item, price, details }).toString();
const ringOrder = (r) => orderLink(r.name, r.price, `${r.cut} · ${r.carat} ct · ${r.metal}`);
const bandOrder = (b) => orderLink(b.name, b.price, `${b.metal} · ${b.carat} ct`);
const studOrder = (s) => orderLink(`${s.ctw} ctw Diamond Studs`, s.price, STUD_DETAILS);
const pctOff = (was, price) => Math.round((1 - price / was) * 100);

/* ---------- Shared chrome ---------- */

const NAV = [
  ["Holiday Edit", "holiday-edit.html", "sale"],
  ["Engagement Rings", "engagement-rings.html"],
  ["Wedding Bands", "wedding-bands.html"],
  ["Diamond Shapes", "index.html#cuts"],
  ["Gifts", "holiday-edit.html#gifts"],
  ["Our Story", "about.html"],
  ["Book an Appointment", "appointment.html"],
];

function renderChrome() {
  const page = location.pathname.split("/").pop().replace(".html", "") || "index";

  const announce = document.getElementById("announce");
  if (announce && sessionStorage.getItem("dc-announce") !== "closed") {
    announce.innerHTML = `
      <div class="announce"><div class="wrap">
        <p><strong>${EVENT.label}</strong>Lab-grown diamond studs from $899 · Limited quantities</p>
        <div class="countdown" data-countdown>
          <div><b data-d>00</b><span>Days</span></div><div><b data-h>00</b><span>Hours</span></div>
          <div><b data-m>00</b><span>Min</span></div><div><b data-s>00</b><span>Sec</span></div>
        </div>
        <button class="announce-close" aria-label="Close announcement">×</button>
      </div></div>`;
    announce.querySelector(".announce-close").addEventListener("click", () => {
      announce.innerHTML = "";
      sessionStorage.setItem("dc-announce", "closed");
    });
  }

  const header = document.getElementById("header");
  if (header) {
    header.innerHTML = `
      <header class="header"><div class="wrap">
        <div class="header-top">
          <div class="header-left">
            <button class="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
            <a class="hide-sm" href="holiday-edit.html#gifts">Gift ideas</a>
          </div>
          <a class="logo" href="index.html">Diamond Co.</a>
          <div class="header-right">
            <a class="hide-sm" href="appointment.html">Appointments</a>
            <a href="checkout.html">Your order</a>
          </div>
        </div>
        <nav class="nav">
          ${NAV.map(([label, href, cls]) => {
            const active = href.replace(".html", "") === page ? " active" : "";
            return `<a class="${cls || ""}${active}" href="${href}">${label}</a>`;
          }).join("")}
        </nav>
      </div></header>`;
    const btn = header.querySelector(".menu-btn");
    const nav = header.querySelector(".nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "×" : "☰";
    });
  }

  const footer = document.getElementById("footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="footer"><div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="logo" href="index.html">Diamond Co.</a>
            <p>Lab-grown diamond jewelry, considered one couple at a time. A private studio in Salt Lake City, Utah.</p>
          </div>
          <div><h4>Shop</h4><ul>
            <li><a href="engagement-rings.html">Engagement Rings</a></li>
            <li><a href="wedding-bands.html">Wedding Bands</a></li>
            <li><a href="index.html#cuts">Diamond Shapes</a></li>
            <li><a href="holiday-edit.html#gifts">Gifts</a></li>
          </ul></div>
          <div><h4>The Edit</h4><ul>
            <li><a href="holiday-edit.html">Holiday Edit</a></li>
            <li><a href="holiday-edit.html#studs">Diamond studs</a></li>
            <li><a href="holiday-edit.html#faq">Questions</a></li>
          </ul></div>
          <div><h4>Visit</h4><ul>
            <li><a href="about.html">Our story</a></li>
            <li><a href="about.html#lab-grown">Lab-grown diamonds</a></li>
            <li><a href="appointment.html">Private appointment</a></li>
          </ul></div>
        </div>
        <div class="footer-base">
          <span>© 2026 Diamond Co. · Salt Lake City, Utah</span>
          <span>Demo site · Diamond Co. is a fictional business · No orders are processed</span>
        </div>
      </div></footer>`;
  }
}

function startCountdown() {
  const el = document.querySelector("[data-countdown]");
  if (!el) return;
  const pad = (n) => String(n).padStart(2, "0");
  const target = () => {
    if (Date.now() < EVENT.endsAt.getTime()) return EVENT.endsAt.getTime();
    // After the edit ends, keep the demo alive with a rolling end-of-week countdown.
    const d = new Date();
    d.setDate(d.getDate() + (7 - d.getDay()));
    d.setHours(23, 59, 59, 0);
    return d.getTime();
  };
  const tick = () => {
    const ms = Math.max(0, target() - Date.now());
    const s = Math.floor(ms / 1000);
    el.querySelector("[data-d]").textContent = pad(Math.floor(s / 86400));
    el.querySelector("[data-h]").textContent = pad(Math.floor((s % 86400) / 3600));
    el.querySelector("[data-m]").textContent = pad(Math.floor((s % 3600) / 60));
    el.querySelector("[data-s]").textContent = pad(s % 60);
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- Reusable pieces ---------- */

function ringCard(r) {
  return `
    <a class="card" href="${ringOrder(r)}">
      <div class="img"><img src="${img(r.image)}" alt="${r.cut}-cut lab-grown diamond for the ${r.name}" loading="lazy"><span class="badge">-${pctOff(r.was, r.price)}%</span></div>
      <h3>${r.name}</h3>
      <p class="meta">${r.cut} · ${r.carat} ct · ${r.metal}</p>
      <p class="price">${usd(r.price)}<s>${usd(r.was)}</s></p>
      ${giftFor(r.price) ? `<p class="gift">${giftFor(r.price)}</p>` : ""}
    </a>`;
}

function bandCard(b) {
  return `
    <a class="card" href="${bandOrder(b)}">
      <div class="img"><img src="${img(b.image)}" alt="Lab-grown diamond for the ${b.name}" loading="lazy"><span class="badge">-${pctOff(b.was, b.price)}%</span></div>
      <h3>${b.name}</h3>
      <p class="meta">${b.metal} · ${b.carat} ct</p>
      <p class="price">${usd(b.price)}<s>${usd(b.was)}</s></p>
    </a>`;
}

function fill(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

/* ---------- Page: home ---------- */

function initHero() {
  const slides = [...document.querySelectorAll(".slide")];
  const dots = document.querySelector(".hero-dots");
  const toggle = document.querySelector(".hero-toggle");
  if (slides.length < 2 || !dots || !toggle) return;
  let index = 0;
  let playing = true;
  let timer;
  dots.innerHTML = slides.map((_, i) => `<button aria-label="Show slide ${i + 1}"></button>`).join("");
  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle("active", n === index);
      s.setAttribute("aria-hidden", n !== index);
    });
    [...dots.children].forEach((d, n) => d.classList.toggle("active", n === index));
    clearTimeout(timer);
    if (playing) timer = setTimeout(() => show(index + 1), 7000);
  };
  [...dots.children].forEach((d, n) => d.addEventListener("click", () => show(n)));
  toggle.addEventListener("click", () => {
    playing = !playing;
    toggle.textContent = playing ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
    show(index);
  });
  show(0);
}

const OFFER_TABS = [
  {
    label: "Diamond studs",
    eyebrow: "Holiday Edit · Limited quantities",
    title: "IGI-certified lab-grown diamond studs",
    body: "Round lab-grown diamonds set in 14K gold, from 2 to 6 carats total weight.",
    image: "studs",
    items: STUDS.map((s) => ({ name: `${s.ctw} ctw studs`, meta: "14K gold", price: s.price, href: studOrder(s) })),
    cta: ["Shop the studs", "holiday-edit.html#studs"],
  },
  {
    label: "Engagement rings",
    eyebrow: "Holiday Edit · 20–25% off",
    title: "Lab-grown diamond engagement rings",
    body: "Oval, emerald, round and more, set by hand and shown in our Salt Lake City studio.",
    image: "oval",
    items: RINGS.slice(0, 4).map((r) => ({ name: r.name, meta: `${r.cut} · ${r.carat} ct`, price: r.price, was: r.was, href: ringOrder(r) })),
    cta: ["View engagement rings", "engagement-rings.html"],
  },
  {
    label: "Wedding bands",
    eyebrow: "Holiday Edit · Made to order",
    title: "Wedding bands to sit beside your ring",
    body: "Eternity and half-eternity bands in 14K gold and platinum, with free sizing.",
    image: "round",
    items: BANDS.slice(0, 4).map((b) => ({ name: b.name, meta: `${b.metal} · ${b.carat} ct`, price: b.price, was: b.was, href: bandOrder(b) })),
    cta: ["View wedding bands", "wedding-bands.html"],
  },
];

function initOfferTabs() {
  const root = document.getElementById("offer-tabs");
  if (!root) return;
  const tabs = root.querySelector(".tabs");
  const panel = root.querySelector(".tab-panel");
  tabs.innerHTML = OFFER_TABS.map((t, i) => `<button role="tab" data-i="${i}">${t.label}</button>`).join("");
  const show = (i) => {
    const t = OFFER_TABS[i];
    [...tabs.children].forEach((b, n) => {
      b.classList.toggle("active", n === i);
      b.setAttribute("aria-selected", n === i);
    });
    panel.innerHTML = `
      <img src="${img(t.image)}" alt="${t.title}">
      <div>
        <p class="eyebrow accent">${t.eyebrow}</p>
        <h3>${t.title}</h3>
        <p class="body">${t.body}</p>
        <div class="tab-list">
          ${t.items.map((it) => `
            <a href="${it.href}">
              <span><span class="nm">${it.name}</span><span class="meta">${it.meta}</span></span>
              <span class="pr">${usd(it.price)}${it.was ? `<s>${usd(it.was)}</s>` : ""}</span>
            </a>`).join("")}
        </div>
        <a class="btn" href="${t.cta[1]}">${t.cta[0]}</a>
      </div>`;
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) show(Number(b.dataset.i));
  });
  show(0);
}

function initHome() {
  initHero();
  initOfferTabs();
  fill("home-rings", RINGS.slice(0, 4).map(ringCard).join(""));
  fill("home-bands", BANDS.slice(0, 4).map(bandCard).join(""));
  fill("cut-index", CUTS.map((c) => {
    const n = RINGS.filter((r) => r.cut === c).length;
    return `<a class="cut" href="engagement-rings.html?shape=${c}"><img src="${img(c.toLowerCase())}" alt="A loose ${c.toLowerCase()}-cut lab-grown diamond" loading="lazy"><b>${c}</b><span>${n} ${n === 1 ? "ring" : "rings"}</span></a>`;
  }).join(""));
  fill("gift-tier-list", GIFT_TIERS.map((t) => `<li><span>${usd(t.threshold)}+</span><span>${t.gift}</span></li>`).join(""));
}

/* ---------- Page: engagement rings ---------- */

function initRings() {
  const grid = document.getElementById("ring-grid");
  if (!grid) return;
  const chips = document.getElementById("shape-chips");
  const count = document.getElementById("ring-count");
  const params = new URLSearchParams(location.search);
  let shape = CUTS.includes(params.get("shape")) ? params.get("shape") : "All";
  const render = () => {
    const list = shape === "All" ? RINGS : RINGS.filter((r) => r.cut === shape);
    chips.innerHTML = ["All", ...CUTS].map((c) => `<button class="${c === shape ? "active" : ""}" data-shape="${c}">${c}</button>`).join("");
    count.textContent = `${list.length} ${list.length === 1 ? "ring" : "rings"}${shape === "All" ? "" : ` · ${shape}`}`;
    grid.innerHTML = list.length
      ? list.map(ringCard).join("")
      : "";
    document.getElementById("ring-empty").hidden = list.length > 0;
  };
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    shape = b.dataset.shape;
    const url = shape === "All" ? location.pathname : `${location.pathname}?shape=${shape}`;
    history.replaceState(null, "", url);
    render();
  });
  render();
}

/* ---------- Page: wedding bands ---------- */

function initBands() {
  fill("band-grid", BANDS.map(bandCard).join(""));
}

/* ---------- Page: holiday edit ---------- */

function initEdit() {
  fill("studs-list", STUDS.map((s) => `
    <a href="${studOrder(s)}"><span class="ct">${s.ctw} ctw diamond studs</span><span>${usd(s.price)}</span><span class="go">Order →</span></a>`).join(""));
  fill("edit-grid", [...RINGS.slice(0, 6).map(ringCard), ...BANDS.slice(0, 2).map(bandCard)].join(""));
  fill("tiers", GIFT_TIERS.map((t) => `
    <div class="tier"><p class="eyebrow">Spend</p><p class="amt">${usd(t.threshold)}+</p><h3>${t.gift}</h3><p>A ${usd(t.value)} value, presented when you collect your piece.</p></div>`).join(""));
}

/* ---------- Page: appointment ---------- */

function initAppointment() {
  const form = document.getElementById("appointment-form");
  if (!form) return;
  const piece = new URLSearchParams(location.search).get("piece");
  if (piece) {
    form.piece.value = piece;
    form.interest.value = "A Holiday Edit piece";
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = form.querySelector(".form-error");
    const name = form.full_name.value.trim();
    const email = form.email.value.trim();
    if (!name || !email) {
      err.textContent = "Please add your name and email so we can confirm a time.";
      return;
    }
    const date = form.preferred_date.value
      ? ` on ${new Date(form.preferred_date.value + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}`
      : "";
    form.parentElement.innerHTML = `
      <div class="done">
        <p class="eyebrow accent">Request received</p>
        <h2>Thank you, ${escapeHtml(name.split(" ")[0])}.</h2>
        <p>We have your request for ${escapeHtml(form.preferred_time.value.toLowerCase())}${date}. We review every request and confirm by email at ${escapeHtml(email)}, usually within one business day.</p>
        <p class="form-note" style="margin-top:28px;text-align:left">Demo site: this request was not sent anywhere.</p>
      </div>`;
  });
}

/* ---------- Page: checkout ---------- */

function initCheckout() {
  const summary = document.getElementById("order-summary");
  if (!summary) return;
  const p = new URLSearchParams(location.search);
  const item = p.get("item");
  const price = Number(p.get("price"));
  const details = p.get("details") || "";
  if (!item || !price) {
    summary.innerHTML = `
      <p class="eyebrow">Your selection</p>
      <p class="item">Nothing selected yet</p>
      <p class="small">Choose a ring, band or pair of studs and it will appear here.</p>
      <a class="btn" style="margin-top:24px" href="holiday-edit.html">Browse the edit</a>`;
  } else {
    summary.innerHTML = `
      <p class="eyebrow">Your selection</p>
      <p class="item">${escapeHtml(item)}</p>
      <p class="det">${escapeHtml(details)}</p>
      <p class="amt">${usd(price)}</p>
      ${giftFor(price) ? `<p class="gift">${giftFor(price)}</p>` : ""}
      <p class="small">Send your order request and we will confirm availability, then arrange payment securely by email. Nothing is charged on this page.</p>`;
  }

  const form = document.getElementById("checkout-form");
  const toggle = form.querySelector(".toggle");
  toggle.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    [...toggle.children].forEach((x) => x.classList.toggle("active", x === b));
    form.delivery.value = b.dataset.value;
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = form.querySelector(".form-error");
    const name = form.full_name.value.trim();
    const email = form.email.value.trim();
    if (!name || !email) {
      err.textContent = "Please add your name and email so we can confirm your order.";
      return;
    }
    const ref = "DC-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    form.parentElement.innerHTML = `
      <div class="done">
        <p class="eyebrow accent">Order request received · ${ref}</p>
        <h2>Thank you, ${escapeHtml(name.split(" ")[0])}.</h2>
        <p>${item ? `We have your request for the <strong>${escapeHtml(item)}</strong>. ` : ""}We will confirm availability and send payment details to ${escapeHtml(email)} within one business day. ${form.delivery.value === "ship" ? "Your piece will ship fully insured." : "Pick up is at our Salt Lake City studio."}</p>
        <a class="btn" style="margin-top:28px" href="index.html">Back to the shop</a>
        <p class="form-note" style="margin-top:20px;text-align:left">Demo site: no order was placed and nothing was sent.</p>
      </div>`;
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Boot ---------- */

// Each step runs on its own, so one page's missing element can't stop the rest.
[renderChrome, startCountdown, initHome, initRings, initBands, initEdit, initAppointment, initCheckout].forEach((fn) => {
  try { fn(); } catch (err) { console.error(fn.name, err); }
});
