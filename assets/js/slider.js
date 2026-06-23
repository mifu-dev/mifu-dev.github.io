const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const slider    = document.getElementById("appSlider");
const originals = Array.from(document.querySelectorAll(".app-card"));
const dots      = Array.from(document.querySelectorAll(".dot"));
const prevBtn   = document.getElementById("prevBtn");
const nextBtn   = document.getElementById("nextBtn");

const N = originals.length;
let currentSlot = N; // Startposition: erster echter Card
let jumping = false;

// Struktur: [Klone 0..N-1] [Originale 0..N-1] [Klone 0..N-1]
(function setupClones() {
  const before = document.createDocumentFragment();
  const after  = document.createDocumentFragment();
  originals.forEach(c => {
    const b = c.cloneNode(true);
    b.setAttribute("aria-hidden", "true");
    b.classList.add("clone");
    before.appendChild(b);

    const a = c.cloneNode(true);
    a.setAttribute("aria-hidden", "true");
    a.classList.add("clone");
    after.appendChild(a);
  });
  slider.prepend(before);
  slider.appendChild(after);
})();

const allCards = Array.from(slider.querySelectorAll(".app-card"));

function sliderCenter() { return slider.offsetWidth / 2; }

function scrollToSlot(slot, behavior) {
  const card = allCards[slot];
  if (!card) return;
  slider.scrollTo({
    left: card.offsetLeft + card.offsetWidth / 2 - sliderCenter(),
    behavior: (prefersReducedMotion || behavior === "instant") ? "instant" : "smooth"
  });
}

function realIndex(slot) {
  return ((slot % N) + N) % N;
}

function updateUI(ri) {
  allCards.forEach((c, i) => c.classList.toggle("active", realIndex(i) === ri));
  dots.forEach((d, i) => d.classList.toggle("active", i === ri));
}

function jumpToReal() {
  const ri = realIndex(currentSlot);
  const realSlot = N + ri;
  if (currentSlot !== realSlot) {
    jumping = true;
    currentSlot = realSlot;
    scrollToSlot(realSlot, "instant");
    setTimeout(() => { jumping = false; }, 50);
  }
}

function goTo(delta) {
  if (jumping) return;
  currentSlot += delta;
  updateUI(realIndex(currentSlot));
  scrollToSlot(currentSlot, "smooth");

  if (currentSlot < N || currentSlot >= N * 2) {
    setTimeout(jumpToReal, 420);
  }
}

// Pfeiltasten
if (prevBtn) prevBtn.addEventListener("click", () => goTo(-1));
if (nextBtn) nextBtn.addEventListener("click", () => goTo(+1));

// Dots
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    if (jumping) return;
    currentSlot = N + i;
    updateUI(i);
    scrollToSlot(currentSlot, "smooth");
  });
});

// Drag/Touch: nach Scroll-Ende nächste zentrierte Card erkennen
let scrollTimer;
slider.addEventListener("scroll", () => {
  if (jumping) return;
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const center = slider.scrollLeft + sliderCenter();
    let closest = 0, minDist = Infinity;
    allCards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    currentSlot = closest;
    updateUI(realIndex(closest));
    if (closest < N || closest >= N * 2) {
      setTimeout(jumpToReal, 50);
    }
  }, 150);
});

// Resize
window.addEventListener("resize", () => scrollToSlot(currentSlot, "instant"));

// Init
window.addEventListener("load", () => {
  scrollToSlot(N, "instant");
  updateUI(0);
});
