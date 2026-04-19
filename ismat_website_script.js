// =======================

// =======================
const body = document.body;
const header = document.getElementById("header");

const langButtons = document.querySelectorAll(".lang-btn");
const contentBlocks = document.querySelectorAll(".lang-content");

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const menuOverlay = document.getElementById("menuOverlay");
const menuList = document.getElementById("menuList");

let currentLang = localStorage.getItem("ismat-lang") || "en";

// =======================

// =======================
const translations = {
  en: {
    home: "Home",
    about: "About Us",
    programs: "Programs",

    contact: "Contact Us",
  },
  fr: {
    home: "Accueil",
    about: "À Propos",
    programs: "Programmes",
    contact: "Contactez-nous",
  },
  ar: {
    home: "الرئيسية",
    about: "من نحن",
    programs: "البرامج",
    contact: "اتصل بنا",
  },
};

// =======================

// =======================
function switchLanguage(lang) {
  currentLang = lang;


  body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");


  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });


  contentBlocks.forEach((block) => {
    const isActive = block.dataset.lang === lang;
    block.classList.toggle("active", isActive);
    block.classList.toggle("hidden", !isActive);
  });


  updateMenu(lang);


  localStorage.setItem("ismat-lang", lang);
}

// =======================

// =======================
langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    switchLanguage(btn.dataset.lang);
  });
});

// =======================

// =======================
function updateMenu(lang) {
  const items = translations[lang];
  menuList.innerHTML = "";


  mobileMenu.classList.toggle("rtl", lang === "ar");

  Object.keys(items).forEach((key, index) => {
    const li = document.createElement("li");
    li.className = "mobile-menu-item";
    li.style.animationDelay = `${0.1 + index * 0.05}s`;

    const a = document.createElement("a");
    a.href = `#${key}`;
    a.className = "mobile-menu-link";
    a.textContent = items[key];

    li.appendChild(a);
    menuList.appendChild(li);
  });
}


menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  menuOverlay.classList.toggle("active");
});


menuOverlay.addEventListener("click", () => {
  menuToggle.classList.remove("active");
  mobileMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
});

// =======================

// =======================
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// =======================

// =======================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.getElementById(this.getAttribute("href").substring(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// =======================

// =======================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// =======================

// =======================
switchLanguage(currentLang);
