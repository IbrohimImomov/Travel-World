(() => {
  if (window.__travelWorldMusicLoaded) return;
  window.__travelWorldMusicLoaded = true;

  const audio = new Audio("/audio/travel-world.mp3");
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = Number(localStorage.getItem("twMusicVolume") || 0.35);
  audio.playsInline = true;

  const enabled = () => localStorage.getItem("twMusicEnabled") === "true";
  let restored = false;

  const player = document.createElement("div");
  player.className = "tw-music-player";
  player.innerHTML = `
    <button class="tw-music-toggle" type="button"
      aria-label="Musiqani yoqish" aria-pressed="false">
      <span class="tw-music-icon">♫</span>
      <span class="tw-music-label">Musiqani yoqish</span>
    </button>
    <label class="tw-music-volume">
      <span>Ovoz</span>
      <input type="range" min="0" max="1" step="0.05"
        value="${audio.volume}" aria-label="Ovoz balandligi">
    </label>
  `;

  document.body.appendChild(player);

  const toggle = player.querySelector(".tw-music-toggle");
  const label = player.querySelector(".tw-music-label");
  const volume = player.querySelector('input[type="range"]');

  function updateButton(playing) {
    toggle.classList.toggle("is-playing", playing);
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.setAttribute(
      "aria-label",
      playing ? "Musiqani pauza qilish" : "Musiqani yoqish"
    );
    label.textContent = playing ? "Musiqani pauza qilish" : "Musiqani yoqish";
  }

  function savePosition() {
    if (Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
      localStorage.setItem("twMusicTime", String(audio.currentTime));
    }
  }

  audio.addEventListener("loadedmetadata", () => {
    if (restored) return;
    restored = true;

    const saved = Number(localStorage.getItem("twMusicTime") || 0);
    if (saved > 0 && saved < audio.duration) {
      audio.currentTime = saved;
    }

    if (enabled()) {
      audio.play().then(() => updateButton(true))
        .catch(() => updateButton(false));
    }
  });

  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      localStorage.setItem("twMusicEnabled", "true");
      try {
        await audio.play();
        updateButton(true);
      } catch (error) {
        updateButton(false);
        console.warn("Musiqani ishga tushirib bo‘lmadi:", error);
      }
    } else {
      audio.pause();
      localStorage.setItem("twMusicEnabled", "false");
      savePosition();
      updateButton(false);
    }
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    localStorage.setItem("twMusicVolume", volume.value);
  });

  audio.addEventListener("play", () => updateButton(true));
  audio.addEventListener("pause", () => updateButton(false));

  window.addEventListener("pagehide", savePosition);
  window.addEventListener("beforeunload", savePosition);

  updateButton(false);
})();
