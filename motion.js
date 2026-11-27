const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const nativeScrollAnimations = CSS.supports("animation-timeline: view()");

if (!reducedMotion.matches && !nativeScrollAnimations && "IntersectionObserver" in window) {
  const reveals = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll("[data-reveal], .gallery figure")) {
    reveals.observe(element);
  }
}

const track = document.querySelector(".workflow-track");
const controls = document.querySelector("[data-carousel-controls]");

if (track && controls) {
  const previous = controls.querySelector("[data-carousel-back]");
  const next = controls.querySelector("[data-carousel-next]");

  function updateControls() {
    const remaining = track.scrollWidth - track.clientWidth;
    controls.hidden = remaining <= 2;
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= remaining - 2;
  }

  function moveByCard(direction) {
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    track.scrollBy({
      left: direction * step,
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  }

  previous.addEventListener("click", () => moveByCard(-1));
  next.addEventListener("click", () => moveByCard(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);
  updateControls();
}
