// --- Mobile menu toggle ---
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn?.addEventListener("click", () => {
  // const isHidden = mobileMenu.hasAttribute("hidden");
  // mobileMenu.toggleAttribute("hidden");
  mobileMenu.classList.add("mobile-menu");
  mobileMenu.classList.remove("mobile-menu-on");

  menuBtn.textContent = isHidden == true ? "✕" : "☰";
});

// Close mobile menu on link click
mobileMenu?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("mobile-menu");
    mobileMenu.classList.add("mobile-menu-on");
    // mobileMenu.setAttribute("hidden", "");
    menuBtn.textContent = "☰";
  })
);

// --- Scroll reveal animations ---
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// --- Filterable gallery ---
const chips = document.querySelectorAll(".chip");
const gallery = document.getElementById("gallery");
chips.forEach((ch) =>
  ch.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    ch.classList.add("active");
    const filter = ch.dataset.filter;
    gallery.querySelectorAll(".gallery-item").forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.style.display = show ? "" : "none";
    });
  })
);

// --- Lightbox with next/prev ---
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
const lbClose = document.getElementById("lbClose");
let currentIndex = 0;

function visibleItems() {
  return Array.from(document.querySelectorAll(".gallery-item")).filter(
    (it) => it.style.display !== "none"
  );
}
function openLightbox(index) {
  const items = visibleItems();
  if (!items.length) return;
  currentIndex = (index + items.length) % items.length;
  const card = items[currentIndex];
  const img = card.querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = card.dataset.title || img.alt || "";
  lb.classList.add("open");
  lb.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lb.classList.remove("open");
  lb.setAttribute("hidden", "");
  document.body.style.overflow = "";
}
function nav(delta) {
  openLightbox(currentIndex + delta);
}

gallery.querySelectorAll(".gallery-item").forEach((card, idx) => {
  card.addEventListener("click", () => {
    const items = visibleItems();
    // map original index to visible index
    const visibleIdx = items.indexOf(card);
    openLightbox(visibleIdx >= 0 ? visibleIdx : idx);
  });
});

lbPrev.addEventListener("click", () => nav(-1));
lbNext.addEventListener("click", () => nav(1));
lbClose.addEventListener("click", closeLightbox);
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (lb.classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nav(1);
    if (e.key === "ArrowLeft") nav(-1);
  }
});

// --- Year ---
document.getElementById("year").textContent = new Date().getFullYear();
