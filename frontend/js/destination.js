const container = document.getElementById("destination-detail-container");
const params = new URLSearchParams(window.location.search);
const destinationId = params.get("id");

const imageFallbacks = {
  "Istanbul": "/images/hotel-istanbul.jpg",
  "Dubai": "/images/hotel-dubai.jpg",
  "Toshkent": "/images/hotel-tashkent.jpg",
  "Samarqand": "/images/hotel-samarkand.jpg",
  "Buxoro": "/images/bukhara.jpg",
  "Paris": "/images/paris.jpg"
};

async function loadDestination() {
  if (!container) return;

  try {
    const response = await fetch("/api/destinations");

    if (!response.ok) {
      throw new Error("Yo'nalishlar API bilan bog'lanib bo'lmadi.");
    }

    const destinations = await response.json();
    const destination = destinations.find(
      item => String(item.id) === String(destinationId)
    );

    if (!destination) {
      container.innerHTML = `
        <div class="destination-not-found">
          <h1>Yo'nalish topilmadi</h1>
          <p>Bunday yo'nalish mavjud emas.</p>
          <a class="secondary-btn" href="destinations.html">
            Yo'nalishlarga qaytish
          </a>
        </div>`;
      return;
    }

    const imageUrl = destination.imageUrl || "";
    const fallback = imageFallbacks[destination.name] || "";
    const safeName = String(destination.name || "Sayohat manzili");
    const safeCountry = String(destination.country || "");
    const safeDescription = String(
      destination.description ||
      "Bu yo'nalish haqida ma'lumot hozircha mavjud emas."
    );

    container.innerHTML = `
      <div class="destination-detail-image">
        <img
          id="destination-hero-image"
          src="${imageUrl}"
          alt="${safeName}"
          fetchpriority="high"
        >
      </div>

      <div class="destination-detail-content">
        <span class="destination-image-label">TRAVEL WORLD</span>
        <h1 class="destination-main-title">${safeName}</h1>
        <p class="destination-main-country">${safeCountry}</p>
        <p class="destination-country">${safeCountry}</p>
        <h2>${safeName}ga sayohat</h2>
        <p class="destination-description">${safeDescription}</p>

        <div class="destination-actions">
          <a class="primary-btn" href="tours.html">
            Turlarni ko'rish <span aria-hidden="true">→</span>
          </a>
          <a class="secondary-btn" href="destinations.html">
            Boshqa yo'nalishlar
          </a>
        </div>
      </div>
    `;

    const image = document.getElementById("destination-hero-image");

    image.addEventListener("error", function handleImageError() {
      image.removeEventListener("error", handleImageError);

      if (fallback && image.getAttribute("src") !== fallback) {
        image.src = fallback;
      } else {
        image.style.display = "none";
        image.parentElement.classList.add("destination-image-unavailable");
      }
    });

  } catch (error) {
    console.error("Yo'nalishni yuklash xatosi:", error);
    container.innerHTML = `
      <div class="destination-not-found">
        <h1>Ma'lumotlarni yuklab bo'lmadi</h1>
        <p>Backend ishlayotganini tekshirib, sahifani qayta oching.</p>
        <a class="secondary-btn" href="destinations.html">
          Yo'nalishlarga qaytish
        </a>
      </div>`;
  }
}

loadDestination();
