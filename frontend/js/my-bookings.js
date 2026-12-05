"use strict";

const API_URL = "/api";

const bookingTranslations = {
  uz: {
    notSpecified: "Ko‘rsatilmagan",
    status: "Holati",
    pending: "Kutilmoqda",
    confirmed: "Tasdiqlangan",
    rejected: "Rad etilgan",
    retryRequested: "Ma'lumotlarni qayta yuborish kerak",
    retryTitle: "Ma'lumotlarni qayta yuboring",
    firstName: "Ismingiz",
    lastName: "Familiyangiz",
    email: "Email manzilingiz",
    photo: "Yangi surat",
    photoHint: "JPG, PNG yoki WebP. Maksimal 5 MB.",
    submitAgain: "Qayta yuborish",
    submitting: "Yuborilmoqda...",
    photoInvalid: "Surat JPG, PNG yoki WebP formatida bo'lishi kerak.",
    photoTooLarge: "Surat hajmi 5 MB dan oshmasligi kerak.",
    retrySuccess: "Ma'lumotlaringiz qayta yuborildi.",
    retryError: "Ma'lumotlarni qayta yuborib bo'lmadi.",
    cancelled: "Bekor qilingan",
    completed: "Yakunlangan",
    unknown: "Noma’lum",
    city: "Shahar",
    destination: "Yo‘nalish",
    bookingNumber: "Bron raqami",
    createdDate: "Bron yaratilgan sana",
    checkIn: "Kelish sanasi",
    checkOut: "Ketish sanasi",
    nights: "Tunlar soni",
    night: "kecha",
    guests: "Mehmonlar soni",
    totalPrice: "Jami narx",
    cancel: "Bronni bekor qilish",
    cancelling: "Bekor qilinmoqda...",
    booking: "Sayohat broni"
  },
  ru: {
    notSpecified: "Не указано",
    status: "Статус",
    pending: "Ожидает подтверждения",
    confirmed: "Подтверждено",
    rejected: "Отклонено",
    retryRequested: "Требуется повторная отправка данных",
    retryTitle: "Отправьте данные повторно",
    firstName: "Имя",
    lastName: "Фамилия",
    email: "Адрес электронной почты",
    photo: "Новое фото",
    photoHint: "JPG, PNG или WebP. Максимум 5 МБ.",
    submitAgain: "Отправить повторно",
    submitting: "Отправка...",
    photoInvalid: "Фото должно быть в формате JPG, PNG или WebP.",
    photoTooLarge: "Размер фото не должен превышать 5 МБ.",
    retrySuccess: "Ваши данные отправлены повторно.",
    retryError: "Не удалось отправить данные повторно.",
    cancelled: "Отменено",
    completed: "Завершено",
    unknown: "Неизвестно",
    city: "Город",
    destination: "Направление",
    bookingNumber: "Номер бронирования",
    createdDate: "Дата создания бронирования",
    checkIn: "Дата заезда",
    checkOut: "Дата выезда",
    nights: "Количество ночей",
    night: "ночей",
    guests: "Количество гостей",
    totalPrice: "Общая стоимость",
    cancel: "Отменить бронирование",
    cancelling: "Отмена...",
    booking: "Бронирование путешествия"
  },
  en: {
    notSpecified: "Not specified",
    status: "Status",
    pending: "Pending",
    confirmed: "Confirmed",
    rejected: "Rejected",
    retryRequested: "Resubmission required",
    retryTitle: "Please resubmit your details",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    photo: "New photo",
    photoHint: "JPG, PNG or WebP. Maximum 5 MB.",
    submitAgain: "Resubmit",
    submitting: "Submitting...",
    photoInvalid: "Photo must be JPG, PNG or WebP.",
    photoTooLarge: "Photo must not exceed 5 MB.",
    retrySuccess: "Your details have been resubmitted.",
    retryError: "Could not resubmit your details.",
    cancelled: "Cancelled",
    completed: "Completed",
    unknown: "Unknown",
    city: "City",
    destination: "Destination",
    bookingNumber: "Booking number",
    createdDate: "Booking created",
    checkIn: "Check-in date",
    checkOut: "Check-out date",
    nights: "Number of nights",
    night: "night(s)",
    guests: "Number of guests",
    totalPrice: "Total price",
    cancel: "Cancel booking",
    cancelling: "Cancelling...",
    booking: "Travel booking"
  }
};

