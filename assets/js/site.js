const products = [
  {
    id: "cadir",
    images: [
      { src: "https://images.unsplash.com/photo-1465695954255-a262b0f57b40?auto=format&fit=crop&w=1200&q=82", credit: "Andrew Scofield" },
      { src: "https://images.unsplash.com/photo-1631740694409-580a251e4ab8?auto=format&fit=crop&w=1200&q=82", credit: "Elijah Austin" },
      { src: "https://images.unsplash.com/photo-1658738753199-3a5296b74333?auto=format&fit=crop&w=1200&q=82", credit: "Aleksandr Buynitskiy" },
    ],
    category: "BARINMA",
    name: "Yelkovan 2 Kişilik Çadır",
    price: 4890,
    description:
      "Hafif, çift katmanlı ve yağmura hazır. Hafta sonu rotaları için ideal.",
    detail: "2 kişilik · 3000 mm su geçirmezlik · 2,4 kg · Kurulum: 7 dk",
  },
  {
    id: "tulum",
    images: [
      { src: "https://images.unsplash.com/photo-1793284722673-1d384c271d99?auto=format&fit=crop&w=1200&q=82", credit: "Simon N." },
      { src: "https://images.unsplash.com/photo-1698731048404-1c12d7189e48?auto=format&fit=crop&w=1200&q=82", credit: "Chaewool Kim" },
      { src: "https://images.unsplash.com/photo-1698521633875-662175c1654b?auto=format&fit=crop&w=1200&q=82", credit: "Chaewool Kim" },
    ],
    category: "UYKU",
    name: "Kuzey 3 Mevsim Uyku Tulumu",
    price: 2190,
    description:
      "Serin gecelerde sıcak tutan, kolay taşınır sentetik dolgulu tulum.",
    detail: "Konfor: 5°C · 1,25 kg · Sentetik dolgu · Sıkıştırma torbası dahil",
  },
  {
    id: "lamba",
    images: [
      { src: "https://images.unsplash.com/photo-1774886302070-0553eb9b4215?auto=format&fit=crop&w=1200&q=82", credit: "Zyanya BMO" },
      { src: "https://images.unsplash.com/photo-1766773725488-1a56bb11f4b1?auto=format&fit=crop&w=1200&q=82", credit: "Rahel Arlitt" },
      { src: "https://images.unsplash.com/photo-1725007219008-9223be69a98a?auto=format&fit=crop&w=1200&q=82", credit: "Fouad" },
    ],
    category: "AYDINLATMA",
    name: "Kıvılcım Şarjlı Kamp Lambası",
    price: 790,
    description:
      "Sıcak ışığı ve uzun pil ömrüyle kamp akşamlarının küçük yardımcısı.",
    detail: "300 lümen · 3 ışık modu · USB-C · 8 saate kadar kullanım",
  },
];
const savedPrices = JSON.parse(localStorage.getItem("dumanPrices") || "{}");
products.forEach((p) => {
  if (savedPrices[p.id]) p.price = savedPrices[p.id];
});
const defaultStocks = { cadir: 8, tulum: 12, lamba: 20 };
let savedStocks = {};
try {
  savedStocks = JSON.parse(localStorage.getItem("dumanStocks") || "{}");
} catch {
  savedStocks = {};
}
products.forEach((p) => {
  p.stock = Number.isFinite(+savedStocks[p.id]) ? Math.max(0, +savedStocks[p.id]) : defaultStocks[p.id];
});
const seedNotices = [
  {
    date: "06.12.2026",
    title: "Kış kampı hazırlık rehberi",
    text: "Soğuk havada konforlu bir kamp için katmanlı giyin, uyku ekipmanını hava koşullarına göre seç ve yola çıkmadan önce güncel hava durumunu kontrol et.",
  },
  {
    date: "28.11.2026",
    title: "Ekipman bakımında küçük adımlar",
    text: "Kamp dönüşünde çadırını tamamen kurutarak kaldır, fermuarları tozdan arındır ve pil ile şarjlı ürünleri serin, kuru bir yerde sakla.",
  },
  {
    date: "12.11.2026",
    title: "İlk kamp için ekipman listesi",
    text: "İlk rotanda barınma, uyku ve aydınlatma ihtiyaçlarını önceden planla. Kamp alanının kurallarını öğren ve gereksiz yük taşımamaya çalış.",
  },
  {
    date: "26.10.2026",
    title: "Doğada izini hafiflet",
    text: "Atıklarını yanında taşı, yalnızca izin verilen alanlarda ateş yak ve kamp alanından ayrılırken çevreyi geldiğinden temiz bırak.",
  },
  {
    date: "05.10.2026",
    title: "Duman Kamp'tan sonbahar rotaları",
    text: "Sonbahar kampında gündüz ve gece sıcaklık farkına hazırlıklı ol. Rotanı paylaş, konaklama kurallarını kontrol et ve ekipmanını yol öncesinde gözden geçir.",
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
const visitKey = `dumanVisit-${new Date().toISOString().slice(0, 10)}`;
if (!localStorage.getItem(visitKey)) {
  localStorage.setItem(visitKey, "1");
  const visits = Number(localStorage.getItem("dumanVisits") || 0) + 1;
  localStorage.setItem("dumanVisits", String(visits));
}
if (header)
  header.innerHTML = `<header class="topbar"><div class="container nav-inner"><a class="brand" href="index.html"><span class="brand-mark">⌁</span><span>DUMAN KAMP<small>DOĞADA İYİ HİSSET</small></span></a><button class="menu-toggle" aria-label="Menüyü aç" aria-expanded="false">☰</button><nav class="nav-links"><a class="${current === "index.html" ? "active" : ""}" href="index.html">Anasayfa</a><a class="${current === "urunler.html" ? "active" : ""}" href="urunler.html">Ürünler</a><a class="${current === "duyurular.html" ? "active" : ""}" href="duyurular.html">Duyurular</a><a class="${current === "iletisim.html" ? "active" : ""}" href="iletisim.html">İletişim</a><a class="${current === "istatistik.html" ? "active" : ""}" href="istatistik.html">İstatistik</a><details class="nav-group" ${["hakkimizda.html", "birimler.html"].includes(current) ? "open" : ""}><summary>Kurumsal</summary><div class="submenu"><a href="hakkimizda.html">Hakkımızda</a><a href="hakkimizda.html#misyon">Misyon</a><a href="hakkimizda.html#vizyon">Vizyon</a><a href="birimler.html">Birimler</a></div></details></nav></div></header>`;
if (footer)
  footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark">⌁</span><span>DUMAN KAMP<small>DOĞADA İYİ HİSSET</small></span></a><p>İyi seçilmiş ekipmanlar, açık ürün bilgileri ve doğaya saygılı kamp önerileri.</p></div><div><div class="footer-title">KEŞFET</div><div class="footer-links"><a href="hakkimizda.html">Hakkımızda</a><a href="urunler.html">Ürünler</a><a href="duyurular.html">Duyurular</a><a href="istatistik.html">İstatistik</a><a href="yonetim.html">İçerik yönetimi</a></div></div><div><div class="footer-title">İLETİŞİM</div><div class="footer-links"><a href="iletisim.html#konum">Kadıköy · İstanbul</a><a href="iletisim.html#form">Şikâyet ve öneri formu</a></div></div><div><div class="footer-title">BİZİ TAKİP EDİN</div><div class="social-icons" aria-label="Sosyal medya"><span class="social-icon" role="img" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" class="social-fill"/></svg></span><span class="social-icon" role="img" aria-label="Twitter"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="social-fill" d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723 10.016 10.016 0 0 1-3.127 1.195 4.92 4.92 0 0 0-8.384 4.482A13.98 13.98 0 0 1 1.64 3.162a4.822 4.822 0 0 0-.666 2.475 4.92 4.92 0 0 0 2.188 4.096 4.903 4.903 0 0 1-2.23-.616v.06a4.926 4.926 0 0 0 3.946 4.827 4.936 4.936 0 0 1-2.224.084 4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.93 13.93 0 0 0 7.548 2.213c9.057 0 14.01-7.504 14.01-14.01l-.016-.637a10.01 10.01 0 0 0 2.46-2.548z"/></svg></span><span class="social-icon" role="img" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path class="social-fill" d="m10 9 5.5 3-5.5 3z"/></svg></span><span class="social-icon" role="img" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="social-fill" d="M13.5 22v-8h2.8l.4-3.1h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.8v8z"/></svg></span></div></div></div><div class="copyright">© ${new Date().getFullYear()} Duman Kamp · Doğada iyi hisset.</div></div></footer>`;
document.querySelector(".menu-toggle")?.addEventListener("click", (e) => {
  const n = document.querySelector(".nav-links");
  n.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", n.classList.contains("open"));
});
const money = (n) => new Intl.NumberFormat("tr-TR").format(n) + " ₺";
const statsPage = document.getElementById("stock-status-chart");
if (statsPage) {
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const available = products.filter((p) => p.stock > 0).length;
  document.getElementById("visitor-count").textContent = Number(localStorage.getItem("dumanVisits") || 0).toLocaleString("tr-TR");
  document.getElementById("total-stock").textContent = totalStock.toLocaleString("tr-TR");
  document.getElementById("available-products").textContent = `${available} / ${products.length}`;
  function paintDonut(chart, legend, values, colors, centerLabel, centerValue) {
    const sum = values.reduce((a, b) => a + b, 0);
    let stop = 0;
    const segments = values.map((value, i) => {
      const start = stop;
      stop += sum ? (value / sum) * 100 : 100 / values.length;
      return `${colors[i]} ${start}% ${stop}%`;
    });
    chart.style.background = `conic-gradient(${segments.join(",")})`;
    chart.innerHTML = `<div class="donut-hole"><span>${centerLabel}</span><strong>${centerValue}</strong></div>`;
    legend.innerHTML = values.map((value, i) => `<div class="donut-legend-row"><i style="--legend-color:${colors[i]}"></i><span>${legend.labels[i]}</span><strong>${value.toLocaleString("tr-TR")}</strong></div>`).join("");
  }
  const statusValues = [available, products.length - available];
  const statusLegend = document.getElementById("stock-status-legend");
  statusLegend.labels = ["Stokta bulunan ürün çeşidi", "Stokta olmayan ürün çeşidi"];
  paintDonut(statsPage, statusLegend, statusValues, ["#71895f", "#e6e9e0"], "ÜRÜN", `${available}/${products.length}`);
  const productChart = document.getElementById("product-stock-chart");
  const productLegend = document.getElementById("product-stock-legend");
  productLegend.labels = products.map((p) => p.name.split(" ").slice(0, 2).join(" "));
  paintDonut(productChart, productLegend, products.map((p) => p.stock), ["#294e40", "#9ab081", "#d4a675"], "ÜRÜN", products.length.toString());
  document.getElementById("stats-updated").textContent = `Stok özeti · ${new Date().toLocaleDateString("tr-TR")}`;
}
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
  return `<article class="product-card"><div class="product-art" data-slider="${idx}" aria-label="${p.name} ürün görsel slaytı"><img class="product-image" src="${p.images[0].src}" alt="${p.name}" loading="lazy"><span class="photo-credit">Fotoğraf: ${p.images[0].credit} / Unsplash</span></div><div class="product-info"><div class="product-meta"><span>${p.category}</span><span class="slider-dots" data-dots="${idx}" aria-hidden="true"></span></div><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><div class="slider-controls"><button class="slide-control" data-prev="${idx}" aria-label="Önceki ürün fotoğrafı">←</button><button class="details-btn" data-detail="${p.id}">Detaylar</button><button class="slide-control" data-next="${idx}" aria-label="Sonraki ürün fotoğrafı">→</button></div></div></div></article>`;
}
const productRoot = document.getElementById("product-sliders");
if (productRoot) {
  productRoot.innerHTML = products.map(productCard).join("");
  const states = products.map(() => 0);
  function paint(i) {
    const art = document.querySelector(`[data-slider="${i}"]`),
      dots = document.querySelector(`[data-dots="${i}"]`);
    const photo = products[i].images[states[i]];
    art.querySelector(".product-image").src = photo.src;
    art.querySelector(".product-image").alt = `${products[i].name} — ürün fotoğrafı ${states[i] + 1}`;
    art.querySelector(".photo-credit").textContent = `Fotoğraf: ${photo.credit} / Unsplash`;
    art.dataset.frame = states[i];
    dots.innerHTML = [0, 1, 2]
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
    `<img class="product-modal-image" src="${p.images[0].src}" alt="${p.name}" loading="lazy"><p class="eyebrow">${p.category}</p><h2>${p.name}</h2><p>${p.description}</p><div class="notice">${p.detail}</div><h3>${money(p.price)}</h3><p>Stok ve sipariş bilgisi için mağaza ekibimizle iletişime geçin.</p><a class="button button-green" href="iletisim.html">Ürün hakkında bilgi alın ↗</a>`,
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
      "Teşekkürler. Bu sayfadaki form mesajı iletmedi; iletişim için lütfen mağaza ekibine e-posta gönderin.";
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
        `<label class="field">${p.name} · fiyat (₺)<input type="number" min="1" value="${p.price}" data-price="${p.id}"></label><label class="field">${p.name} · stok adedi<input type="number" min="0" step="1" value="${p.stock}" data-stock="${p.id}"></label>`,
    )
    .join("");
  document.getElementById("save-prices").onclick = () => {
    const saved = {};
    adminProducts
      .querySelectorAll("[data-price]")
      .forEach((i) => (saved[i.dataset.price] = +i.value));
    localStorage.setItem("dumanPrices", JSON.stringify(saved));
    const stocks = {};
    adminProducts.querySelectorAll("[data-stock]").forEach((i) => (stocks[i.dataset.stock] = Math.max(0, Math.floor(+i.value || 0))));
    localStorage.setItem("dumanStocks", JSON.stringify(stocks));
    document.getElementById("price-message").textContent =
      "Fiyat ve stok değişiklikleri bu tarayıcıda kaydedildi. İstatistikleri yenileyerek görebilirsin.";
  };
}
