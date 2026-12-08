/* ===== Kay's Glassroots — script.js =====
   TO CUSTOMISE: edit the DATA section below. Nothing else needs touching.
   - image: path to your picture, e.g. "images/christmas/star.jpg" ("" = no picture yet)
   - color: fallback background colour used when image is empty
   Add / remove / reorder items freely. */

const LOGO = "images/logo.jpeg";

/* ---------------- DATA (edit me) ---------------- */

// "Discover" page — featured pieces
const DISCOVER = [
  { title: "Christmas", text: "Hand-cut, hand-soldered stained glass christmas items that catches winter light and scatters jewel tones across the room.", image: "", color: "#8f1d2c" },
  { title: "Diwali", text: "Glowing stained glass diyas and many more designed to carry the warmth of the festival of lights all year round.", image: "", color: "#c46a12" },
  { title: "Garden", text: "Leaves, petals and branches rendered in coloured glass for gardens, flower pots and outdoor spaces.", image: "", color: "#2f6b3a" },
  { title: "Birds", text: "Delicate birds frozen mid-flight, each piece cut and assembled by hand using the traditional copper-foil or lead method.", image: "", color: "#2b5d86" }
];

// The 5 catalogues shown in the Menu
const CATALOGS = {
  christmas: {
    name: "Christmas",
    items: [
      { title: "Angel", text: "A beautiful stained-glass angel ornament that adds a touch of elegance, warmth, and heavenly charm to your Christmas tree.", image: "images/christmas/angel.webp.webp", color: "#8f1d2c" },
      { title: "Tree Hat", text: "A charming Christmas tree ornament topped with a festive hat, bringing a playful touch of holiday cheer to your decorations.", image: "images/christmas/Tree2.webp.webp", color: "#6b1423" },
      { title: "Christmas Tree", text: "A classic Christmas tree ornament that brings festive charm, warmth, and timeless holiday spirit to your decorations.", image: "images/christmas/Tree1.webp.webp", color: "#2a5a35" },
      { title: "Christmas Bell", text: "A festive Christmas bell ornament that adds a touch of traditional charm and holiday cheer to your decorations.", image: "images/christmas/bell.webp.webp", color: "#c46a12"  }
    ]
  },
  diwali: {
    name: "Diwali",
    items: [
      { title: "Orange Diya", text: "A glowing stained glass diya, handcrafted for festive decor.", image: "images/diwali/Diya1.webp.webp", color: "#c46a12" },
      { title: "Green Jade Diya", text: "An elegant green jade diya that brings a touch of traditional beauty, prosperity, and festive warmth to your Diwali celebrations.", image: "images/diwali/Diya2.webp.webp", color: "#a3224f" },
      { title: "Color Combination Diyas", text: "Beautifully crafted diyas featuring vibrant colour combinations, adding a splash of colour, elegance, and festive charm to your Diwali celebrations.", image: "images/diwali/Diya3.webp.webp", color: "#d98a1c" },
      { title: "Tea Light Holder", text: "A vibrant orange tealight holder that adds a warm glow and a pop of colour to your festive décor.", image: "images/diwali/Tealight.webp.webp", color: "#2b5d86" }
    ]
  },
  birds: {
    name: "Birds",
    items: [
      { title: "Kingfisher", text: "A beautifully crafted kingfisher ornament that captures the bird’s vibrant colours and adds a touch of nature-inspired charm to any space.", image: "images/Birds/Bird3.webp.webp", color: "#1f6f8b" },
      { title: "3D Bird Blue", text: "A vibrant blue 3D bird ornament that adds a touch of colour, elegance, and nature-inspired beauty to any space.", image: "images/Birds/Bird1.webp.webp", color: "#1b5e5a" },
      { title: "3D Bird Yellow", text: "A vibrant yellow 3D bird ornament that adds a cheerful pop of colour and nature-inspired charm to any space.", image: "images/Birds/Bird2.webp.webp", color: "#7a5a3a" },
      { title: "Multi-Coloured Bird", text: "A beautifully detailed multicoloured 3D bird ornament that adds a vibrant splash of colour and artistic charm to any space.", image: "images/Birds/Bird4.webp.webp", color: "#8f1d2c" }
    ]
  },
  garden: {
    name: "Garden Series",
    items: [
      { title: "Sunflower", text: "A bold sunflower that brings sunshine indoors, even on grey days.", image: "images/Garden/Flower2.webp.webp", color: "#c99a10" },
      { title: "Red Beetle", text: "A vibrant red beetle ornament that adds a unique touch of colour, character, and nature-inspired charm to any space.", image: "images/Garden/Beetle.webp.webp", color: "#2f6b3a" },
      { title: "Mesmerizing Flower", text: "A beautifully layered purple flower that adds depth, elegance, and a touch of floral charm to any space.", image: "images/Garden/Flower1.webp.webp", color: "#7b3f8c" },
      { title: "Snail", text: "A delightful snail ornament featuring a detailed shell and natural form, bringing a touch of wildlife and garden-inspired charm to any space.", image: "images/Garden/Snail.webp.webp", color: "#2b5d86" },
      { title: "Spinner", text: "A vibrant spinning flower ornament that adds a playful touch of movement, colour, and floral beauty to any space.", image: "images/Garden/Spinner.webp.webp", color: "#2f6b3a" }
    ]
  },
  customization: {
    name: "Customization",
    items: [
      { title: "Cloud 9", text: "A beautifully crafted personalised bird ornament featuring birds in flight beneath a cloud, adding a unique and whimsical touch to any space.", image: "images/Custom/Birds.webp.webp", color: "#8f1d2c" },
      { title: "Rainbow Butterfly", text: "A dazzling rainbow butterfly ornament featuring a beautiful blend of colours, adding elegance, charm, and a graceful touch of nature to any space.", image: "images/Custom/Butterfly1.webp.webp", color: "#4a3a8a" },
      { title: "Mothra", text: "A divine yellow and purple butterfly ornament, beautifully blending graceful colours to bring an enchanting touch of elegance and natural beauty to any space.", image: "images/Custom/Butterfly2.webp.webp", color: "#2b5d86" },
      { title: "BOAB", text: ".", image: "images/Custom/BOAB.webp.webp", color: "#2f6b3a" }
    ]
  }
};

