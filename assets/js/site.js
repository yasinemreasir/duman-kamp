const products = [
  {
    id: "cadir",
    icon: "⛺",
    frames: ["⛺", "🏕️", "🌲"],
    category: "BARINMA",
    name: "Yelkovan 2 Kişilik Çadır",
    price: 4890,
    description:
      "Hafif, çift katmanlı ve yağmura hazır. Hafta sonu rotaları için ideal.",
    detail: "2 kişilik · 3000 mm su geçirmezlik · 2,4 kg · Kurulum: 7 dk",
    tones: ["#d2a77e", "#b7c69b", "#c88f68"],
  },
  {
    id: "tulum",
    icon: "🛌",
    frames: ["🛌", "🌙", "🏔️"],
    category: "UYKU",
    name: "Kuzey 3 Mevsim Uyku Tulumu",
    price: 2190,
    description:
      "Serin gecelerde sıcak tutan, kolay taşınır sentetik dolgulu tulum.",
    detail: "Konfor: 5°C · 1,25 kg · Sentetik dolgu · Sıkıştırma torbası dahil",
    tones: ["#849c8b", "#c0a57f", "#718392"],
  },
  {
    id: "lamba",
    icon: "🏮",
    frames: ["🏮", "💡", "🔥"],
    category: "AYDINLATMA",
    name: "Kıvılcım Şarjlı Kamp Lambası",
    price: 790,
    description:
      "Sıcak ışığı ve uzun pil ömrüyle kamp akşamlarının küçük yardımcısı.",
    detail: "300 lümen · 3 ışık modu · USB-C · 8 saate kadar kullanım",
    tones: ["#d69b51", "#8c9f7d", "#cf754d"],
  },
];
const savedPrices = JSON.parse(localStorage.getItem("dumanPrices") || "{}");
products.forEach((p) => {
  if (savedPrices[p.id]) p.price = savedPrices[p.id];
});
const seedNotices = [
  {
    date: "18.10.2025",
    title: "Sonbahar rotaları başladı",
    text: "Kazdağları ve Yedigöller için hazırladığımız kısa kamp kontrol listesi yayında. Yola çıkmadan önce hava durumunu kontrol etmeyi unutma.",
  },
  {
    date: "02.10.2025",
    title: "Kamp ekipmanlarına bakım günü",
    text: "Çadırını kuru ve temiz sakla; fermuarları yumuşak bir fırçayla temizle. Küçük bakım, ekipman ömrünü uzatır.",
  },
  {
    date: "15.09.2025",
    title: "Yeni başlayanlara ücretsiz rehber",
    text: "İlk kampını planlayanlar için temel ekipman ve güvenli kamp alanı seçimi rehberimizi hazırladık.",
  },
  {
    date: "28.08.2025",
    title: "Doğada iz bırakma çağrısı",
    text: "Kamp alanından ayrılırken çöplerini yanında götür, ateşi tamamen söndür ve bitkilere zarar verme.",
  },
  {
    date: "12.08.2025",
    title: "Duman Kamp artık burada",
    text: "Üç temel kamp ürünü ve doğada daha çok vakit geçirmek isteyenler için sade önerilerle yayındayız.",
  },
];
const notices = () => {
  const saved = localStorage.getItem("dumanNotices");
  if (saved === null) return seedNotices;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : seedNotices;
  } catch {
    return seedNotices;
  }
};
const header = document.getElementById("site-header"),
  footer = document.getElementById("site-footer");
const current = location.pathname.split("/").pop() || "index.html";
if (header)
  header.innerHTML = `<header class="topbar"><div class="container nav-inner"><a class="brand" href="index.html"><span class="brand-mark">⌁</span><span>DUMAN KAMP<small>DOĞADA İYİ HİSSET</small></span></a><button class="menu-toggle" aria-label="Menüyü aç" aria-expanded="false">☰</button><nav class="nav-links"><a class="${current === "index.html" ? "active" : ""}" href="index.html">Ana Sayfa</a><details class="nav-group" ${["hakkimizda.html", "birimler.html"].includes(current) ? "open" : ""}><summary>Kurumsal</summary><div class="submenu"><a href="hakkimizda.html">Hakkımızda</a><a href="hakkimizda.html#misyon">Misyon</a><a href="hakkimizda.html#vizyon">Vizyon</a><a href="birimler.html">Birimler</a></div></details><details class="nav-group" ${["urunler.html", "duyurular.html"].includes(current) ? "open" : ""}><summary>Keşfet</summary><div class="submenu"><a href="urunler.html">Ürünler</a><a href="duyurular.html">Duyurular</a></div></details><a class="${current === "iletisim.html" ? "active" : ""}" href="iletisim.html">İletişim</a><a class="${current === "istatistik.html" ? "active" : ""}" href="istatistik.html">İstatistik</a><a class="${current === "yonetim.html" ? "active" : ""}" href="yonetim.html">Yönetim</a><a class="nav-cta" href="iletisim.html">Bize yaz ↗</a></nav></div></header>`;
