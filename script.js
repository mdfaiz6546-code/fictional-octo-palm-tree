/* ===== EDIT HERE: restaurant details ===== */
const CONFIG = {
  phone: "+91 72754 53186",          // shown on the site
  whatsapp: "917275453186",          // digits only. TO CONFIRM: must be the restaurant's WhatsApp number
  address: "CAFE ADDA, Katra, Trivedi Complex, Rudauli, Ayodhya, Uttar Pradesh, India"
};

/* ===== EDIT HERE: menu (draft, to be confirmed by the restaurant) =====
   name / category: { en: English, hi: Hindi }
   price: "" shows "Price on Request"; write e.g. "₹199" once confirmed.
   popular: true shows the item in Popular Food & Drinks. */
const MENU = [
  { category: { en: "Pizza", hi: "पिज़्ज़ा" }, items: [
    { name: { en: "Veg Pizza", hi: "वेज पिज़्ज़ा" }, price: "", img: "veg-pizza.svg", popular: true },
    { name: { en: "Chicken Tikka Pizza", hi: "चिकन टिक्का पिज़्ज़ा" }, price: "", img: "chicken-tikka-pizza.svg", popular: true }
  ]},
  { category: { en: "Burgers", hi: "बर्गर" }, items: [
    { name: { en: "French Burger", hi: "फ्रेंच बर्गर" }, price: "", img: "burger.svg" },
    { name: { en: "Classic Burger", hi: "क्लासिक बर्गर" }, price: "", img: "burger.svg", popular: true }
  ]},
  { category: { en: "Fast Food", hi: "फ़ास्ट फ़ूड" }, items: [
    { name: { en: "French Fries", hi: "फ्रेंच फ्राइज़" }, price: "", img: "french-fries.svg", popular: true },
    { name: { en: "Sandwiches", hi: "सैंडविच" }, price: "", img: "sandwich.svg" }
  ]},
  { category: { en: "Beverages", hi: "पेय पदार्थ" }, items: [
    { name: { en: "Coffee", hi: "कॉफ़ी" }, price: "", img: "coffee.svg" },
    { name: { en: "Cold Coffee", hi: "कोल्ड कॉफ़ी" }, price: "", img: "cold-coffee.svg", popular: true },
    { name: { en: "Shakes", hi: "शेक्स" }, price: "", img: "shakes.svg" }
  ]},
  { category: { en: "Desserts", hi: "डेज़र्ट" }, items: [
    { name: { en: "Cakes", hi: "केक" }, price: "", img: "cakes.svg" },
    { name: { en: "Chocolate Cake", hi: "चॉकलेट केक" }, price: "", img: "chocolate-cake.svg", popular: true }
  ]}
];

const GALLERY = [
  { f: "interior", en: "Interior", hi: "इंटीरियर" },
  { f: "veg-pizza", en: "Veg Pizza", hi: "वेज पिज़्ज़ा" },
  { f: "chicken-tikka-pizza", en: "Chicken Tikka Pizza", hi: "चिकन टिक्का पिज़्ज़ा" },
  { f: "burger", en: "Burger", hi: "बर्गर" },
  { f: "french-fries", en: "French Fries", hi: "फ्रेंच फ्राइज़" },
  { f: "cold-coffee", en: "Cold Coffee", hi: "कोल्ड कॉफ़ी" },
  { f: "chocolate-cake", en: "Chocolate Cake", hi: "चॉकलेट केक" },
  { f: "coffee", en: "Coffee", hi: "कॉफ़ी" }
];

