"use strict";

const API_URL = "/api";


const adminMessages = {
  uz: {
    notSpecified: "—",
    pending: "Kutilmoqda",
    confirmed: "Tasdiqlangan",
    rejected: "Rad etilgan",
    retryRequested: "Qayta yuborish so‘ralgan",
    askRetry: "Qayta yuborishni so‘rash",
    retryAction: "qayta yuborishni so‘rash",
    customer: "Mijoz",
    viewPhoto: "Rasmni ko‘rish",
    cancelled: "Bekor qilingan",
    completed: "Yakunlangan",
    unknown: "Noma’lum",
    bookingTitle: "Sayohat broni",
    confirm: "Tasdiqlash",
    reject: "Rad etish",
    noAction: "Amal mavjud emas",
    noBookings: "Hozircha bronlar mavjud emas.",
    noSearchResults: "Qidiruv bo‘yicha bron topilmadi.",
    loginFirst: "Administrator panelidan foydalanish uchun tizimga kiring.",
    adminRequired: "Bu sahifadan foydalanish uchun administrator huquqi kerak.",
    sessionExpired: "Sessiya muddati tugagan. Qaytadan tizimga kiring.",
    loadFailed: "Bronlarni yuklab bo‘lmadi.",
    loadError: "Bronlarni yuklab bo‘lmadi. Backend ishlayotganini tekshiring.",
    loadingError: "Bronlarni yuklashda xatolik.",
    serverError: "Server bilan bog‘lanib bo‘lmadi.",
    loading: "Bronlar yuklanmoqda...",
    continueLogin: "Davom etish uchun tizimga kiring.",
    confirmAction: "tasdiqlash",
    rejectAction: "rad etish",
    confirmQuestion: "№{id} bronini {action}ni xohlaysizmi?",
    actionAdminRequired: "Bu amal uchun administrator huquqi kerak.",
    updateFailed: "Bron holatini o‘zgartirib bo‘lmadi.",
    updated: "№{id} bronining holati yangilandi: {status}.",
    resultCount: "{filtered} ta bron topildi. Jami bronlar: {total} ta.",
    guests: "Mehmonlar",
    city: "Shahar",
  },
  ru: {
    notSpecified: "—",
    pending: "Ожидает подтверждения",
    confirmed: "Подтверждено",
    rejected: "Отклонено",
    retryRequested: "Запрошена повторная отправка",
    askRetry: "Запросить повторную отправку",
    retryAction: "запросить повторную отправку",
    customer: "Клиент",
    viewPhoto: "Посмотреть фото",
    cancelled: "Отменено",
    completed: "Завершено",
    unknown: "Неизвестно",
    bookingTitle: "Бронирование путешествия",
    confirm: "Подтвердить",
    reject: "Отклонить",
    noAction: "Нет доступных действий",
    noBookings: "Пока нет бронирований.",
    noSearchResults: "По вашему запросу бронирования не найдены.",
    loginFirst: "Войдите в систему, чтобы пользоваться панелью администратора.",
    adminRequired: "Для доступа к этой странице нужны права администратора.",
    sessionExpired: "Срок действия сессии истёк. Войдите снова.",
    loadFailed: "Не удалось загрузить бронирования.",
    loadError: "Не удалось загрузить бронирования. Проверьте работу сервера.",
    loadingError: "Ошибка при загрузке бронирований.",
    serverError: "Не удалось связаться с сервером.",
    loading: "Загрузка бронирований...",
    continueLogin: "Войдите в систему, чтобы продолжить.",
    confirmAction: "подтвердить",
    rejectAction: "отклонить",
    confirmQuestion: "Вы хотите {action} бронирование №{id}?",
    actionAdminRequired: "Для этого действия нужны права администратора.",
    updateFailed: "Не удалось изменить статус бронирования.",
    updated: "Статус бронирования №{id} обновлён: {status}.",
    resultCount: "Найдено бронирований: {filtered}. Всего: {total}.",
    guests: "Гости",
    city: "Город",
  },
  en: {
    notSpecified: "—",
    pending: "Pending",
    confirmed: "Confirmed",
    rejected: "Rejected",
    retryRequested: "Resubmission requested",
    askRetry: "Request resubmission",
    retryAction: "request resubmission",
    customer: "Customer",
    viewPhoto: "View photo",
    cancelled: "Cancelled",
    completed: "Completed",
    unknown: "Unknown",
    bookingTitle: "Travel booking",
    confirm: "Confirm",
    reject: "Reject",
    noAction: "No actions available",
    noBookings: "There are no bookings yet.",
    noSearchResults: "No bookings match your search.",
    loginFirst: "Please sign in to use the administrator panel.",
    adminRequired: "Administrator permissions are required to access this page.",
    sessionExpired: "Your session has expired. Please sign in again.",
    loadFailed: "Could not load bookings.",
    loadError: "Could not load bookings. Check that the backend is running.",
    loadingError: "An error occurred while loading bookings.",
    serverError: "Could not connect to the server.",
    loading: "Loading bookings...",
    continueLogin: "Please sign in to continue.",
    confirmAction: "confirm",
    rejectAction: "reject",
    confirmQuestion: "Do you want to {action} booking #{id}?",
    actionAdminRequired: "Administrator permissions are required for this action.",
    updateFailed: "Could not update the booking status.",
    updated: "Booking #{id} status updated: {status}.",
    resultCount: "{filtered} bookings found. Total bookings: {total}.",
    guests: "Guests",
    city: "City",
  }
};