function bookingText(key) {
  const language = window.TravelWorldI18n?.getLanguage?.() || "uz";
  return bookingTranslations[language]?.[key]
    ?? bookingTranslations.uz[key]
    ?? key;
}


document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.querySelector("#loginSection");
  const bookingsSection = document.querySelector("#bookingsSection");
  const messageElement = document.querySelector("#bookingMessage");
  const bookingList = document.querySelector("#bookingList");

  function getToken() {
    return (
      localStorage.getItem("token") ||
      localStorage.getItem("authToken") ||
      sessionStorage.getItem("token") ||
      sessionStorage.getItem("authToken") ||
      ""
    );
  }

  function showMessage(message, type = "info") {
    if (!messageElement) {
      console.log(message);
      return;
    }

    messageElement.hidden = false;
    messageElement.textContent = message;
    messageElement.className = type;
  }

  function showLogin() {
    if (loginSection) {
      loginSection.hidden = false;
      loginSection.style.display = "";
    }

    if (bookingsSection) {
      bookingsSection.hidden = true;
      bookingsSection.style.display = "none";
    }
  }

  function showBookings() {
    if (loginSection) {
      loginSection.hidden = true;
      loginSection.style.display = "none";
    }

    if (bookingsSection) {
      bookingsSection.hidden = false;
      bookingsSection.style.display = "";
    }
  }

  function createText(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    element.textContent = text ?? "";
    return element;
  }

  function formatDate(value) {
    if (!value) return bookingText("notSpecified");

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat("uz-UZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function formatPrice(value) {
    if (value === null || value === undefined || value === "") {
      return bookingText("notSpecified");
    }

    const amount = Number(value);

    if (!Number.isFinite(amount)) {
      return bookingText("notSpecified");
    }

    return (
      new Intl.NumberFormat("uz-UZ", {
        maximumFractionDigits: 0
      }).format(amount) + " so‘m"
    );
  }

  function getStatus(status) {
    const keys = {
      PENDING: "pending",
      CONFIRMED: "confirmed",
      REJECTED: "rejected",
      RETRY_REQUESTED: "retryRequested",
      CANCELLED: "cancelled",
      CANCELED: "cancelled",
      COMPLETED: "completed"
    };

    const normalized = String(status || "")
      .trim()
      .toUpperCase();

    return keys[normalized]
      ? bookingText(keys[normalized])
      : status || bookingText("unknown");
  }


  async function resubmitBooking(bookingId, form, submitButton) {
    const token = getToken();

    if (!token) {
      showLogin();
      showMessage("Davom etish uchun tizimga kiring.", "error");
      return;
    }

    const firstName = form.elements.customerFirstName.value.trim();
    const lastName = form.elements.customerLastName.value.trim();
    const email = form.elements.customerEmail.value.trim();
    const photo = form.elements.customerPhoto.files[0];

    if (!firstName || !lastName || !email || !photo) {
      showMessage("Barcha maydonlarni to'ldiring va yangi surat tanlang.", "error");
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
      showMessage(bookingText("photoInvalid"), "error");
      return;
    }

    if (photo.size > 5 * 1024 * 1024) {
      showMessage(bookingText("photoTooLarge"), "error");
      return;
    }

    const formData = new FormData();
    formData.append("customerFirstName", firstName);
    formData.append("customerLastName", lastName);
    formData.append("customerEmail", email);
    formData.append("customerPhoto", photo);

    submitButton.disabled = true;
    submitButton.textContent = bookingText("submitting");

    try {
      const response = await fetch(
        `${API_URL}/bookings/${encodeURIComponent(bookingId)}/resubmit`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json"
          },
          body: formData
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("authToken");
        showLogin();
        showMessage(
          "Sessiya muddati tugagan. Qaytadan tizimga kiring.",
          "error"
        );
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || bookingText("retryError"));
      }

      showMessage(data.message || bookingText("retrySuccess"), "success");
      await loadBookings();
    } catch (error) {
      console.error("Bron ma'lumotlarini qayta yuborish xatosi:", error);
      showMessage(error.message || bookingText("retryError"), "error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = bookingText("submitAgain");
    }
  }

  function createResubmitForm(booking) {
    const bookingId = booking.id ?? booking.bookingId;
    const form = document.createElement("form");
    form.className = "booking-resubmit-form";
    form.noValidate = true;

    const heading = createText("h4", "booking-resubmit-title", bookingText("retryTitle"));
    form.appendChild(heading);

    const fields = [
      {
        name: "customerFirstName",
        label: "firstName",
        value: booking.customerFirstName || "",
        type: "text",
        autocomplete: "given-name"
      },
      {
        name: "customerLastName",
        label: "lastName",
        value: booking.customerLastName || "",
        type: "text",
        autocomplete: "family-name"
      },
      {
        name: "customerEmail",
        label: "email",
        value: booking.customerEmail || "",
        type: "email",
        autocomplete: "email"
      }
    ];

    fields.forEach((field) => {
      const label = document.createElement("label");
      label.textContent = bookingText(field.label);

      const input = document.createElement("input");
      input.type = field.type;
      input.name = field.name;
      input.value = field.value;
      input.autocomplete = field.autocomplete;
      input.required = true;

      label.appendChild(input);
      form.appendChild(label);
    });

    const photoLabel = document.createElement("label");
    photoLabel.textContent = bookingText("photo");

    const photoInput = document.createElement("input");
    photoInput.type = "file";
    photoInput.name = "customerPhoto";
    photoInput.accept = "image/jpeg,image/png,image/webp";
    photoInput.required = true;

    photoLabel.appendChild(photoInput);
    form.appendChild(photoLabel);

    form.appendChild(
      createText("small", "booking-photo-hint", bookingText("photoHint"))
    );

    const submitButton = createText(
      "button",
      "booking-resubmit-button",
      bookingText("submitAgain")
    );
    submitButton.type = "submit";
    form.appendChild(submitButton);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      resubmitBooking(bookingId, form, submitButton);
    });

    return form;
  }

  function renderBooking(booking) {
    const card = document.createElement("article");
    card.className = "booking-card";

    const title =
      booking.hotel?.name ||
      booking.tour?.name ||
      booking.tour?.title ||
      booking.hotelName ||
      booking.tourName ||
      bookingText("booking");

    card.appendChild(createText("h3", "booking-title", title));

    if (booking.hotel?.city) {
      card.appendChild(
        createText(
          "p",
          "booking-city",
          `${bookingText("city")}: ${booking.hotel.city}`
        )
      );
    }

    if (booking.tour?.destination) {
      const destination =
        typeof booking.tour.destination === "string"
          ? booking.tour.destination
          : booking.tour.destination.name;

      if (destination) {
        card.appendChild(
          createText(
            "p",
            "booking-destination",
            `${bookingText("destination")}: ${destination}`
          )
        );
      }
    }

    const bookingId = booking.id ?? booking.bookingId;

    if (bookingId !== undefined && bookingId !== null) {
      card.appendChild(
        createText(
          "p",
          "booking-id",
          `${bookingText("bookingNumber")}: ${bookingId}`
        )
      );
    }

    const createdDate = booking.createdAt || booking.bookingDate;

    if (createdDate) {
      card.appendChild(
        createText(
          "p",
          "booking-created",
          `${bookingText("createdDate")}: ${formatDate(createdDate)}`
        )
      );
    }

    const startDate =
      booking.startDate ||
      booking.checkIn ||
      booking.checkInDate;

    const endDate =
      booking.endDate ||
      booking.checkOut ||
      booking.checkOutDate;

    if (startDate) {
      card.appendChild(
        createText(
          "p",
          "booking-checkin",
          `${bookingText("checkIn")}: ${formatDate(startDate)}`
        )
      );
    }

    if (endDate) {
      card.appendChild(
        createText(
          "p",
          "booking-checkout",
          `${bookingText("checkOut")}: ${formatDate(endDate)}`
        )
      );
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (
        !Number.isNaN(start.getTime()) &&
        !Number.isNaN(end.getTime())
      ) {
        const startUTC = Date.UTC(
          start.getUTCFullYear(),
          start.getUTCMonth(),
          start.getUTCDate()
        );

        const endUTC = Date.UTC(
          end.getUTCFullYear(),
          end.getUTCMonth(),
          end.getUTCDate()
        );

        const nights = Math.round(
          (endUTC - startUTC) / 86400000
        );

        if (nights > 0) {
          card.appendChild(
            createText(
              "p",
              "booking-nights",
              `${bookingText("nights")}: ${nights} ${bookingText("night")}`
            )
          );
        }
      }
    }

    const guests = booking.people ?? booking.guests;

    if (guests !== undefined && guests !== null) {
      card.appendChild(
        createText(
          "p",
          "booking-guests",
          `${bookingText("guests")}: ${guests}`
        )
      );
    }

    const price =
      booking.totalPrice ??
      booking.totalAmount ??
      booking.price;

    if (price !== undefined && price !== null) {
      card.appendChild(
        createText(
          "p",
          "booking-price",
          `${bookingText("totalPrice")}: ${formatPrice(price)}`
        )
      );
    }

    const status = String(
      booking.status || "PENDING"
    ).trim().toUpperCase();

    const statusElement = createText(
      "p",
      "booking-status",
      `${bookingText("status")}: ${getStatus(status)}`
    );

    statusElement.classList.add(
      "status-" + status.toLowerCase().replace(/[^a-z0-9-]/g, "")
    );

    card.appendChild(statusElement);

    if (status === "RETRY_REQUESTED" && bookingId !== undefined && bookingId !== null) {
      card.appendChild(createResubmitForm(booking));
    }

    if (
      status === "PENDING" &&
      bookingId !== undefined &&
      bookingId !== null
    ) {
      const cancelButton = createText(
        "button",
        "cancel-booking-button",
        bookingText("cancel")
      );

      cancelButton.type = "button";

      cancelButton.addEventListener("click", () => {
        cancelBooking(bookingId, cancelButton);
      });

      card.appendChild(cancelButton);
    }

    return card;
  }

  async function loadBookings() {
    const token = getToken();

    if (!token) {
      showLogin();
      showMessage(
        "Bronlaringizni ko‘rish uchun avval tizimga kiring.",
        "info"
      );
      return;
    }

    showBookings();

    if (bookingList) {
      bookingList.replaceChildren(
        createText("p", "", "Bronlar yuklanmoqda...")
      );
    }

    try {
      const response = await fetch(`${API_URL}/bookings/my`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json"
        }
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("authToken");

        showLogin();
        showMessage(
          "Sessiya muddati tugagan. Iltimos, qaytadan tizimga kiring.",
          "error"
        );
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Bronlarni yuklab bo‘lmadi."
        );
      }

      const bookings = Array.isArray(data)
        ? data
        : Array.isArray(data.bookings)
          ? data.bookings
          : [];

      if (!bookingList) {
        console.error(
          "#bookingList elementi HTML ichida topilmadi."
        );

        showMessage(
          "Bronlar ro‘yxati sahifada topilmadi.",
          "error"
        );
        return;
      }

      bookingList.replaceChildren();

      if (bookings.length === 0) {
        bookingList.appendChild(
          createText(
            "p",
            "empty-bookings",
            "Sizda hozircha bronlar yo‘q."
          )
        );
      } else {
        bookings.forEach((booking) => {
          bookingList.appendChild(renderBooking(booking));
        });
      }

      if (messageElement) {
        messageElement.hidden = true;
        messageElement.textContent = "";
      }
    } catch (error) {
      console.error("Bronlarni yuklashda xato:", error);

      if (bookingList) {
        bookingList.replaceChildren();
      }

      showMessage(
        error.message ||
          "Server bilan bog‘lanib bo‘lmadi. Backend ishlayotganini tekshiring.",
        "error"
      );
    }
  }

  async function cancelBooking(bookingId, button) {
    if (
      !window.confirm(
        "Haqiqatan ham ushbu bronni bekor qilmoqchimisiz?"
      )
    ) {
      return;
    }

    const token = getToken();

    if (!token) {
      showLogin();
      showMessage(
        "Davom etish uchun tizimga kiring.",
        "error"
      );
      return;
    }

    button.disabled = true;
    button.textContent = bookingText("cancelling");

    try {
      const response = await fetch(
        `${API_URL}/bookings/${encodeURIComponent(bookingId)}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json"
          }
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("authToken");

        showLogin();
        showMessage(
          "Sessiya muddati tugagan. Qaytadan tizimga kiring.",
          "error"
        );
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Bronni bekor qilib bo‘lmadi."
        );
      }

      showMessage(
        "Bron muvaffaqiyatli bekor qilindi.",
        "success"
      );

      await loadBookings();
    } catch (error) {
      console.error("Bronni bekor qilish xatosi:", error);

      showMessage(
        error.message ||
          "Bronni bekor qilishda xatolik yuz berdi.",
        "error"
      );

      button.disabled = false;
      button.textContent = bookingText("cancel");
    }
  }

  window.addEventListener("travelWorldLanguageChanged", () => {
    if (getToken()) {
      loadBookings();
    }
  });

  loadBookings();
});