/* ===== EDIT HERE: page text. Keys match data-i18n in index.html ===== */
const I18N = {
  en: {
    title: "CAFE ADDA | Café in Rudauli, Ayodhya",
    desc: "CAFE ADDA in Katra, Trivedi Complex, Rudauli, Ayodhya. Pizza, burgers, fast food, coffee, shakes and desserts. Good Food, Great Vibes, Better Together.",
    navHome: "Home", navAbout: "About", navMenu: "Menu", navGallery: "Gallery", navLocation: "Location", navContact: "Contact",
    waBtn: "WhatsApp", openMenu: "Open menu",
    welcome: "Welcome to",
    tagline: "Good Food • Great Vibes • Better Together",
    lead: "A place to enjoy good food, refreshing drinks and time with the people you like.",
    explore: "Explore Menu", findUs: "Find Us",
    popular: "Popular Food & Drinks",
    menuTitle: "Our Menu",
    menuNote: "Draft menu. Items and prices to be confirmed by the restaurant.",
    aboutTitle: "About CAFE ADDA",
    aboutText: "CAFE ADDA is a café in Katra, Trivedi Complex, Rudauli, serving pizza, burgers, fast food, coffee, shakes and desserts.",
    aboutTodo: "[To confirm with owner: story, opening hours and specialities.]",
    galleryTitle: "Gallery",
    galleryNote: "Temporary placeholders. Real photos of the restaurant will replace these.",
    offersTitle: "Special Offers", reviewsTitle: "Customer Reviews",
    locTitle: "Find Us",
    addr: "Katra, Trivedi Complex,\nRudauli, Ayodhya,\nUttar Pradesh, India",
    viewMaps: "View on Google Maps",
    contactTitle: "Contact",
    chatWa: "Chat on WhatsApp",
    contactTodo: "[To confirm: this number belongs to the restaurant and is on WhatsApp.]",
    rights: "All rights reserved.",
    footerDraft: "Draft for owner review. Not yet the official website.",
    tabAll: "All", price: "Price on Request", placeholder: "temporary placeholder",
    altInterior: "CAFE ADDA interior", altSeating: "CAFE ADDA seating area",
    waMsg: "Hello CAFE ADDA, I have a question."
  },
  hi: {
    title: "CAFE ADDA | रुदौली, अयोध्या में कैफ़े",
    desc: "कटरा, त्रिवेदी कॉम्प्लेक्स, रुदौली, अयोध्या में CAFE ADDA। पिज़्ज़ा, बर्गर, फ़ास्ट फ़ूड, कॉफ़ी, शेक्स और डेज़र्ट। अच्छा खाना, शानदार माहौल, साथ में और बेहतर।",
    navHome: "होम", navAbout: "हमारे बारे में", navMenu: "मेन्यू", navGallery: "गैलरी", navLocation: "लोकेशन", navContact: "संपर्क",
    waBtn: "व्हाट्सऐप", openMenu: "मेन्यू खोलें",
    welcome: "स्वागत है",
    tagline: "अच्छा खाना • शानदार माहौल • साथ में और बेहतर",
    lead: "अच्छा खाना, ताज़ा पेय और अपनों के साथ सुकून भरा समय बिताने की जगह।",
    explore: "मेन्यू देखें", findUs: "हमें खोजें",
    popular: "लोकप्रिय खाना और पेय",
    menuTitle: "हमारा मेन्यू",
    menuNote: "यह प्रारंभिक मेन्यू है। आइटम और कीमतों की पुष्टि रेस्टोरेंट द्वारा की जानी बाकी है।",
    aboutTitle: "CAFE ADDA के बारे में",
    aboutText: "CAFE ADDA कटरा, त्रिवेदी कॉम्प्लेक्स, रुदौली में स्थित एक कैफ़े है, जहाँ पिज़्ज़ा, बर्गर, फ़ास्ट फ़ूड, कॉफ़ी, शेक्स और डेज़र्ट मिलते हैं।",
    aboutTodo: "[मालिक से पुष्टि बाकी: कैफ़े की कहानी, खुलने का समय और खासियतें।]",
    galleryTitle: "गैलरी",
    galleryNote: "अस्थायी तस्वीरें। रेस्टोरेंट की असली फ़ोटो जल्द ही लगाई जाएँगी।",
    offersTitle: "विशेष ऑफ़र", reviewsTitle: "ग्राहकों की राय",
    locTitle: "हमें यहाँ खोजें",
    addr: "कटरा, त्रिवेदी कॉम्प्लेक्स,\nरुदौली, अयोध्या,\nउत्तर प्रदेश, भारत",
    viewMaps: "Google Maps पर देखें",
    contactTitle: "संपर्क करें",
    chatWa: "व्हाट्सऐप पर चैट करें",
    contactTodo: "[पुष्टि बाकी: यह नंबर रेस्टोरेंट का है और WhatsApp पर चालू है।]",
    rights: "सर्वाधिकार सुरक्षित।",
    footerDraft: "मालिक की समीक्षा के लिए ड्राफ़्ट। अभी आधिकारिक वेबसाइट नहीं है।",
    tabAll: "सभी", price: "कीमत पूछें", placeholder: "अस्थायी तस्वीर",
    altInterior: "CAFE ADDA का इंटीरियर", altSeating: "CAFE ADDA में बैठने की जगह",
    waMsg: "नमस्ते CAFE ADDA, मुझे कुछ जानकारी चाहिए।"
  }
};

