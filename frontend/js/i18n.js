(function () {
  const translations = {
    uz: {
      welcome: "Travel World saytiga xush kelibsiz!",
      subtitle: "Dunyoni biz bilan kashf eting",
      home: "Bosh sahifa",
      destinations: "Yo‘nalishlar",
      tours: "Turlar",
      hotels: "Mehmonxonalar",
      contact: "Aloqa",
      explore: "DUNYONI KASHF ETING",
      heroTitle: "Keyingi sayohatingizni",
      heroHighlight: "biz bilan boshlang",
      heroDescription: "Eng go‘zal joylar, qiziqarli turlar va unutilmas sayohatlar bir joyda.",
      start: "Sayohatni boshlash",
      viewHotels: "Mehmonxonalarni ko‘rish",
      whatAwaits: "SIZNI NIMALAR KUTMOQDA?",
      popular: "Mashhur yo‘nalishlar",
      destinationsDescription: "Toshkent, Samarqand va boshqa go‘zal shaharlarni kashf eting.",
      allDestinations: "Barcha yo‘nalishlar →",
      loading: "Yo‘nalishlar yuklanmoqda...",
      noDestinations: "Hozircha yo‘nalishlar mavjud emas.",
      loadError: "Yo‘nalishlar yuklanmadi. Backend server ishlayotganini tekshiring.",
      footer: "Yangi manzillar. Yangi taassurotlar. Unutilmas sayohatlar.",
      copyright: "© 2026 Travel World. Barcha huquqlar himoyalangan.",

      hotelPageTitle: "Orzuyingizdagi mehmonxonani toping",
      hotelPageDescription: "Travel World bilan dunyoning go‘zal shaharlarini kashf eting va sayohatingiz uchun mos mehmonxonani tanlang.",
      hotelCatalog: "Mehmonxonalar katalogi",
      hotelCatalogDescription: "Shaharingizni tanlang va mehmonxona haqida batafsil ma’lumot oling.",
      details: "Batafsil",
      bookNow: "Bron qilish",
      hotel: "Mehmonxona",
      checkPrice: "Narxni tekshiring",
      perNight: "so‘m / tun",
      ratingUnavailable: "⭐ Reyting mavjud emas",
      bookingTitle: "Mehmonxonani bron qilish",
      arrivalDate: "Kelish sanasi",
      departureDate: "Ketish sanasi",
      guestCount: "Mehmonlar soni",
      guest: "kishi",
      estimatedTotal: "Taxminiy umumiy narx:",
      selectDates: "Sanalarni tanlang",
      confirmBooking: "Bronni tasdiqlash",
      close: "Yopish",
      loginRequired: "Bron qilish uchun avval tizimga kiring.",
      saving: "Saqlanmoqda...",
      invalidDates: "Kelish va ketish sanalarini to‘g‘ri tanlang.",
      departureAfterArrival: "Ketish sanasi kelish sanasidan keyin bo‘lishi kerak.",
      tooLong: "Bron muddati 90 kundan oshmasligi kerak.",
      priceUnavailable: "Narx mavjud emas",
      tooManyNights: "Mehmonxonani ko‘pi bilan 90 tun uchun bron qilishingiz mumkin.",
      guestRange: "Mehmonlar soni 1 dan 20 gacha bo‘lishi kerak.",
      loginAgain: "Tizimga qayta kirishingiz kerak.",
      pastDate: "O‘tgan sanaga bron qilib bo‘lmaydi.",
      sessionExpired: "Sessiya tugagan. Iltimos, qayta tizimga kiring.",
      bookingError: "Bron yaratishda xatolik yuz berdi.",
      serverError: "Server bilan bog‘lanib bo‘lmadi.",
      bookingSuccess: "Bron muvaffaqiyatli yaratildi!",
      bookingRedirect: "Bronlaringiz sahifasiga o‘tasiz.",
      night: "tun",
      nights: "tun",
      loginPrompt: "Bron qilish uchun avval tizimga kiring. Kirish sahifasiga o‘tasizmi?",
      backToTop: "↑ Sahifa boshiga qaytish",
      backToDestinations: "Sayohat yo‘nalishlariga qaytish",
      myBookings: "Mening bronlarim",
      adminEyebrow: "BOSHQARUV PANELI",
      adminTitle: "Bronlarni boshqarish",
      adminDescription: "Sayohatchilar bronlarini ko‘ring, tasdiqlang yoki rad eting.",
      adminStats: "Bronlar statistikasi",
      totalBookingsLabel: "Jami bronlar",
      pendingBookingsLabel: "Kutilmoqda",
      confirmedBookingsLabel: "Tasdiqlangan",
      rejectedBookingsLabel: "Rad etilgan",
      allBookings: "Barcha bronlar",
      adminPanelDescription: "Bron holatini ushbu sahifadan boshqarishingiz mumkin.",
      refreshBookings: "Yangilash",
      searchBookings: "Bronlarni qidirish",
      searchPlaceholder: "Bron raqami, mehmonxona yoki shahar...",
      bookingStatus: "Bron holati",
      allStatuses: "Barcha holatlar",
      resetFilters: "Filtrlarni tozalash",
      bookingsLoading: "Bronlar yuklanmoqda...",
      loginRequiredTitle: "Tizimga kirish kerak",
      adminLoginRequired: "Administrator panelidan foydalanish uchun administrator hisobingiz bilan kiring.",
      login: "Tizimga kirish",
      bookingNumberHeading: "Bron №",
      hotelTourHeading: "Mehmonxona / tur",
      cityHeading: "Shahar",
      datesHeading: "Sanalar",
      guestsHeading: "Mehmonlar",
      totalPriceHeading: "Jami narx",
      statusHeading: "Holati",
      actionsHeading: "Amallar",
      adminFooter: "© 2026 Travel World. Administrator paneli.",
      footerCopyright: "© 2026 Travel World. Barcha huquqlar himoyalangan."
    },
    ru: {
      welcome: "Добро пожаловать на сайт Travel World!",
      subtitle: "Откройте мир вместе с нами",
      home: "Главная",
      destinations: "Направления",
      tours: "Туры",
      hotels: "Отели",
      contact: "Контакты",
      explore: "ОТКРОЙТЕ МИР",
      heroTitle: "Начните своё следующее путешествие",
      heroHighlight: "вместе с нами",
      heroDescription: "Красивейшие места, интересные туры и незабываемые путешествия в одном месте.",
      start: "Начать путешествие",
      viewHotels: "Посмотреть отели",
      whatAwaits: "ЧТО ВАС ЖДЁТ?",
      popular: "Популярные направления",
      destinationsDescription: "Откройте для себя Ташкент, Самарканд и другие красивые города.",
      allDestinations: "Все направления →",
      loading: "Загрузка направлений...",
      noDestinations: "Пока нет доступных направлений.",
      loadError: "Не удалось загрузить направления. Проверьте работу сервера.",
      footer: "Новые места. Новые впечатления. Незабываемые путешествия.",
      copyright: "© 2026 Travel World. Все права защищены.",

      hotelPageTitle: "Найдите отель своей мечты",
      hotelPageDescription: "Открывайте красивые города мира вместе с Travel World и выбирайте подходящий отель для путешествия.",
      hotelCatalog: "Каталог отелей",
      hotelCatalogDescription: "Выберите город и узнайте больше об отеле.",
      details: "Подробнее",
      bookNow: "Забронировать",
      hotel: "Отель",
      checkPrice: "Уточните цену",
      perNight: "сум / ночь",
      ratingUnavailable: "⭐ Рейтинг недоступен",
      bookingTitle: "Бронирование отеля",
      arrivalDate: "Дата заезда",
      departureDate: "Дата выезда",
      guestCount: "Количество гостей",
      guest: "чел.",
      estimatedTotal: "Предварительная общая стоимость:",
      selectDates: "Выберите даты",
      confirmBooking: "Подтвердить бронирование",
      close: "Закрыть",
      loginRequired: "Для бронирования сначала войдите в систему.",
      saving: "Сохранение...",
      invalidDates: "Правильно выберите даты заезда и выезда.",
      departureAfterArrival: "Дата выезда должна быть позже даты заезда.",
      tooLong: "Срок бронирования не должен превышать 90 дней.",
      priceUnavailable: "Цена недоступна",
      tooManyNights: "Можно забронировать отель максимум на 90 ночей.",
      guestRange: "Количество гостей должно быть от 1 до 20.",
      loginAgain: "Войдите в систему ещё раз.",
      pastDate: "Нельзя бронировать на прошедшую дату.",
      sessionExpired: "Сессия истекла. Пожалуйста, войдите снова.",
      bookingError: "Не удалось создать бронирование.",
      serverError: "Не удалось связаться с сервером.",
      bookingSuccess: "Бронирование успешно создано!",
      bookingRedirect: "Вы перейдёте на страницу своих бронирований.",
      night: "ночь",
      nights: "ночей",
      loginPrompt: "Для бронирования сначала войдите в систему. Перейти ко входу?",
      backToTop: "↑ Вернуться наверх",
      backToDestinations: "Вернуться к направлениям",
      myBookings: "Мои бронирования",
      adminEyebrow: "ПАНЕЛЬ УПРАВЛЕНИЯ",
      adminTitle: "Управление бронированиями",
      adminDescription: "Просматривайте, подтверждайте или отклоняйте бронирования путешественников.",
      adminStats: "Статистика бронирований",
      totalBookingsLabel: "Всего бронирований",
      pendingBookingsLabel: "Ожидают подтверждения",
      confirmedBookingsLabel: "Подтверждены",
      rejectedBookingsLabel: "Отклонены",
      allBookings: "Все бронирования",
      adminPanelDescription: "Управляйте статусами бронирований на этой странице.",
      refreshBookings: "Обновить",
      searchBookings: "Поиск бронирований",
      searchPlaceholder: "Номер брони, отель или город...",
      bookingStatus: "Статус бронирования",
      allStatuses: "Все статусы",
      resetFilters: "Сбросить фильтры",
      bookingsLoading: "Загрузка бронирований...",
      loginRequiredTitle: "Необходимо войти",
      adminLoginRequired: "Войдите с учётной записью администратора, чтобы пользоваться панелью.",
      login: "Войти",
      bookingNumberHeading: "№ брони",
      hotelTourHeading: "Отель / тур",
      cityHeading: "Город",
      datesHeading: "Даты",
      guestsHeading: "Гости",
      totalPriceHeading: "Общая стоимость",
      statusHeading: "Статус",
      actionsHeading: "Действия",
      adminFooter: "© 2026 Travel World. Панель администратора.",
      footerCopyright: "© 2026 Travel World. Все права защищены."
    },
    en: {
      welcome: "Welcome to the Travel World website!",
      subtitle: "Discover the world with us",
      home: "Home",
      destinations: "Destinations",
      tours: "Tours",
      hotels: "Hotels",
      contact: "Contact",
      explore: "DISCOVER THE WORLD",
      heroTitle: "Start your next journey",
      heroHighlight: "with us",
      heroDescription: "Beautiful destinations, exciting tours, and unforgettable journeys in one place.",
      start: "Start exploring",
      viewHotels: "Explore hotels",
      whatAwaits: "WHAT AWAITS YOU?",
      popular: "Popular destinations",
      destinationsDescription: "Discover Tashkent, Samarkand, and other beautiful cities.",
      allDestinations: "All destinations →",
      loading: "Loading destinations...",
      noDestinations: "No destinations are available yet.",
      loadError: "Could not load destinations. Please check the backend server.",
      footer: "New places. New experiences. Unforgettable journeys.",
      copyright: "© 2026 Travel World. All rights reserved.",

      hotelPageTitle: "Find your dream hotel",
      hotelPageDescription: "Discover beautiful cities around the world with Travel World and choose the right hotel for your trip.",
      hotelCatalog: "Hotel catalogue",
      hotelCatalogDescription: "Choose a city and learn more about each hotel.",
      details: "Details",
      bookNow: "Book now",
      hotel: "Hotel",
      checkPrice: "Check price",
      perNight: "UZS / night",
      ratingUnavailable: "⭐ Rating unavailable",
      bookingTitle: "Hotel booking",
      arrivalDate: "Check-in date",
      departureDate: "Check-out date",
      guestCount: "Number of guests",
      guest: "guest(s)",
      estimatedTotal: "Estimated total:",
      selectDates: "Select dates",
      confirmBooking: "Confirm booking",
      close: "Close",
      loginRequired: "Please log in before booking.",
      saving: "Saving...",
      invalidDates: "Please select valid check-in and check-out dates.",
      departureAfterArrival: "Check-out must be after check-in.",
      tooLong: "The booking period cannot exceed 90 days.",
      priceUnavailable: "Price unavailable",
      tooManyNights: "You can book a hotel for up to 90 nights.",
      guestRange: "The number of guests must be between 1 and 20.",
      loginAgain: "Please log in again.",
      pastDate: "You cannot book for a date in the past.",
      sessionExpired: "Your session has expired. Please log in again.",
      bookingError: "Could not create the booking.",
      serverError: "Could not connect to the server.",
      bookingSuccess: "Booking created successfully!",
      bookingRedirect: "You will be taken to your bookings page.",
      night: "night",
      nights: "nights",
      loginPrompt: "Please log in before booking. Go to the login page?",
      backToTop: "↑ Back to top",
      backToDestinations: "Back to destinations",
      myBookings: "My bookings",
      adminEyebrow: "ADMINISTRATION",
      adminTitle: "Manage bookings",
      adminDescription: "View, confirm, or reject traveler bookings.",
      adminStats: "Booking statistics",
      totalBookingsLabel: "Total bookings",
      pendingBookingsLabel: "Pending",
      confirmedBookingsLabel: "Confirmed",
      rejectedBookingsLabel: "Rejected",
      allBookings: "All bookings",
      adminPanelDescription: "Manage booking statuses on this page.",
      refreshBookings: "Refresh",
      searchBookings: "Search bookings",
      searchPlaceholder: "Booking number, hotel, or city...",
      bookingStatus: "Booking status",
      allStatuses: "All statuses",
      resetFilters: "Reset filters",
      bookingsLoading: "Loading bookings...",
      loginRequiredTitle: "Login required",
      adminLoginRequired: "Sign in with your administrator account to use this panel.",
      login: "Sign in",
      bookingNumberHeading: "Booking #",
      hotelTourHeading: "Hotel / tour",
      cityHeading: "City",
      datesHeading: "Dates",
      guestsHeading: "Guests",
      totalPriceHeading: "Total price",
      statusHeading: "Status",
      actionsHeading: "Actions",
      adminFooter: "© 2026 Travel World. Administrator panel.",
      footerCopyright: "© 2026 Travel World. All rights reserved."
    }
  };

  function getLanguage() {
    const saved = localStorage.getItem("travelWorldLanguage");
    return translations[saved] ? saved : "uz";
  }

  function applyLanguage(language) {
    const selected = translations[language] ? language : "uz";
    localStorage.setItem("travelWorldLanguage", selected);
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      if (translations[selected][key] !== undefined) {
        element.textContent = translations[selected][key];
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-aria-label");
      if (translations[selected][key] !== undefined) {
        element.setAttribute("aria-label", translations[selected][key]);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-placeholder");
      if (translations[selected][key] !== undefined) {
        element.placeholder = translations[selected][key];
      }
    });

    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.classList.toggle(
        "language-active",
        button.getAttribute("data-language") === selected
      );
    });

    window.dispatchEvent(new CustomEvent("travelWorldLanguageChanged", {
      detail: { language: selected, translations: translations[selected] }
    }));
  }

  window.TravelWorldI18n = {
    translations: translations,
    getLanguage: getLanguage,
    applyLanguage: applyLanguage,
    t: function (key) {
      return translations[getLanguage()][key] || key;
    }
  };


  function addLanguageControls() {
    if (!document.getElementById("travel-world-language-style")) {
      const style = document.createElement("style");
      style.id = "travel-world-language-style";
      style.textContent = `
        .tw-language-controls {
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 8px;
        }
        .tw-language-controls button {
          padding: 7px 10px;
          border: 1px solid #1688e8;
          border-radius: 8px;
          background: white;
          color: #1688e8;
          font-weight: 700;
          cursor: pointer;
        }
        .tw-language-controls button.language-active {
          color: white;
          background: #1688e8;
        }
        @media (max-width: 700px) {
          .tw-language-controls { flex-wrap: wrap; }
        }
      `;
      document.head.appendChild(style);
    }

    document.querySelectorAll(".navbar, .admin-header nav").forEach(function (header) {
      if (!header.querySelector("[data-language]")) {
        const controls = document.createElement("div");
        controls.className = "tw-language-controls";
        controls.setAttribute("aria-label", "Choose language");

        [
          ["uz", "UZ"],
          ["ru", "RU"],
          ["en", "EN"]
        ].forEach(function (item) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = item[1];
          button.setAttribute("data-language", item[0]);
          button.setAttribute("aria-label", item[1]);
          controls.appendChild(button);
        });

        header.appendChild(controls);
      }
    });

    const navKeys = {
      "index.html": "home",
      "destinations.html": "destinations",
      "tours.html": "tours",
      "hotels.html": "hotels"
    };

    document.querySelectorAll(".navbar a[href]").forEach(function (link) {
      const href = link.getAttribute("href").split("#")[0];
      if (navKeys[href]) {
        link.setAttribute("data-i18n", navKeys[href]);
      } else if (link.getAttribute("href") === "index.html#contact") {
        link.setAttribute("data-i18n", "contact");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    addLanguageControls();

    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-language"));
      });
    });

    applyLanguage(getLanguage());
  });
})();
