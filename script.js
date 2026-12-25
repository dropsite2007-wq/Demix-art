const header = document.getElementById("header");
const prog = document.getElementById("scrollProgress");
const heroMedia = document.getElementById("heroMedia");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 40);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  prog.style.width = `${(y / h) * 100}%`;
  if (y < window.innerHeight) {
    heroMedia.style.transform = `translateY(${y * 0.16}px) scale(1.04)`;
  }
});

const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// Counters
document.querySelectorAll(".counter").forEach((el) => {
  const target = +el.dataset.target;
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 35));
  const t = setInterval(() => {
    cur += step;
    if (cur >= target) { cur = target; clearInterval(t); }
    el.textContent = cur;
  }, 30);
});

// Filters
document.querySelectorAll(".f-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".f-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    document.querySelectorAll(".bento-card").forEach((c) => {
      c.classList.toggle("hide", cat !== "all" && c.dataset.cat !== cat);
    });
  });
});

// Modal
const modal = document.getElementById("projModal");
document.querySelectorAll(".bento-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.getElementById("mMeta").textContent = card.dataset.meta;
    document.getElementById("mTitle").textContent = card.dataset.title;
    document.getElementById("mDesc").textContent = card.dataset.desc;
    modal.classList.add("open");
  });
});
document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
document.getElementById("mCta").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// Estimator
let weeksFactor = 0.06;
const areaRange = document.getElementById("areaRange");
const areaVal = document.getElementById("areaVal");
const estTime = document.getElementById("estTime");
function updateEst() {
  const area = +areaRange.value;
  areaVal.textContent = area;
  const minW = Math.max(3, Math.round(area * weeksFactor));
  estTime.textContent = `${minW} – ${minW + 2} săptămâni`;
}
document.querySelectorAll(".t-btn").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".t-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    weeksFactor = +b.dataset.weeks;
    updateEst();
  });
});
areaRange.addEventListener("input", updateEst);
updateEst();

// Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const srv = document.getElementById("cService").value;
  document.getElementById("formMsg").textContent =
    `Mulțumim, ${name}! Cererea pentru „${srv}” a fost înregistrată. Te contactăm în scurt timp.`;
  e.target.reset();
});

// === TUR 3D PE SCROLL ===
const tourSection = document.getElementById("tur-tropicana");
if (tourSection) {
  const slides = Array.from(document.querySelectorAll(".tour-slide"));
  const tTitle = document.getElementById("tourTitle");
  const tDesc = document.getElementById("tourDesc");
  const tStep = document.getElementById("tourStep");
  const tBar = document.getElementById("tourBar");

  window.addEventListener("scroll", () => {
    const rect = tourSection.getBoundingClientRect();
    const total = tourSection.offsetHeight - window.innerHeight;
    if (total <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / total));
    tBar.style.width = `${progress * 100}%`;

    const count = slides.length;
    const raw = progress * (count - 0.001);
    const activeIdx = Math.floor(raw);
    const localP = raw - activeIdx; // 0..1 in cadrul curent

    slides.forEach((s, i) => {
      if (i === activeIdx) {
        s.style.opacity = 1;
        s.style.transform = `scale(${1 + localP * 0.14})`;
      } else if (i === activeIdx + 1) {
        const fade = Math.max(0, (localP - 0.55) / 0.45);
        s.style.opacity = fade;
        s.style.transform = `scale(${1 + fade * 0.03})`;
      } else {
        s.style.opacity = 0;
        s.style.transform = "scale(1)";
      }
    });

    const cur = slides[activeIdx];
    tTitle.textContent = cur.dataset.title;
    tDesc.textContent = cur.dataset.desc;
    tStep.textContent = `${activeIdx + 1} / ${count}`;
  });
}

// === TUR CINEMATIC SCROLL ===
const cineTour = document.getElementById("tur-tropicana");
if (cineTour) {
  const imgs = Array.from(cineTour.querySelectorAll(".cine-img"));
  const cNum = document.getElementById("cineNum");
  const cTitle = document.getElementById("cineTitle");
  const cDesc = document.getElementById("cineDesc");
  const cFill = document.getElementById("cineFill");

  window.addEventListener("scroll", () => {
    const rect = cineTour.getBoundingClientRect();
    const total = cineTour.offsetHeight - window.innerHeight;
    if (total <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / total));
    cFill.style.width = `${progress * 100}%`;

    const count = imgs.length;
    const raw = progress * (count - 0.001);
    const active = Math.floor(raw);
    const localP = raw - active;

    imgs.forEach((img, i) => {
      if (i === active) {
        img.style.opacity = 1;
        img.style.transform = `scale(${1.02 + localP * 0.1})`;
      } else if (i === active + 1) {
        const fade = Math.max(0, (localP - 0.6) / 0.4);
        img.style.opacity = fade;
        img.style.transform = `scale(${1.06 - fade * 0.04})`;
      } else {
        img.style.opacity = 0;
        img.style.transform = "scale(1.06)";
      }
    });

    const cur = imgs[active];
    cNum.textContent = cur.dataset.num;
    cTitle.textContent = cur.dataset.title;
    cDesc.textContent = cur.dataset.desc;
  });
}