/* ===== Code below needs no editing ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const STORE_KEY = "cafe-adda-lang";

let lang = "en";
try { if (localStorage.getItem(STORE_KEY) === "hi") lang = "hi"; } catch (e) {}
let catIndex = -1; // -1 = All
const t = k => I18N[lang][k];

// Fixed links
const mapsQuery = encodeURIComponent(CONFIG.address);
$$("[data-maps]").forEach(a => a.href = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`);
$$("[data-tel]").forEach(a => { a.href = "tel:+" + CONFIG.whatsapp; a.textContent = CONFIG.phone; });
$("#map").src = `https://maps.google.com/maps?q=${mapsQuery}&output=embed`;

// Cards
function card(item, n = 0) {
  const el = document.createElement("article");
  el.className = "card";
  el.style.setProperty("--i", Math.min(n, 12));
  const img = document.createElement("img");
  img.src = "assets/" + item.img;
  img.alt = `${item.name[lang]} (${t("placeholder")})`;
  img.decoding = "async";
  img.width = 800;
  img.height = 600;
  const box = document.createElement("div");
  const h = document.createElement("h3");
  h.textContent = item.name[lang];
  const p = document.createElement("p");
  p.className = "price";
  p.textContent = item.price || t("price");
  box.append(h, p);
  el.append(img, box);
  return el;
}

function showCategory(i) {
  catIndex = i;
  const grid = $("#menu-grid");
  grid.replaceChildren();
  (i < 0 ? MENU.flatMap(c => c.items) : MENU[i].items).forEach((it, n) => grid.append(card(it, n)));
  $$("#menu-tabs button").forEach((b, n) => b.setAttribute("aria-selected", n - 1 === i));
}

function renderMenu() {
  const tabs = $("#menu-tabs");
  tabs.replaceChildren();
  [{ label: t("tabAll"), i: -1 }, ...MENU.map((c, i) => ({ label: c.category[lang], i }))].forEach(o => {
    const b = document.createElement("button");
    b.textContent = o.label;
    b.setAttribute("role", "tab");
    b.addEventListener("click", () => showCategory(o.i));
    tabs.append(b);
  });
  const chips = $("#about-chips");
  chips.replaceChildren();
  MENU.forEach(c => { const s = document.createElement("span"); s.className = "chip"; s.textContent = c.category[lang]; chips.append(s); });
  showCategory(catIndex);
  const pop = $("#popular-grid");
  pop.replaceChildren();
  MENU.flatMap(c => c.items).filter(i => i.popular).forEach((i, n) => pop.append(card(i, n)));
}

// Gallery with simple lightbox
GALLERY.forEach(g => {
  const img = document.createElement("img");
  img.src = `assets/${g.f}.svg`;
  img.loading = "lazy";
  img.dataset.f = g.f;
  img.addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "lightbox";
    const big = document.createElement("img");
    big.src = img.src;
    big.alt = img.alt;
    box.append(big);
    box.addEventListener("click", () => box.remove());
    document.body.append(box);
  });
  $("#gallery-grid").append(img);
});

// Apply language to the whole page (no reload)
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t("title");
  $("#meta-desc").content = t("desc");
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-alt]").forEach(el => el.alt = `${t(el.dataset.i18nAlt)} (${t("placeholder")})`);
  $$("#gallery-grid img").forEach(img => {
    const g = GALLERY.find(x => x.f === img.dataset.f);
    img.alt = `${g[lang]} (${t("placeholder")})`;
  });
  $("#rights").textContent = `© ${new Date().getFullYear()} CAFE ADDA. ${t("rights")}`;
  $(".nav-toggle").setAttribute("aria-label", t("openMenu"));
  $(".header-wa").setAttribute("aria-label", t("waBtn"));
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t("waMsg"))}`;
  $$("[data-whatsapp]").forEach(a => a.href = wa);
  $$("#lang-toggle span").forEach(s => s.classList.toggle("on", s.dataset.l === lang));
  renderMenu();
  try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
}

$("#lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "hi" : "en";
  applyLang();
});
applyLang();

// Mobile nav
const nav = $("#nav"), toggle = $(".nav-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", false);
}));
document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".lightbox").forEach(l => l.remove()); });

// Highlight current section in nav
const links = $$("#nav a");
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
links.forEach(l => { const s = $(l.getAttribute("href")); if (s) obs.observe(s); });

// Header shadow once the page scrolls
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