if (footer)
  footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark">⌁</span><span>DUMAN KAMP<small>DOĞADA İYİ HİSSET</small></span></a><p>Az eşya, iyi hazırlık ve doğaya saygıyla daha güzel kamp günleri.</p></div><div><div class="footer-title">KEŞFET</div><div class="footer-links"><a href="hakkimizda.html">Hakkımızda</a><a href="urunler.html">Ürünler</a><a href="duyurular.html">Duyurular</a></div></div><div><div class="footer-title">BİZE ULAŞ</div><div class="footer-links"><a href="mailto:merhaba@dumankamp.example">merhaba@dumankamp.example</a><a href="iletisim.html#konum">İstanbul, Türkiye</a><a href="iletisim.html#form">Şikâyet ve öneri</a></div></div></div><div class="copyright">© 2025 Duman Kamp · Bu çalışma eğitim amaçlı hayali mağaza projesidir.</div></div></footer>`;
document.querySelector(".menu-toggle")?.addEventListener("click", (e) => {
  const n = document.querySelector(".nav-links");
  n.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", n.classList.contains("open"));
});
const money = (n) => new Intl.NumberFormat("tr-TR").format(n) + " ₺";
function showModal(title, body) {
  let root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="modal-box" role="dialog" aria-modal="true" aria-label="${title}"><button class="modal-close" aria-label="Kapat">×</button>${body}</section></div>`;
  root.querySelector(".modal-close").onclick = () => (root.innerHTML = "");
  root.querySelector(".modal-backdrop").onclick = (e) => {
    if (e.target === e.currentTarget) root.innerHTML = "";
  };
  document.addEventListener("keydown", function esc(ev) {
    if (ev.key === "Escape") {
      root.innerHTML = "";
      document.removeEventListener("keydown", esc);
    }
  });
}
function productCard(p, idx) {
  return `<article class="product-card"><div class="product-art" data-slider="${idx}" aria-label="${p.name} görsel slaytları"><span class="art-icon">${p.icon}</span></div><div class="product-info"><div class="product-meta"><span>${p.category}</span><span class="slider-dots" data-dots="${idx}"></span></div><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><div class="slider-controls"><button class="slide-control" data-prev="${idx}" aria-label="Önceki görsel">←</button><button class="details-btn" data-detail="${p.id}">Detaylar</button><button class="slide-control" data-next="${idx}" aria-label="Sonraki görsel">→</button></div></div></div></article>`;
}
const productRoot = document.getElementById("product-sliders");
if (productRoot) {
  productRoot.innerHTML = products.map(productCard).join("");
  const states = products.map(() => 0);
  function paint(i) {
    const art = document.querySelector(`[data-slider="${i}"]`),
      dots = document.querySelector(`[data-dots="${i}"]`);
    art.style.background = `linear-gradient(135deg, ${products[i].tones[states[i]]}33, #f0f0e8)`;
    art.querySelector(".art-icon").textContent = products[i].frames[states[i]];
    dots.innerHTML = products[i].tones
      .map((_, d) => `<span class="${states[i] === d ? "on" : ""}"></span>`)
      .join("");
  }
  products.forEach((_, i) => paint(i));
  document.querySelectorAll("[data-prev]").forEach(
    (b) =>
      (b.onclick = () => {
        let i = +b.dataset.prev;
        states[i] = (states[i] + 2) % 3;
        paint(i);
      }),
  );
  document.querySelectorAll("[data-next]").forEach(
    (b) =>
      (b.onclick = () => {
        let i = +b.dataset.next;
        states[i] = (states[i] + 1) % 3;
        paint(i);
      }),
  );
  products.forEach((_, i) =>
    setInterval(
      () => {
        states[i] = (states[i] + 1) % 3;
        paint(i);
      },
      3400 + i * 500,
    ),
  );
}
function productModal(id) {
  let p = products.find((x) => x.id === id);
  showModal(
    p.name,
    `<p class="eyebrow">${p.category}</p><h2>${p.name}</h2><p>${p.description}</p><div class="notice">${p.detail}</div><h3>${money(p.price)}</h3><p>Stokta · Sipariş bilgisi için mağazayla iletişime geçebilirsin.</p><a class="button button-green" href="iletisim.html">Ürün hakkında sor ↗</a>`,
  );
}
document
  .querySelectorAll("[data-detail]")
  .forEach((b) => (b.onclick = () => productModal(b.dataset.detail)));
