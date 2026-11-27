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

  for (const element of document.querySelectorAll("[data-reveal]")) reveals.observe(element);
}