function adminText(key) {
  const language = window.TravelWorldI18n?.getLanguage?.() || "uz";
  return adminMessages[language]?.[key] ?? adminMessages.uz[key] ?? key;
}

function adminFormat(key, values = {}) {
  return Object.entries(values).reduce(
    (message, [name, value]) =>
      message.replaceAll(`{${name}}`, String(value)),
    adminText(key)
  );
}


document.addEventListener("DOMContentLoaded", () => {
  const bookingList = document.querySelector("#adminBookingList");
  const messageElement = document.querySelector("#adminMessage");
  const loginPrompt = document.querySelector("#loginPrompt");
  const refreshButton = document.querySelector("#refreshButton");

  const totalElement = document.querySelector("#totalBookings");
  const pendingElement = document.querySelector("#pendingBookings");
  const confirmedElement = document.querySelector("#confirmedBookings");
  const rejectedElement = document.querySelector("#rejectedBookings");

  const searchInput = document.querySelector("#bookingSearch");
  const statusFilter = document.querySelector("#statusFilter");
  const resetFiltersButton = document.querySelector("#resetFiltersButton");
  const resultCount = document.querySelector("#filterResultCount");




  let allBookings = [];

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
    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    messageElement.hidden = false;
  }

  function clearMessage() {
    if (!messageElement) return;

    messageElement.textContent = "";
    messageElement.hidden = true;
  }

  function showLoginPrompt() {
    if (loginPrompt) loginPrompt.hidden = false;

    allBookings = [];

    if (bookingList) bookingList.replaceChildren();
    if (resultCount) resultCount.textContent = adminText("noBookings");

    updateStatistics([]);
  }

  function updateStatistics(bookings) {
    const count = (status) =>
      bookings.filter(
        (booking) =>
          String(booking.status || "")
            .trim()
            .toUpperCase() === status
      ).length;

    if (totalElement) totalElement.textContent = bookings.length;
    if (pendingElement) pendingElement.textContent = count("PENDING");
    if (confirmedElement) {
      confirmedElement.textContent = count("CONFIRMED");
    }
    if (rejectedElement) {
      rejectedElement.textContent = count("REJECTED");
    }
  }

  function createCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text ?? adminText("notSpecified");
    return cell;
  }

  function formatDate(value) {
    if (!value) return adminText("notSpecified");

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return String(value);

    return new Intl.DateTimeFormat("uz-UZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function formatPrice(value) {
    if (value === null || value === undefined || value === "") {
      return adminText("notSpecified");
    }

    const amount = Number(value);
    if (!Number.isFinite(amount)) return adminText("notSpecified");

    const language = window.TravelWorldI18n?.getLanguage?.() || "uz";
    const locale =
      language === "ru" ? "ru-RU" :
      language === "en" ? "en-US" : "uz-UZ";

    const formattedAmount = new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0
    }).format(amount);

    return language === "en"
      ? `${formattedAmount} UZS`
      : `${formattedAmount} so‘m`;
  }

  function getStatus(status) {
    const statuses = {
      PENDING: adminText("pending"),
      CONFIRMED: adminText("confirmed"),
      REJECTED: adminText("rejected"),
      RETRY_REQUESTED: adminText("retryRequested"),
      CANCELLED: adminText("cancelled"),
      CANCELED: adminText("cancelled"),
      COMPLETED: adminText("completed")
    };

    const normalized = String(status || "")
      .trim()
      .toUpperCase();

    return statuses[normalized] || status || adminText("unknown");
  }

  function normalizeStatus(status) {
    const value = String(status || "PENDING")
      .trim()
      .toUpperCase();

    return value === "CANCELED" ? "CANCELLED" : value;
  }

  function getBookingId(booking) {
    return booking.id ?? booking.bookingId;
  }

  function getBookingTitle(booking) {
    return (
      booking.hotel?.name ||
      booking.tour?.name ||
      booking.tour?.title ||
      booking.hotelName ||
      booking.tourName ||
      adminText("bookingTitle")
    );
  }

  function getCity(booking) {
    if (booking.hotel?.city) return booking.hotel.city;

    const destination = booking.tour?.destination;

    if (typeof destination === "string") return destination;
    if (destination?.name) return destination.name;

    return adminText("notSpecified");
  }

  function createActionButton(label, className, onClick) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = `button ${className}`;
    button.textContent = label;
    button.addEventListener("click", onClick);

    return button;
  }

  function renderBooking(booking) {
    const row = document.createElement("tr");
    const bookingId = getBookingId(booking);

    const startDate =
      booking.startDate || booking.checkIn || booking.checkInDate;

    const endDate =
      booking.endDate || booking.checkOut || booking.checkOutDate;

    const dates =
      startDate || endDate
        ? `${formatDate(startDate)} – ${formatDate(endDate)}`
        : "—";

    const guests = booking.people ?? booking.guests ?? adminText("notSpecified");

    const price =
      booking.totalPrice ??
      booking.totalAmount ??
      booking.price;

    row.appendChild(createCell(bookingId ?? adminText("notSpecified")));
    row.appendChild(createCell(getBookingTitle(booking)));
    row.appendChild(createCell(getCity(booking)));

    const customerCell = document.createElement("td");
    const customerInfo = document.createElement("div");
    customerInfo.className = "booking-customer";

    const customerName = [
      booking.customerFirstName,
      booking.customerLastName
    ].filter(Boolean).join(" ");

    const nameElement = document.createElement("strong");
    nameElement.textContent = customerName || adminText("notSpecified");
    customerInfo.appendChild(nameElement);

    if (booking.customerEmail) {
      const emailElement = document.createElement("div");
      emailElement.textContent = booking.customerEmail;
      customerInfo.appendChild(emailElement);
    }

    if (booking.customerPhotoUrl) {
      const photoImage = document.createElement("img");
      photoImage.className = "customer-photo-preview";
      photoImage.src = booking.customerPhotoUrl;
      photoImage.alt = "Mijoz yuborgan rasm";
      photoImage.loading = "lazy";

      const photoError = document.createElement("span");
      photoError.className = "customer-photo-error";
      photoError.textContent = "Rasm faylini ochib bo‘lmadi.";
      photoError.hidden = true;

      const photoLink = document.createElement("a");
      photoLink.href = booking.customerPhotoUrl;
      photoLink.target = "_blank";
      photoLink.rel = "noopener noreferrer";
      photoLink.textContent = adminText("viewPhoto");

      photoImage.addEventListener("error", () => {
        photoImage.hidden = true;
        photoLink.hidden = true;
        photoError.hidden = false;
      });

      customerInfo.appendChild(photoImage);
      customerInfo.appendChild(photoLink);
      customerInfo.appendChild(photoError);
    }

    customerCell.appendChild(customerInfo);
    row.appendChild(customerCell);

    row.appendChild(createCell(dates));
    row.appendChild(createCell(guests));
    row.appendChild(createCell(formatPrice(price)));

    const status = normalizeStatus(booking.status);

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className =
      "status-badge status-" +
      status.toLowerCase().replace(/[^a-z0-9-]/g, "");

    badge.textContent = getStatus(status);
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    const actionsCell = document.createElement("td");
    const actions = document.createElement("div");

    actions.className = "booking-actions";

    if (
      status === "PENDING" &&
      bookingId !== undefined &&
      bookingId !== null
    ) {
      actions.appendChild(
        createActionButton(
          adminText("confirm"),
          "button-confirm",
          () => updateBookingStatus(bookingId, "CONFIRMED")
        )
      );

      actions.appendChild(
        createActionButton(
          adminText("reject"),
          "button-reject",
          () => updateBookingStatus(bookingId, "REJECTED")
        )
      );

      actions.appendChild(
        createActionButton(
          adminText("askRetry"),
          "button-retry",
          () => updateBookingStatus(bookingId, "RETRY_REQUESTED")
        )
      );
    } else {
      actions.textContent = adminText("noAction");
    }

    actionsCell.appendChild(actions);
    row.appendChild(actionsCell);

    return row;
  }

  function renderFilteredBookings() {
    if (!bookingList) return;

    const searchTerm = (searchInput?.value || "")
      .trim()
      .toLocaleLowerCase("uz-UZ");

    const selectedStatus = statusFilter?.value || "ALL";

    const filteredBookings = allBookings.filter((booking) => {
      const bookingId = String(getBookingId(booking) ?? "");
      const title = getBookingTitle(booking);
      const city = getCity(booking);
      const customerName = [
        booking.customerFirstName,
        booking.customerLastName,
        booking.customerEmail
      ].filter(Boolean).join(" ");

      const searchableText =
        `${bookingId} ${title} ${city} ${customerName}`.toLocaleLowerCase("uz-UZ");

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesStatus =
        selectedStatus === "ALL" ||
        normalizeStatus(booking.status) === selectedStatus;

      return matchesSearch && matchesStatus;
    });

    if (resultCount) {
      resultCount.textContent =
        adminFormat("resultCount", { filtered: filteredBookings.length, total: allBookings.length });
    }

    if (filteredBookings.length === 0) {
      const row = document.createElement("tr");
      const cell = createCell(
        allBookings.length === 0
          ? adminText("noBookings")
          : adminText("noSearchResults")
      );

      cell.colSpan = 9;
      row.appendChild(cell);
      bookingList.replaceChildren(row);
      return;
    }

    bookingList.replaceChildren(
      ...filteredBookings.map(renderBooking)
    );
  }

  async function loadBookings() {
    const token = getToken();

    if (!token) {
      showLoginPrompt();
      showMessage(
        adminText("loginFirst"),
        "error"
      );
      return;
    }

    clearMessage();

    if (loginPrompt) loginPrompt.hidden = true;
    if (refreshButton) refreshButton.disabled = true;

    if (resultCount) resultCount.textContent = adminText("loading");

    if (bookingList) {
      const row = document.createElement("tr");
      const cell = createCell(adminText("loading"));
      cell.colSpan = 9;
      row.appendChild(cell);
      bookingList.replaceChildren(row);
    }

    try {
      const response = await fetch(`${API_URL}/admin/bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json"
        }
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("authToken");
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("authToken");
        }

        showLoginPrompt();

        showMessage(
          response.status === 403
            ? adminText("adminRequired")
            : adminText("sessionExpired"),
          "error"
        );

        return;
      }

      if (!response.ok) {
        throw new Error(data.message || adminText("loadFailed"));
      }

      allBookings = Array.isArray(data)
        ? data
        : Array.isArray(data.bookings)
          ? data.bookings
          : [];

      updateStatistics(allBookings);
      renderFilteredBookings();
    } catch (error) {
      console.error("Administrator paneli xatosi:", error);

      if (bookingList) {
        const row = document.createElement("tr");
        const cell = createCell(
          adminText("loadError")
        );

        cell.colSpan = 9;
        row.appendChild(cell);
        bookingList.replaceChildren(row);
      }

      if (resultCount) resultCount.textContent = adminText("loadingError");

      showMessage(
        error.message || adminText("serverError"),
        "error"
      );
    } finally {
      if (refreshButton) refreshButton.disabled = false;
    }
  }

  async function updateBookingStatus(bookingId, status) {
    const action =
      status === "CONFIRMED"
        ? adminText("confirmAction")
        : status === "REJECTED"
          ? adminText("rejectAction")
          : adminText("retryAction");

    if (!window.confirm(adminFormat("confirmQuestion", { id: bookingId, action }))) {
      return;
    }

    const token = getToken();

    if (!token) {
      showLoginPrompt();
      showMessage(adminText("continueLogin"), "error");
      return;
    }

    clearMessage();

    try {
      const response = await fetch(
        `${API_URL}/admin/bookings/${encodeURIComponent(bookingId)}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("authToken");
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("authToken");
          showLoginPrompt();
        }

        showMessage(
          response.status === 403
            ? adminText("actionAdminRequired")
            : adminText("sessionExpired"),
          "error"
        );

        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || adminText("updateFailed")
        );
      }

      showMessage(
        adminFormat("updated", { id: bookingId, status: getStatus(status) }),
        "success"
      );

      await loadBookings();
    } catch (error) {
      console.error("Bron holatini yangilash xatosi:", error);

      showMessage(
        error.message || adminText("serverError"),
        "error"
      );
    }
  }


  if (searchInput) {
    searchInput.addEventListener("input", renderFilteredBookings);
  }

  if (statusFilter) {
    statusFilter.addEventListener("change", renderFilteredBookings);
  }

  if (resetFiltersButton) {
    resetFiltersButton.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (statusFilter) statusFilter.value = "ALL";

      renderFilteredBookings();
      clearMessage();
    });
  }

  if (refreshButton) {
    refreshButton.addEventListener("click", loadBookings);
  }
  window.addEventListener("travelWorldLanguageChanged", () => {
    renderFilteredBookings();
  });

  loadBookings();
});