function noticeCard(n, i) {
  return `<article class="announcement-card" data-notice="${i}" tabindex="0"><time>${n.date}</time><h3>${n.title}</h3><p>${n.text.slice(0, 92)}${n.text.length > 92 ? "…" : ""}</p></article>`;
}
function noticeModal(n) {
  showModal(
    n.title,
    `<p class="eyebrow">DUYURU · ${n.date}</p><h2>${n.title}</h2><p>${n.text}</p><p class="date">Duman Kamp ekibi</p>`,
  );
}
const homeNotices = document.getElementById("home-announcements");
const list = document.getElementById("announcement-list");
const adminPreview = document.getElementById("admin-notice-preview");
function renderNoticeViews(items = notices()) {
  if (homeNotices) {
    homeNotices.innerHTML = items.slice(0, 3).map(noticeCard).join("");
    homeNotices.querySelectorAll("[data-notice]").forEach(
      (el) => (el.onclick = () => noticeModal(items[+el.dataset.notice])),
    );
  }
  if (list) {
    list.innerHTML = items
    .map(
      (n, i) =>
        `<article class="announcement-row" data-notice="${i}"><time class="date">${n.date}</time><div><h3>${n.title}</h3><p>${n.text}</p></div><span class="text-link">Oku ↗</span></article>`,
    )
    .join("");
    list.querySelectorAll("[data-notice]").forEach(
      (el) => (el.onclick = () => noticeModal(items[+el.dataset.notice])),
    );
  }
  if (adminPreview) {
    adminPreview.innerHTML = items.length
      ? items.map((n, i) => `<article class="announcement-row"><time class="date">${n.date}</time><div><h3>${n.title}</h3><p>${n.text}</p></div></article>`).join("")
      : '<p class="date">Henüz duyuru yok. Yukarıdaki alanlardan yeni duyuru ekleyebilirsin.</p>';
  }
}
renderNoticeViews();
window.addEventListener("storage", (event) => {
  if (event.key === "dumanNotices") renderNoticeViews();
});
document.querySelectorAll(".js-contact-form").forEach((form) =>
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelector(".form-message").textContent =
      "Teşekkürler! Mesajın bu örnek projede yalnızca ekranda onaylandı; sunucuya gönderilmedi.";
    form.reset();
  }),
);
const adminForm = document.getElementById("admin-notices");
if (adminForm) {
  adminForm.elements.notices.value = notices()
    .map((n) => `${n.date}|${n.title}|${n.text}`)
    .join("\n");
  const dateInput = adminForm.elements.newDate;
  dateInput.value = new Date().toISOString().slice(0, 10);
  document.getElementById("append-notice").addEventListener("click", () => {
    const title = adminForm.elements.newTitle.value.trim();
    const text = adminForm.elements.newText.value.trim();
    if (!dateInput.value || !title || !text) {
      adminForm.querySelector(".form-message").textContent =
        "Tarih, başlık ve duyuru metnini doldurup tekrar dene.";
      return;
    }
    const date = new Intl.DateTimeFormat("tr-TR").format(
      new Date(`${dateInput.value}T12:00:00`),
    );
    const line = `${date}|${title.replaceAll("|", " ")}|${text.replaceAll("|", " ")}`;
    adminForm.elements.notices.value = [
      adminForm.elements.notices.value.trim(),
      line,
    ].filter(Boolean).join("\n");
    adminForm.elements.newTitle.value = "";
    adminForm.elements.newText.value = "";
    adminForm.querySelector(".form-message").textContent =
      "Duyuru listeye eklendi. Web sitesine yansıtmak için Duyuruları kaydet düğmesine bas.";
  });
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lines = adminForm.elements.notices.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const rows = lines
      .map((row) => {
        let [date, title, ...text] = row.split("|");
        return { date: date?.trim(), title: title?.trim(), text: text.join("|").trim() };
      });
    if (rows.some((n) => !n.date || !n.title || !n.text)) {
      adminForm.querySelector(".form-message").textContent =
        "Bir satır eksik görünüyor. Her satırı tarih|başlık|açıklama biçiminde tamamla.";
      return;
    }
    localStorage.setItem("dumanNotices", JSON.stringify(rows));
    renderNoticeViews(rows);
    adminForm.querySelector(".form-message").textContent =
      `${rows.length} duyuru bu tarayıcıya kaydedildi ve önizlemede güncellendi.`;
  });
}
const adminProducts = document.getElementById("admin-products");
if (adminProducts) {
  adminProducts.innerHTML = products
    .map(
      (p) =>
        `<label class="field">${p.name} · fiyat (₺)<input type="number" min="1" value="${p.price}" data-price="${p.id}"></label>`,
    )
    .join("");
  document.getElementById("save-prices").onclick = () => {
    const saved = {};
    adminProducts
      .querySelectorAll("[data-price]")
      .forEach((i) => (saved[i.dataset.price] = +i.value));
    localStorage.setItem("dumanPrices", JSON.stringify(saved));
    document.getElementById("price-message").textContent =
      "Örnek fiyatlar bu tarayıcıda kaydedildi.";
  };
}
