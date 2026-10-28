const destinationsContainer = document.getElementById(
"destinations-container"
);

async function loadDestinations() {
if (!destinationsContainer) {
console.log(
"destinations-container ushbu sahifada mavjud emas."
);
return;
}

destinationsContainer.innerHTML =
"<p>Yo'nalishlar yuklanmoqda...</p>";

try {
const response = await fetch(
"/api/destinations"
);

```
if (!response.ok) {
  throw new Error(
    "Server xatosi: " + response.status
  );
}

const destinations = await response.json();

if (!Array.isArray(destinations)) {
  throw new Error(
    "API javobi ro'yxat ko'rinishida emas."
  );
}

destinationsContainer.innerHTML = "";

if (destinations.length === 0) {
  destinationsContainer.textContent =
    "Hozircha yo'nalishlar mavjud emas.";
  return;
}

destinations.forEach(function (destination) {
  const card = document.createElement("article");
  card.className = "destination-card";

  const image = document.createElement("img");
  image.src = destination.imageUrl || "";
  image.alt = destination.name || "Sayohat yo'nalishi";
  image.loading = "lazy";

  image.onerror = function () {
    this.onerror = null;
    this.src =
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80";
  };

  const info = document.createElement("div");
  info.className = "destination-info";

  const country = document.createElement("p");
  country.className = "destination-country";
  country.textContent = destination.country || "";

  const title = document.createElement("h3");
  title.textContent = destination.name || "Nomsiz yo'nalish";

  const description = document.createElement("p");
  description.textContent =
    destination.description || "Tafsilotlar tez orada qo'shiladi.";

  const link = document.createElement("a");
  link.className = "primary-btn";
  link.href =
    "destination.html?id=" +
    encodeURIComponent(String(destination.id));

  link.textContent = "Batafsil";

  info.appendChild(country);
  info.appendChild(title);
  info.appendChild(description);
  info.appendChild(link);

  card.appendChild(image);
  card.appendChild(info);

  destinationsContainer.appendChild(card);
});
```

} catch (error) {
console.error(
"Yo'nalishlarni yuklashda xatolik:",
error
);

```
destinationsContainer.innerHTML = "";

const message = document.createElement("p");
message.className = "error-message";
message.textContent =
  "Yo'nalishlarni yuklab bo'lmadi. Backend server ishlayotganini tekshiring.";

destinationsContainer.appendChild(message);
```

}
}

loadDestinations();
