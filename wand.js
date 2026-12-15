for (const film of document.querySelectorAll(".wand-film")) {
  const video = film.querySelector("video");
  const controls = film.querySelector(".wand-controls");
  const play = controls.querySelector("[data-play]");
  const sound = controls.querySelector("[data-sound]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = !("IntersectionObserver" in window);
  let wantsPlay = !reduced.matches;

  function updateButtons() {
    play.classList.toggle("active", !video.paused);
    play.setAttribute("aria-label", video.paused ? "Video abspielen" : "Video pausieren");
    sound.classList.toggle("active", !video.muted);
    sound.setAttribute("aria-label", video.muted ? "Ton einschalten" : "Ton ausschalten");
  }

  function syncPlayback() {
    if (wantsPlay && visible && !document.hidden) {
      video.play().catch(updateButtons);
    } else {
      video.pause();
    }
  }

  play.addEventListener("click", () => {
    wantsPlay = video.paused;
    syncPlayback();
  });
  sound.addEventListener("click", () => { video.muted = !video.muted; });
  reduced.addEventListener("change", () => {
    wantsPlay = !reduced.matches;
    syncPlayback();
  });
  for (const event of ["play", "pause", "volumechange"]) {
    video.addEventListener(event, updateButtons);
  }
  video.addEventListener("error", () => {
    controls.hidden = true;
    video.controls = true;
  });
  document.addEventListener("visibilitychange", syncPlayback);
  video.muted = true;
  video.controls = false;
  controls.hidden = false;
  updateButtons();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
  } else {
    syncPlayback();
  }
}
