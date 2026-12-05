document.addEventListener("DOMContentLoaded", async () => {
    const API_URL = "/api";
    const DEFAULT_IMAGE = "images/destination.jpg";
    const grids = document.querySelectorAll(".hotel-grid");

    function t(key) {
        return window.TravelWorldI18n
            ? window.TravelWorldI18n.t(key)
            : key;
    }

    function currentLanguage() {
        return window.TravelWorldI18n
            ? window.TravelWorldI18n.getLanguage()
            : "uz";
    }

    function normalize(value) {
        return String(value || "").trim().toLocaleLowerCase();
    }

    // Har bir mehmonxona uchun alohida rasm
    const HOTEL_IMAGE_OVERRIDES = {
        "hilton tashkent city": "optimized/cards/hilton-tashkent-city-new.webp",
        "hyatt regency tashkent": "optimized/cards/hyatt-regency-tashkent.webp",

        "hotel uzbekistan": "optimized/performance/hotels/hotel-tashkent.webp",
        "international hotel tashkent": "optimized/performance/hotels/international-hotel.webp",
        "grand samarkand hotel": "optimized/performance/hotels/grand-samarkand.webp",
        "hilton samarkand regency": "optimized/performance/hotels/hilton-samarkand.webp",
        "mercure bukhara old town": "optimized/performance/hotels/mercure-bukhara.webp",
        "hotel amir plaza": "optimized/performance/hotels/amir-plaza.webp",
        "swissôtel the bosphorus": "optimized/performance/hotels/swissotel-bosphorus.webp",
        "four seasons hotel istanbul": "optimized/performance/hotels/four-seasons-bosphorus.webp",
        "atlantis the palm": "optimized/performance/hotels/atlantis-the-palm.webp",
        "jumeirah beach hotel": "optimized/performance/hotels/jumeirah-beach-hotel.webp",
        "pullman paris tour eiffel": "optimized/performance/hotels/pullman-paris.webp",
        "novotel paris centre tour eiffel": "optimized/performance/hotels/novotel-paris.webp"
    };

    function formatPrice(price) {
        const amount = Number(price);

        if (!Number.isFinite(amount) || amount <= 0) {
            return t("checkPrice");
        }

        const language = currentLanguage();
        const locale = language === "ru" ? "ru-RU"
            : language === "en" ? "en-US" : "uz-UZ";
        const currency = language === "en" ? "UZS / night"
            : language === "ru" ? "сум / ночь" : "so‘m / tun";

        return `${amount.toLocaleString(locale)} ${currency}`;
    }

    function formatDate(dateString) {
        if (!dateString) return "—";

        const date = new Date(`${dateString}T00:00:00`);
        return date.toLocaleDateString("uz-UZ");
    }

    function getLocalDate() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function getImagePath(imageUrl) {
        if (!imageUrl) return DEFAULT_IMAGE;

        if (/^https?:\/\//i.test(imageUrl)) {
            return imageUrl;
        }

        return imageUrl.replace(/^\/+/, "");
    }

    // Mehmonxona nomiga qarab rasmni tanlash
    function getHotelImagePath(hotel) {
        const hotelName = normalize(hotel.name);

        const overrideImage = HOTEL_IMAGE_OVERRIDES[hotelName];

        // Override rasmlarini ham /images/ papkasidan olish
        const selectedImage = overrideImage
            ? `/images/${overrideImage}`
            : hotel.imageUrl;

        const imagePath = selectedImage
            ? getImagePath(selectedImage)
            : DEFAULT_IMAGE;

        const imageUrl = new URL(imagePath, window.location.origin);

        // Brauzer eski rasmni keshdan olmasligi uchun
        imageUrl.searchParams.set("v", "20261130-hilton-day");

        return imageUrl.href;
    }

    // Bron oynasi dizayni
    const modalStyles = document.createElement("style");

    modalStyles.textContent = `
        .tw-booking-overlay {
            position: fixed;
            inset: 0;
            z-index: 99999;
            display: none;
            align-items: flex-start;
            justify-content: center;
            padding: 18px;
            background: rgba(0, 0, 0, 0.68);
            overflow-y: auto;
        }

        .tw-booking-overlay.tw-active {
            display: flex;
        }

        .tw-booking-modal {
            position: relative;
            width: 100%;
            max-width: 480px;
            max-height: calc(100vh - 36px);
            overflow-y: auto;
            box-sizing: border-box;
            margin: auto 0;
            padding: 28px;
            border-radius: 18px;
            background: #fff;
            color: #222;
            box-shadow: 0 15px 55px rgba(0, 0, 0, 0.25);
        }

        .tw-booking-modal h2 {
            margin: 0 32px 8px 0;
            font-size: 25px;
        }

        .tw-booking-modal .tw-subtitle {
            margin: 0 0 20px;
            color: #666;
            line-height: 1.5;
        }

        .tw-booking-close {
            position: absolute;
            top: 12px;
            right: 15px;
            border: 0;
            background: transparent;
            font-size: 30px;
            cursor: pointer;
            color: #444;
        }

        .tw-booking-modal label {
            display: block;
            margin: 13px 0 6px;
            font-weight: 600;
        }

        .tw-booking-modal input,
        .tw-booking-modal select {
            box-sizing: border-box;
            width: 100%;
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 8px;
            font-size: 15px;
            background: #fff;
            color: #222;
        }

        .tw-room-details {
            margin: 10px 0 16px;
            padding: 12px;
            border: 1px solid #dce5ef;
            border-radius: 10px;
            background: #f7faff;
            color: #34495e;
            line-height: 1.5;
            overflow-wrap: anywhere;
        }

        .tw-room-details p {
            margin: 5px 0;
        }

        .tw-room-image {
            display: block;
            width: 100%;
            max-height: 260px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 12px;
        }

        .tw-booking-modal form > input,
        .tw-booking-modal form > select {
            box-sizing: border-box;
            width: 100%;
            margin: 6px 0 14px;
            padding: 11px 12px;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            font: inherit;
        }

        .tw-booking-modal form > label {
            display: block;
            margin-top: 10px;
            font-weight: 600;
        }

        .tw-booking-hint {
            display: block;
            margin: -7px 0 12px;
            color: #64748b;
            line-height: 1.4;
        }

        .tw-booking-total {
            margin: 18px 0;
            padding: 14px;
            border-radius: 10px;
            background: #f2f7ff;
        }

        .tw-booking-total strong {
            display: block;
            margin-top: 5px;
            color: #1261a0;
            font-size: 21px;
            white-space: pre-line;
        }

        .tw-booking-submit {
            width: 100%;
            padding: 14px;
            border: 0;
            border-radius: 9px;
            background: #1261a0;
            color: white;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
        }

        .tw-booking-submit:disabled {
            opacity: 0.6;
            cursor: wait;
        }

        .tw-booking-message {
            margin-top: 12px;
            line-height: 1.5;
            color: #b42318;
        }

        .tw-hotel-actions {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 12px;
        }

        .tw-book-now {
            border: 0;
            cursor: pointer;
            font: inherit;
        }

        @media (max-width: 480px) {
            .tw-booking-modal {
                padding: 22px 18px;
            }
        }
    `;

    document.head.appendChild(modalStyles);

    // Bron oynasini yaratish
    const overlay = document.createElement("div");
    overlay.className = "tw-booking-overlay";

    overlay.innerHTML = `
        <div class="tw-booking-modal" role="dialog"
             aria-modal="true" aria-labelledby="tw-booking-title">

            <button type="button" class="tw-booking-close"
                    aria-label="Yopish" data-i18n-aria-label="close">&times;</button>

            <h2 id="tw-booking-title" data-i18n="bookingTitle">Mehmonxonani bron qilish</h2>
            <p class="tw-subtitle" id="tw-hotel-name"></p>

            <form id="tw-booking-form">
                <label for="tw-customer-first-name" data-i18n="customerFirstName">Ism</label>
                <input type="text" id="tw-customer-first-name"
                       name="customerFirstName" autocomplete="given-name" required>

                <label for="tw-customer-last-name" data-i18n="customerLastName">Familiya</label>
                <input type="text" id="tw-customer-last-name"
                       name="customerLastName" autocomplete="family-name" required>

                <label for="tw-customer-email" data-i18n="customerEmail">Email manzili</label>
                <input type="email" id="tw-customer-email"
                       name="customerEmail" autocomplete="email" required>

                <label for="tw-customer-photo" data-i18n="customerPhoto">Shaxsni tasdiqlovchi surat</label>
                <input type="file" id="tw-customer-photo" name="customerPhoto"
                       accept="image/jpeg,image/png,image/webp" required>
                <small class="tw-booking-hint" data-i18n="customerPhotoHint">
                    JPEG, PNG yoki WebP. Maksimal hajm: 5 MB.
                </small>

                <label for="tw-room" data-i18n="roomSelection">Xona turini tanlang</label>
                <select id="tw-room" name="roomId" required>
                    <option value="">Xonani tanlang</option>
                </select>
                <div id="tw-room-details" class="tw-room-details" aria-live="polite"></div>

                <label for="tw-start-date" data-i18n="arrivalDate">Kelish sanasi</label>
                <input type="date" id="tw-start-date"
                       name="startDate" required>

                <label for="tw-end-date" data-i18n="departureDate">Ketish sanasi</label>
                <input type="date" id="tw-end-date"
                       name="endDate" required>

                <label for="tw-people" data-i18n="guestCount">Mehmonlar soni</label>
                <select id="tw-people" name="people" required>
                    <option value="1">1 kishi</option>
                    <option value="2">2 kishi</option>
                    <option value="3">3 kishi</option>
                    <option value="4">4 kishi</option>
                    <option value="5">5 kishi</option>
                    <option value="6">6 kishi</option>
                    <option value="7">7 kishi</option>
                    <option value="8">8 kishi</option>
                    <option value="9">9 kishi</option>
                    <option value="10">10 kishi</option>
                    <option value="11">11 kishi</option>
                    <option value="12">12 kishi</option>
                    <option value="13">13 kishi</option>
                    <option value="14">14 kishi</option>
                    <option value="15">15 kishi</option>
                    <option value="16">16 kishi</option>
                    <option value="17">17 kishi</option>
                    <option value="18">18 kishi</option>
                    <option value="19">19 kishi</option>
                    <option value="20">20 kishi</option>
                </select>

                <div class="tw-booking-total">
                    <span data-i18n="estimatedTotal">Taxminiy umumiy narx:</span>
                    <strong id="tw-total-price" data-i18n="selectDates">Sanalarni tanlang</strong>
                    <small id="tw-night-count"></small>
                </div>

                <button type="submit" class="tw-booking-submit" data-i18n="confirmBooking">
                    Bronni tasdiqlash
                </button>

                <p class="tw-booking-message" id="tw-booking-message"
                   role="status"></p>
            </form>
        </div>
    `;

    document.body.appendChild(overlay);

    const bookingForm = overlay.querySelector("#tw-booking-form");
    const startInput = overlay.querySelector("#tw-start-date");
    const endInput = overlay.querySelector("#tw-end-date");
    const peopleInput = overlay.querySelector("#tw-people");
    const roomInput = overlay.querySelector("#tw-room");
    const roomDetails = overlay.querySelector("#tw-room-details");
    const totalPrice = overlay.querySelector("#tw-total-price");
    const nightCount = overlay.querySelector("#tw-night-count");
    const message = overlay.querySelector("#tw-booking-message");
    const submitButton = overlay.querySelector(".tw-booking-submit");

    let selectedHotel = null;
    let selectedRoom = null;

    function localizedRoomValue(room, field) {
        const suffix = currentLanguage() === "ru" ? "Ru"
            : currentLanguage() === "en" ? "En" : "Uz";

        return room[`${field}${suffix}`] ||
            room[`${field}En`] ||
            room[`${field}Uz`] ||
            "";
    }

    function renderRoomDetails() {
        roomDetails.replaceChildren();

        if (!selectedRoom) return;

        if (selectedRoom.imageUrl) {
            const roomImage = document.createElement("img");
            roomImage.className = "tw-room-image";

            const imageUrl = new URL(
                selectedRoom.imageUrl,
                window.location.origin
            );

            imageUrl.searchParams.set("v", "20261125");

            roomImage.src = imageUrl.href;
            roomImage.alt =
                localizedRoomValue(selectedRoom, "name") || "Hotel room";
            roomImage.loading = "lazy";

            roomDetails.appendChild(roomImage);
        }

        const description = document.createElement("p");
        description.textContent =
            localizedRoomValue(selectedRoom, "description");

        const bed = document.createElement("p");
        bed.textContent =
            `${t("roomBedType")}: ${localizedRoomValue(selectedRoom, "bedType")}`;

        const capacity = document.createElement("p");
        capacity.textContent =
            `${t("roomCapacity")}: ${selectedRoom.capacity}`;

        const area = document.createElement("p");
        area.textContent =
            `${t("roomArea")}: ${selectedRoom.sizeSqm || "—"} m²`;

        const amenitiesTitle = document.createElement("strong");
        amenitiesTitle.textContent = t("roomAmenities");

        const amenities = document.createElement("p");

        const suffix = currentLanguage() === "ru" ? "Ru"
            : currentLanguage() === "en" ? "En" : "Uz";

        const list = selectedRoom[`amenities${suffix}`] || [];

        amenities.textContent =
            Array.isArray(list) ? list.join(" • ") : "";

        roomDetails.append(
            description,
            bed,
            capacity,
            area,
            amenitiesTitle,
            amenities
        );
    }

    function renderRoomOptions() {
        const previousId = selectedRoom?.id || Number(roomInput.value);
        const rooms = Array.isArray(selectedHotel?.rooms)
            ? selectedHotel.rooms
            : [];

        roomInput.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = t("selectRoomPlaceholder");

        roomInput.appendChild(placeholder);

        rooms.forEach((room) => {
            const option = document.createElement("option");
            option.value = String(room.id);

            option.textContent =
                `${localizedRoomValue(room, "name")} — ${formatPrice(room.pricePerNight)}`;

            roomInput.appendChild(option);
        });

        const chosen =
            rooms.find((room) => room.id === previousId) ||
            rooms[0] ||
            null;

        roomInput.value = chosen ? String(chosen.id) : "";
        selectedRoom = chosen;

        updateGuestOptions();
        renderRoomDetails();
    }

    function updateGuestOptions() {
        const capacity = Number(selectedRoom?.capacity || 0);

        Array.from(peopleInput.options).forEach((option) => {
            const count = Number(option.value);

            option.hidden = !selectedRoom || count > capacity;
            option.disabled = !selectedRoom || count > capacity;
        });

        if (!selectedRoom) {
            peopleInput.value = "1";
        } else if (Number(peopleInput.value) > capacity) {
            peopleInput.value = String(Math.min(capacity, 1));
        }
    }

    roomInput.addEventListener("change", () => {
        const roomId = Number(roomInput.value);

        selectedRoom =
            selectedHotel?.rooms?.find((room) => room.id === roomId) || null;

        updateGuestOptions();
        renderRoomDetails();
        updateTotal();
    });

    startInput.min = getLocalDate();
    endInput.min = getLocalDate();

    function getNights() {
        if (!startInput.value || !endInput.value) {
            return 0;
        }

        const start = new Date(`${startInput.value}T00:00:00Z`);
        const end = new Date(`${endInput.value}T00:00:00Z`);

        const difference = end.getTime() - start.getTime();

        if (difference <= 0) {
            return 0;
        }

        return difference / (1000 * 60 * 60 * 24);
    }

    // Jami narx = bir kechalik narx × tunlar soni.
    // Mehmonlar soni narx hisobiga qo‘shilmaydi.
    function updateTotal() {
        if (!selectedHotel) return;

        const nights = getNights();
        const price = Number(selectedRoom?.pricePerNight);
        const language = currentLanguage();

        const locale = language === "ru" ? "ru-RU"
            : language === "en" ? "en-US" : "uz-UZ";

        const currency = language === "en" ? "UZS"
            : language === "ru" ? "сум" : "so‘m";

        if (nights < 1) {
            totalPrice.textContent = t("selectDates");
            nightCount.textContent = t("departureAfterArrival");
            return;
        }

        if (nights > 90) {
            totalPrice.textContent = t("tooLong");
            nightCount.textContent = t("tooManyNights");
            return;
        }

        if (!Number.isFinite(price) || price <= 0) {
            totalPrice.textContent = t("priceUnavailable");
            nightCount.textContent = "";
            return;
        }

        const total = price * nights;
        const nightLabel = nights === 1 ? t("night") : t("nights");

        const formattedPrice = price.toLocaleString(locale);
        const formattedTotal = total.toLocaleString(locale);

        totalPrice.textContent = `${formattedTotal} ${currency}`;

        nightCount.textContent =
            `${nights} ${nightLabel} × ${formattedPrice} ${currency} / ` +
            (language === "en" ? "night"
                : language === "ru" ? "ночь" : "tun");
    }

    function closeModal() {
        overlay.classList.remove("tw-active");
        bookingForm.reset();
        message.textContent = "";
        selectedHotel = null;
        selectedRoom = null;
        roomDetails.replaceChildren();
        roomInput.replaceChildren();
    }

    overlay.querySelector(".tw-booking-close")
        .addEventListener("click", closeModal);

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            overlay.classList.contains("tw-active")
        ) {
            closeModal();
        }
    });

    startInput.addEventListener("change", () => {
        endInput.min = startInput.value || getLocalDate();

        if (endInput.value && endInput.value <= startInput.value) {
            endInput.value = "";
        }

        updateTotal();
    });

    endInput.addEventListener("change", updateTotal);
    peopleInput.addEventListener("change", updateTotal);

    function openBooking(hotel) {
        const token = (
            localStorage.getItem("token") ||
            localStorage.getItem("authToken") ||
            sessionStorage.getItem("token") ||
            sessionStorage.getItem("authToken") ||
            sessionStorage.getItem("travelWorldToken")
        );

        if (!token) {
            const shouldLogin = confirm(t("loginPrompt"));

            if (shouldLogin) {
                window.location.href = "my-bookings.html";
            }

            return;
        }

        selectedHotel = hotel;

        if (!Array.isArray(hotel.rooms) || hotel.rooms.length === 0) {
            alert(t("noRoomsAvailable"));
            selectedHotel = null;
            return;
        }

        overlay.querySelector("#tw-hotel-name").textContent =
            `${hotel.name} — ${hotel.city || ""}`;

        renderRoomOptions();

        startInput.min = getLocalDate();
        startInput.value = "";

        endInput.value = "";
        endInput.min = getLocalDate();

        peopleInput.value = "1";

        totalPrice.textContent = t("selectDates");
        nightCount.textContent = "";
        message.textContent = "";

        submitButton.disabled = false;
        submitButton.textContent = t("confirmBooking");

        overlay.classList.add("tw-active");
    }

    // Bronni backendga yuborish
    bookingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!selectedHotel) return;

        const token = (
            localStorage.getItem("token") ||
            localStorage.getItem("authToken") ||
            sessionStorage.getItem("token") ||
            sessionStorage.getItem("authToken") ||
            sessionStorage.getItem("travelWorldToken")
        );

        if (!token) {
            message.textContent = t("loginAgain");
            return;
        }

        const startDate = startInput.value;
        const endDate = endInput.value;
        const people = Number(peopleInput.value);
        const nights = getNights();

        if (!startDate || !endDate || nights < 1) {
            message.textContent = t("invalidDates");
            return;
        }

        if (startDate < getLocalDate()) {
            message.textContent = t("pastDate");
            return;
        }

        if (nights > 90) {
            message.textContent = t("tooLong");
            return;
        }

        if (!selectedRoom || !roomInput.value) {
            message.textContent = t("roomRequired");
            return;
        }

        if (
            !Number.isInteger(people) ||
            people < 1 ||
            people > selectedRoom.capacity
        ) {
            message.textContent = t("roomCapacityError");
            return;
        }

        const firstName = bookingForm.elements.customerFirstName.value.trim();
        const lastName = bookingForm.elements.customerLastName.value.trim();
        const email = bookingForm.elements.customerEmail.value.trim();
        const photo = bookingForm.elements.customerPhoto.files[0];

        if (!firstName || !lastName || !email) {
            message.textContent = t("customerDetailsRequired");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            message.textContent = t("customerEmailInvalid");
            return;
        }

        if (!photo) {
            message.textContent = t("customerPhotoRequired");
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
            message.textContent = t("customerPhotoInvalid");
            return;
        }

        if (photo.size > 5 * 1024 * 1024) {
            message.textContent = t("customerPhotoTooLarge");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = t("saving");
        message.textContent = "";

        try {
            const formData = new FormData();
            formData.append("hotelId", String(selectedHotel.id));
            formData.append("roomId", String(selectedRoom.id));
            formData.append("people", String(people));
            formData.append("startDate", startDate);
            formData.append("endDate", endDate);
            formData.append("customerFirstName", firstName);
            formData.append("customerLastName", lastName);
            formData.append("customerEmail", email);
            formData.append("customerPhoto", photo);

            const response = await fetch(`${API_URL}/bookings`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            });

            const data = await response.json().catch(() => ({}));

            if (response.status === 401) {
                sessionStorage.removeItem("travelWorldToken");
                sessionStorage.removeItem("travelWorldUser");

                alert(t("sessionExpired"));

                window.location.href = "my-bookings.html";
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || t("bookingError")
                );
            }

            const successText = currentLanguage() === "ru"
                ? "Отель: "
                : currentLanguage() === "en"
                    ? "Hotel: "
                    : "Mehmonxona: ";

            const arrivalText = currentLanguage() === "ru"
                ? "Заезд: "
                : currentLanguage() === "en"
                    ? "Check-in: "
                    : "Kelish: ";

            const departureText = currentLanguage() === "ru"
                ? "Выезд: "
                : currentLanguage() === "en"
                    ? "Check-out: "
                    : "Ketish: ";

            alert(
                t("bookingSuccess") + "\n\n" +
                successText + selectedHotel.name + "\n" +
                t("roomSelection") + ": " +
                localizedRoomValue(selectedRoom, "name") + "\n" +
                arrivalText + formatDate(startDate) + "\n" +
                departureText + formatDate(endDate) + "\n\n" +
                t("bookingRedirect")
            );

            window.location.href = "my-bookings.html";
        } catch (error) {
            message.textContent =
                error.message || t("serverError");

            submitButton.disabled = false;
            submitButton.textContent = t("confirmBooking");
        }
    });

    // Mehmonxona kartasini yaratish
    function createHotelCard(hotel) {
        const article = document.createElement("article");
        article.className = "hotel-card";

        const imageContainer = document.createElement("div");
        imageContainer.className = "hotel-image";

        const image = document.createElement("img");
        image.src = getHotelImagePath(hotel);
        image.alt = hotel.name || "Mehmonxona";
        image.loading = "lazy";
        image.decoding = "async";

        image.onerror = () => {
            image.onerror = null;
            image.src = DEFAULT_IMAGE;
        };

        imageContainer.appendChild(image);

        const info = document.createElement("div");
        info.className = "hotel-info";

        const name = document.createElement("h3");
        name.textContent = hotel.name || t("hotel");

        const location = document.createElement("p");
        location.className = "hotel-location";
        location.textContent =
            `📍 ${hotel.city || ""}, ${hotel.country || ""}`;

        const description = document.createElement("p");
        description.className = "hotel-description";
        description.textContent =
            hotel.description || t("hotelCatalogDescription");

        const rating = document.createElement("p");
        rating.className = "hotel-rating";

        const ratingValue = Number(hotel.rating);

        rating.textContent =
            Number.isFinite(ratingValue) && ratingValue > 0
                ? `⭐ ${ratingValue.toFixed(1)} / 5`
                : t("ratingUnavailable");

        const bottom = document.createElement("div");
        bottom.className = "hotel-bottom";

        const price = document.createElement("span");
        price.className = "hotel-price";
        price.textContent = formatPrice(hotel.pricePerNight);

        const actions = document.createElement("div");
        actions.className = "tw-hotel-actions";

        const detailsButton = document.createElement("a");
        detailsButton.className = "hotel-button";
        detailsButton.textContent = t("details");

        detailsButton.href =
            "https://www.booking.com/searchresults.html?ss=" +
            encodeURIComponent(hotel.name || "");

        detailsButton.target = "_blank";
        detailsButton.rel = "noopener noreferrer";

        const bookButton = document.createElement("button");
        bookButton.type = "button";
        bookButton.className = "hotel-button tw-book-now";
        bookButton.textContent = t("bookNow");

        bookButton.addEventListener("click", () => {
            openBooking(hotel);
        });

        actions.append(detailsButton, bookButton);
        bottom.append(price, actions);
        info.append(name, location, description, rating, bottom);
        article.append(imageContainer, info);

        return article;
    }

    // Til o‘zgarganda mehmonxona tugmalarini yangilash
    window.addEventListener("travelWorldLanguageChanged", () => {
        if (selectedHotel && overlay.classList.contains("tw-active")) {
            renderRoomOptions();
            updateTotal();
        }

        const roomLabel = overlay.querySelector('label[for="tw-room"]');

        if (roomLabel) {
            roomLabel.textContent = t("roomSelection");
        }

        document.querySelectorAll(".hotel-card").forEach((card) => {
            const detailsButton = card.querySelector("a.hotel-button");
            const bookButton = card.querySelector("button.tw-book-now");

            if (detailsButton) {
                detailsButton.textContent = t("details");
            }

            if (bookButton) {
                bookButton.textContent = t("bookNow");
            }
        });
    });

    // Mehmonxonalarni API orqali yuklash
    try {
        const response = await fetch(`${API_URL}/hotels`);

        if (!response.ok) {
            throw new Error(`Server xatosi: ${response.status}`);
        }

        const hotels = await response.json();

        if (!Array.isArray(hotels)) {
            throw new Error(
                "API ro‘yxat shaklida ma’lumot qaytarmadi."
            );
        }

        const cityAliases = {
            tashkent: "toshkent",
            toshkent: "toshkent",
            samarkand: "samarqand",
            samarqand: "samarqand",
            bukhara: "buxoro",
            buxoro: "buxoro",
            istanbul: "istanbul",
            dubai: "dubai",
            paris: "paris"
        };

        function normalizeCity(city) {
            const key = normalize(city);
            return cityAliases[key] || key;
        }

        const normalizedSections = new Map();

        grids.forEach((grid) => {
            const section = grid.closest("section");
            const heading = section?.querySelector("h2");

            if (!heading) return;

            normalizedSections.set(
                normalizeCity(heading.textContent),
                grid
            );
        });

        const groupedHotels = new Map();

        hotels.forEach((hotel) => {
            const city = normalizeCity(hotel.city);

            if (!groupedHotels.has(city)) {
                groupedHotels.set(city, []);
            }

            groupedHotels.get(city).push(hotel);
        });

        let renderedCount = 0;

        groupedHotels.forEach((cityHotels, city) => {
            const grid = normalizedSections.get(city);

            if (!grid) {
                console.warn(
                    `HTML sahifasida "${city}" shahri uchun bo‘lim topilmadi.`
                );
                return;
            }

            grid.replaceChildren();

            cityHotels.forEach((hotel) => {
                grid.appendChild(createHotelCard(hotel));
                renderedCount++;
            });
        });

        console.log(
            `Travel World: ${renderedCount} ta mehmonxona yuklandi.`
        );
    } catch (error) {
        console.error(
            "Mehmonxonalarni yuklashda xatolik:",
            error
        );

        console.warn(
            "API ishlamasa, HTML ichidagi avvalgi kartalar saqlanadi."
        );
    }
});