const ABOUT = [
  "Kaysglassroots is a passion project that brings back the majestic look of renaissance art into modern spaces. Stained glass work is a meticulous, old-world craft that's often misunderstood as glass painting, but it's so much more. It takes years of practice, passion, and love to master this medium.",
  "I'm the creative force behind Kaysglassroots, and art has always been my thing. From content writing to handmade crafts like rakhis, soft toys, batik painting, and water colours, I've explored it all. I studied Fine Arts from a top college in Delhi, but it was the masters of the past who inspired me to specialize in stained glass art. Now, I'm on a mission to bring this timeless beauty into homes, offices, and outdoor spaces."
];

/* ---------------- ENGINE (no need to edit) ---------------- */

const app = document.getElementById("app");
const bgs = [document.getElementById("bgA"), document.getElementById("bgB")];
let bgIndex = 0, currentBg = "";

// Smooth crossfade between blurred backgrounds
function setBg(image, color) {
  const key = image || color || LOGO;
  if (key === currentBg) return;
  currentBg = key;
  bgIndex = 1 - bgIndex;
  const next = bgs[bgIndex], prev = bgs[1 - bgIndex];
  next.style.backgroundImage = image ? `url("${image}")` : (color ? `linear-gradient(${color}, ${color})` : `url("${LOGO}")`);
  next.style.backgroundColor = color || "var(--brand-red)";
  next.classList.add("show");
  prev.classList.remove("show");
}

function screenHTML({ eyebrow, title, text, image, color, link, tag = "h2" }) {
  const cls = tag === "h1" ? "" : ' class="title"';
  return `
  <section class="screen" data-image="${image || ""}" data-color="${color || ""}">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    ${image ? `<img class="product-img" src="${image}" alt="${title}">` : ""}
    <${tag}${cls}>${title}</${tag}>
    ${text ? `<p class="desc">${text}</p>` : ""}
    ${link ? `<a class="btn" href="${link.href}">${link.label}</a>` : ""}
  </section>`;
}

