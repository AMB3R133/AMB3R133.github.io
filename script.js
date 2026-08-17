document.documentElement.classList.add("js");

const currentPage = (location.pathname.split("/").pop() || "index.html").replace(/\/$/, "") || "index.html";
document.querySelectorAll("nav a").forEach(function (link) {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

const revealEls = document.querySelectorAll("section, .card, .tl-item, .world-card, .g-item, .delicious-card");
revealEls.forEach(function (el) {
  if (!el.classList.contains("hero")) el.classList.add("reveal");
});
document.querySelectorAll(".card").forEach(function (el, i) {
  el.style.transitionDelay = (i % 3) * 0.09 + "s";
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach(function (el) {
    observer.observe(el);
  });
} else {
  revealEls.forEach(function (el) {
    el.classList.add("revealed");
  });
}

const toTop = document.createElement("button");
toTop.id = "to-top";
toTop.setAttribute("aria-label", "Back to top");
toTop.textContent = "↑";
document.body.appendChild(toTop);

window.addEventListener(
  "scroll",
  function () {
    toTop.classList.toggle("show", window.scrollY > 500);
  },
  { passive: true }
);

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const progress = document.createElement("div");
progress.id = "progress";
document.body.prepend(progress);

window.addEventListener(
  "scroll",
  function () {
    const html = document.documentElement;
    const max = html.scrollHeight - html.clientHeight;
    progress.style.width = (max > 0 ? (html.scrollTop / max) * 100 : 0) + "%";
  },
  { passive: true }
);

/* --- Burger facts --- */

const facts = [
  "The hamburger gets its name from Hamburg, Germany — not from ham!",
  "German immigrants brought 'Hamburg steak' — seasoned, minced beef — to the United States in the 1800s.",
  "In 1885, Charlie Nagreen sold a beef patty between two slices of bread at a fair in Wisconsin: one of the first claimed hamburgers.",
  "Louis's Lunch in New Haven, Connecticut, has been serving burgers since around 1900 — and still does today.",
  "The 1904 St. Louis World's Fair made the hamburger famous all across the United States.",
  "White Castle, opened in 1921 in Wichita, Kansas, was the very first hamburger fast-food chain — burgers cost just 5 cents.",
  "McDonald's began franchising in 1955, and today it has restaurants in more than 100 countries.",
  "Americans eat about 50 billion burgers every single year — that's more than 150 per person!",
  "The world's most expensive burger cost more than $5,000 — it was topped with gold flakes and caviar.",
  "July 28 is National Hamburger Day in the United States.",
  "A 'smash burger' gets its crispy, golden edges by pressing the patty hard against a hot pan.",
  "Today you can find burgers made from beef, chicken, fish, beans, mushrooms and even plants."
];

const factText = document.getElementById("fact-text");
const factBtn = document.getElementById("fact-btn");
const factCard = document.getElementById("fact-card");
let lastFact = -1;

function showFact() {
  let i;
  do {
    i = Math.floor(Math.random() * facts.length);
  } while (i === lastFact);
  lastFact = i;
  if (!factText || !factCard) return;
  factCard.classList.remove("fact-pop");
  void factCard.offsetWidth;
  factText.textContent = facts[i];
  factCard.classList.add("fact-pop");
}

if (factBtn) factBtn.addEventListener("click", showFact);

/* --- Build your burger --- */

const stack = document.getElementById("burger-stack");
const buildMsg = document.getElementById("build-msg");
const buildBtn = document.getElementById("build-btn");

const bunLabels = { classic: "Classic", brioche: "Brioche", wheat: "Whole Wheat" };
const pattyLabels = { beef: "beef", chicken: "chicken", veggie: "veggie" };
const cheeseLabels = { on: "with melted cheese", off: "with no cheese" };
const sauceLabels = { ketchup: "ketchup", mustard: "mustard", bbq: "barbecue sauce", none: "no sauce" };
const toppingLabels = { lettuce: "lettuce", tomato: "tomato", pickle: "pickles", onion: "onions" };

document.addEventListener("click", function (e) {
  const pill = e.target.closest(".opt");
  if (!pill) return;

  const group = pill.dataset.group;
  const value = pill.dataset.value;

  if (group === "topping") {
    pill.classList.toggle("picked");
    const layer = stack && stack.querySelector('.topping[data-topping="' + value + '"]');
    if (layer) layer.classList.toggle("on", pill.classList.contains("picked"));
  } else if (group === "bun") {
    stack.dataset.bun = value;
    document.querySelectorAll('.opt[data-group="bun"]').forEach(function (p) {
      p.classList.remove("picked");
    });
    pill.classList.add("picked");
  } else if (group === "patty") {
    stack.dataset.patty = value;
    document.querySelectorAll('.opt[data-group="patty"]').forEach(function (p) {
      p.classList.remove("picked");
    });
    pill.classList.add("picked");
  } else if (group === "cheese") {
    stack.dataset.cheese = value;
    document.querySelectorAll('.opt[data-group="cheese"]').forEach(function (p) {
      p.classList.remove("picked");
    });
    pill.classList.add("picked");
  } else if (group === "sauce") {
    stack.dataset.sauce = value;
    document.querySelectorAll('.opt[data-group="sauce"]').forEach(function (p) {
      p.classList.remove("picked");
    });
    pill.classList.add("picked");
  }
});

if (buildBtn && stack) {
  buildBtn.addEventListener("click", function () {
    const picked = document.querySelectorAll(".opt.picked");
    if (picked.length === 0) {
      if (buildMsg) buildMsg.textContent = "Choose at least one ingredient first! 🧀";
      stack.classList.remove("built");
      void stack.offsetWidth;
      stack.classList.add("built");
      return;
    }

    stack.classList.remove("built");
    void stack.offsetWidth;
    stack.classList.add("built");

    const bun = stack.dataset.bun || "classic";
    const patty = stack.dataset.patty || "beef";
    const cheese = stack.dataset.cheese || "on";
    const sauce = stack.dataset.sauce || "ketchup";
    const toppings = document.querySelectorAll(".topping.on");
    const topList = Array.prototype.map.call(toppings, function (t) {
      return toppingLabels[t.dataset.topping] || t.dataset.topping;
    });

    let msg = "Your " + pattyLabels[patty] + " burger on a " + bunLabels[bun] + " bun, " + cheeseLabels[cheese];
    if (topList.length) msg += ", with " + topList.join(", ");
    msg += ", and " + sauceLabels[sauce] + ". Bon appetit! 🍔";

    if (buildMsg) buildMsg.textContent = msg;
  });
}

/* --- Gallery lightbox --- */

const galleryItems = document.querySelectorAll(".g-item");

function openLightbox(src, alt) {
  let overlay = document.getElementById("lightbox");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "lightbox";
    overlay.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
      '<figure class="lb-body"><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(overlay);
    overlay.addEventListener("click", closeLightbox);
    overlay.querySelector(".lb-close").addEventListener("click", closeLightbox);
  }
  const img = overlay.querySelector("img");
  img.src = src;
  img.alt = alt;
  overlay.querySelector("figcaption").textContent = alt;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const overlay = document.getElementById("lightbox");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

galleryItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const img = item.querySelector("img");
    if (img) openLightbox(img.getAttribute("src"), img.getAttribute("alt") || "");
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeLightbox();
});

/* --- Ingredient diagram highlight --- */

const ingredientBtns = document.querySelectorAll(".ingredient-list button");
const diagramLayers = document.querySelectorAll(".diagram-stack .d-layer");

function setDiagramPart(part) {
  diagramLayers.forEach(function (layer) {
    layer.classList.toggle("hit", part !== null && layer.dataset.part === part);
  });
}

ingredientBtns.forEach(function (btn) {
  btn.addEventListener("mouseenter", function () {
    setDiagramPart(btn.dataset.part);
  });
  btn.addEventListener("mouseleave", function () {
    setDiagramPart(null);
  });
  btn.addEventListener("focus", function () {
    setDiagramPart(btn.dataset.part);
  });
  btn.addEventListener("blur", function () {
    setDiagramPart(null);
  });
  btn.addEventListener("click", function () {
    const was = btn.classList.contains("picked");
    ingredientBtns.forEach(function (b) {
      b.classList.remove("picked");
    });
    btn.classList.toggle("picked", !was);
    setDiagramPart(was ? null : btn.dataset.part);
  });
});
