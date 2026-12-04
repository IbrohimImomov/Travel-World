const container = document.getElementById("destination-detail-container");
const params = new URLSearchParams(window.location.search);
const destinationId = params.get("id");

const imageFallbacks = {
  "Istanbul": "/images/optimized/cards/city-istanbul.webp",
  "Dubai": "/images/optimized/cards/city-dubai.webp",
  "Toshkent": "/images/optimized/cards/city-tashkent.webp",
  "Samarqand": "/images/optimized/cards/city-samarkand.webp",
  "Buxoro": "/images/optimized/cards/bukhara.webp",
  "Paris": "/images/optimized/cards/paris.webp"
};

const destinationTranslations = {
  "Toshkent": {
    name: "destCityTashkent",
    country: "destCountryUzbekistan",
    description: "destDescTashkent"
  },
  "Samarqand": {
    name: "destCitySamarkand",
    country: "destCountryUzbekistan",
    description: "destDescSamarkand"
  },
  "Buxoro": {
    name: "destCityBukhara",
    country: "destCountryUzbekistan",
    description: "destDescBukhara"
  },
  "Istanbul": {
    name: "destCityIstanbul",
    country: "destCountryTurkey",
    description: "destDescIstanbul"
  },
  "Dubai": {
    name: "destCityDubai",
    country: "destCountryUAE",
    description: "destDescDubai"
  },
  "Paris": {
    name: "destCityParis",
    country: "destCountryFrance",
    description: "destDescParis"
  }
};

let currentDestination = null;

function translate(key, fallback) {
  return window.TravelWorldI18n
    ? window.TravelWorldI18n.t(key)
    : fallback;
}

function renderDestination() {
  if (!container || !currentDestination) return;

  const destination = currentDestination;
  const safeName = String(destination.name || "Sayohat manzili");
  const safeCountry = String(destination.country || "");
  const safeDescription = String(
    destination.description ||
    "Bu yo'nalish haqida ma'lumot hozircha mavjud emas."
  );

  const keys = destinationTranslations[safeName] || {};
  const language = window.TravelWorldI18n
    ? window.TravelWorldI18n.getLanguage()
    : "uz";

  const cityName = translate(keys.name, safeName);
  const countryName = translate(keys.country, safeCountry);
  const description = translate(keys.description, safeDescription);

  let travelTitle;

  if (language === "ru") {
    travelTitle = `Путешествие в ${cityName}`;
  } else if (language === "en") {
    travelTitle = `Travel to ${cityName}`;
  } else {
    travelTitle = `${cityName}ga sayohat`;
  }

  const imageUrl =
    imageFallbacks[safeName] ||
    destination.imageUrl ||
    "/images/optimized/cards/destinations-page.webp";

  const fallback = "/images/optimized/cards/destinations-page.webp";

  container.innerHTML = `
    <div class="destination-detail-image">
      <img
        id="destination-hero-image"
        src="${imageUrl}"
        alt="${cityName}"
        fetchpriority="high"
        decoding="async"
      >
      <div class="destination-image-overlay">
        <span class="destination-image-label">TRAVEL WORLD</span>
        <h1 class="destination-main-title">${cityName}</h1>
        <p class="destination-main-country">${countryName}</p>
      </div>
    </div>

    <div class="destination-detail-content">
      <h2>${travelTitle}</h2>
      <p class="destination-description">${description}</p>

      <div class="destination-actions">
        <a class="primary-btn" href="tours.html">
          ${translate("destinationViewTours", "Turlarni ko‘rish")}
          <span aria-hidden="true">→</span>
        </a>
        <a class="secondary-btn" href="destinations.html">
          ${translate("destinationOtherDestinations", "Boshqa yo‘nalishlar")}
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
}

async function loadDestination() {
  if (!container) return;

  try {
    const response = await fetch("/api/destinations");

    if (!response.ok) {
      throw new Error("Destinations API error");
    }

    const destinations = await response.json();

    currentDestination = destinations.find(
      item => String(item.id) === String(destinationId)
    );

    if (!currentDestination) {
      container.innerHTML = `
        <div class="destination-not-found">
          <h1>${translate("destinationNotFoundTitle", "Yo‘nalish topilmadi")}</h1>
          <p>${translate("destinationNotFoundText", "Bunday yo‘nalish mavjud emas.")}</p>
          <a class="secondary-btn" href="destinations.html">
            ${translate("destinationBack", "Yo‘nalishlarga qaytish")}
          </a>
        </div>`;
      return;
    }

    renderDestination();

  } catch (error) {
    console.error("Destination loading error:", error);

    container.innerHTML = `
      <div class="destination-not-found">
        <h1>${translate("destinationLoadErrorTitle", "Ma’lumotlarni yuklab bo‘lmadi")}</h1>
        <p>${translate("destinationLoadErrorText", "Backend ishlayotganini tekshiring.")}</p>
        <a class="secondary-btn" href="destinations.html">
          ${translate("destinationBack", "Yo‘nalishlarga qaytish")}
        </a>
      </div>`;
  }
}

window.addEventListener("travelWorldLanguageChanged", renderDestination);

loadDestination();