const footerScreen = () => `
  <section class="screen" data-color="#8f1d2c">
    <p class="tagline">Kay's Glassroots</p>
    <p class="footer"><a href="#/">Home</a><a href="#/discover">Discover</a><a href="#/about">About Us</a><a href="mailto:kaysglassroots@gmail.com">Enquiry</a></p>
    <p class="footer" style="margin-top:22px">© ${new Date().getFullYear()} Kay's Glassroots</p>
  </section>`;

const routes = {
  home: () => `
    <section class="screen" data-image="${LOGO}">
      <p class="tagline">Stained glass, reborn.</p>
      <a class="btn btn-discover" href="#/discover">Discover</a>
    </section>`,

  discover: () =>
    `<section class="screen" data-image="${LOGO}">
       <p class="eyebrow">Kay's Glassroots</p>
       <h1>Discover our<br>Creations</h1>
       <p class="scroll-hint">Scroll</p>
     </section>` +
    DISCOVER.map((p) => screenHTML({ ...p, eyebrow: "Featured", link: { href: "#/menu", label: "Explore catalogues" } })).join("") +
    footerScreen(),

  catalog: (key) => {
    const c = CATALOGS[key];
    if (!c) return routes.home();
    return `<section class="screen" data-image="${LOGO}">
        <p class="eyebrow">Catalogue</p><h1>${c.name}</h1><p class="scroll-hint">Scroll</p>
      </section>` +
      c.items.map((p) => screenHTML({ ...p, eyebrow: c.name, link: { href: "#/enquiry", label: "Enquire" } })).join("") +
      footerScreen();
  },

  about: () => `
    <section class="screen" data-image="${LOGO}">
      <p class="eyebrow">The Artist</p>
      <h1>About Us</h1>
      <div class="about-text">${ABOUT.map((p) => `<p>${p}</p>`).join("")}</div>
    </section>`
};

let observer;
function render() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page, arg] = hash.split("/");
  if (page === "menu" || page === "enquiry") {
    if (!app.innerHTML.trim()) { app.innerHTML = routes.home(); setupObserver(); }
    closeAll(); openOverlay(page === "menu" ? "menuOverlay" : "enquiryOverlay"); return;
  }

  closeAll();
  const view = page === "discover" ? routes.discover()
             : page === "catalog" ? routes.catalog(arg)
             : page === "about" ? routes.about()
             : routes.home();
  app.innerHTML = view;
  app.scrollTop = 0;
  setupObserver();
}

function setupObserver() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        document.querySelectorAll(".screen.active").forEach((s) => s.classList.remove("active"));
        e.target.classList.add("active");
        setBg(e.target.dataset.image, e.target.dataset.color);
      }
    });
  }, { root: app, threshold: 0.55 });
  app.querySelectorAll(".screen").forEach((s) => observer.observe(s));
}

/* Overlays */
function openOverlay(id) { const o = document.getElementById(id); o.classList.add("open"); o.setAttribute("aria-hidden", "false"); }
function closeAll() { document.querySelectorAll(".overlay").forEach((o) => { o.classList.remove("open"); o.setAttribute("aria-hidden", "true"); }); }

document.getElementById("menuList").innerHTML =
  Object.entries(CATALOGS).map(([k, c]) => `<li><a href="#/catalog/${k}">${c.name}</a></li>`).join("");
document.getElementById("menuBtn").addEventListener("click", () => openOverlay("menuOverlay"));
document.getElementById("enquiryBtn").addEventListener("click", () => openOverlay("enquiryOverlay"));
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
document.querySelectorAll("[data-nav], .menu-list").forEach((el) => el.addEventListener("click", closeAll));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });

/* Slow, one-section-at-a-time wheel scrolling (Bovet-like delay) */
let locked = false;
const LOCK_MS = 1300; // increase for slower, decrease for faster
app.addEventListener("wheel", (e) => {
  e.preventDefault();
  if (locked || Math.abs(e.deltaY) < 8) return;
  const screens = [...app.querySelectorAll(".screen")];
  const i = screens.findIndex((s) => s.classList.contains("active"));
  const next = screens[Math.max(0, Math.min(screens.length - 1, i + (e.deltaY > 0 ? 1 : -1)))];
  if (!next) return;
  locked = true;
  next.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => (locked = false), LOCK_MS);
}, { passive: false });

window.addEventListener("hashchange", render);
render();
