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
      homeHotelsLabel: "SIZ UCHUN TANLANGAN",
      homeHotelsTitle: "Mashhur mehmonxonalar",
      homeHotelsDescription: "Sayohatingiz davomida qulaylik va unutilmas taassurotlar uchun eng yaxshi maskanlar.",
      servicesEyebrow: "TRAVEL WORLD IMKONIYATLARI",
      servicesTitle: "Sayohatingiz uchun barcha imkoniyatlar",
      servicesDescription: "Yangi manzillarni kashf eting, qulay mehmonxonalarni tanlang va unutilmas sayohatni biz bilan rejalashtiring.",
      serviceDestinationsLabel: "YANGI MANZILLAR",
      serviceDestinationsTitle: "Sayohat yo‘nalishlari",
      serviceDestinationsDescription: "Orzuingizdagi shahar va mamlakatlarni kashf eting.",
      serviceDestinationsLink: "Yo‘nalishlarni ko‘rish ↗",
      serviceHotelsLabel: "QULAY DAM OLISH",
      serviceHotelsTitle: "Tanlangan mehmonxonalar",
      serviceHotelsDescription: "Sayohatingiz uchun mos va qulay maskanlarni toping.",
      serviceHotelsLink: "Mehmonxonalarni ko‘rish ↗",
      serviceToursLabel: "UNUTILMAS TAASSUROTLAR",
      serviceToursTitle: "Sayohat turlari",
      serviceToursDescription: "O‘zingizga mos sayohat turini tanlang.",
      serviceToursLink: "Turlarni ko‘rish ↗",
      allHotels: "Barcha mehmonxonalarni ko‘rish →",
      hotelsLoading: "Mehmonxonalar yuklanmoqda...",
      noHotels: "Hozircha mehmonxonalar mavjud emas.",
      hotelsLoadError: "Mehmonxonalarni yuklab bo‘lmadi. Backend server ishlayotganini tekshiring.",
      hotelFallbackDescription: "Qulay va maroqli dam olish uchun mehmonxona.",
      perNightLabel: "bir kecha uchun",
      details: "Batafsil",
      bookNow: "Bron qilish",
      hotel: "Mehmonxona",
      checkPrice: "Narxni tekshiring",
      perNight: "so‘m / tun",
      ratingUnavailable: "⭐ Reyting mavjud emas",
      bookingTitle: "Mehmonxonani bron qilish",
      customerFirstName: "Ism",
      customerLastName: "Familiya",
      customerEmail: "Email manzili",
      customerPhoto: "Shaxsni tasdiqlovchi surat",
      customerPhotoHint: "JPEG, PNG yoki WebP. Maksimal hajm: 5 MB.",
      customerDetailsRequired: "Ism, familiya va emailni kiriting.",
      customerEmailInvalid: "Email manzilini to‘g‘ri kiriting.",
      customerPhotoRequired: "Suratingizni yuklang.",
      customerPhotoInvalid: "Faqat JPEG, PNG yoki WebP surat yuklash mumkin.",
      customerPhotoTooLarge: "Surat hajmi 5 MB dan oshmasligi kerak.",
      arrivalDate: "Kelish sanasi",
      departureDate: "Ketish sanasi",
      guestCount: "Mehmonlar soni",
      guest: "kishi",
      estimatedTotal: "Taxminiy umumiy narx:",
      selectDates: "Sanalarni tanlang",
      confirmBooking: "Bronni tasdiqlash",
      selectRoom: "Xona turini tanlang",
      selectRoomPlaceholder: "Xonani tanlang",
      roomSelection: "Xona turini tanlang",
      roomBedType: "Yotoq turi",
      roomCapacity: "Sig‘imi",
      roomArea: "Xona maydoni",
      roomAmenities: "Xona qulayliklari",
      roomCapacityError: "Tanlangan xona sig‘imidan ortiq mehmon kiritildi.",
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
      authLoginTitle: 'Tizimga kirish',
      authLoginSubtitle: 'Travel World hisobingizga kiring va bronlaringizni ko‘ring.',
      authRegisterTitle: 'Hisob yaratish',
      authRegisterDescription: 'Travel World sayohat xizmatlaridan foydalanish uchun ro‘yxatdan o‘ting.',
      authName: 'Ismingiz',
      authEmail: 'Email manzilingiz',
      authPassword: 'Parol',
      authPasswordPlaceholder: 'Parolingizni kiriting',
      authPasswordHint: 'Kamida 8 ta belgi',
      authLoginButton: 'Kirish',
      authChecking: 'Tekshirilmoqda...',
      authLoginError: 'Tizimga kirishda xatolik yuz berdi.',
      authTokenMissing: 'Server javobida token topilmadi.',
      authLoginSuccess: 'Kirish muvaffaqiyatli! Bronlaringiz ochilmoqda.',
      authRegisterButton: 'Ro‘yxatdan o‘tish',
      authRegistering: 'Ro‘yxatdan o‘tilmoqda...',
      authRegisterError: 'Ro‘yxatdan o‘tish amalga oshmadi.',
      authRegisterTokenMissing: 'Server token qaytarmadi.',
      authRegisterSuccess: 'Ro‘yxatdan o‘tish muvaffaqiyatli!',
      authServerError: 'Server bilan bog‘lanib bo‘lmadi.',
      authNoAccount: 'Hisobingiz yo‘qmi?',
      authHasAccount: 'Hisobingiz bormi?',
      authRegisterLink: 'Ro‘yxatdan o‘ting',
      authSignInLink: 'Tizimga kiring',
      authHome: 'Bosh sahifa',
      authDestinations: 'Manzillar',
      authHotels: 'Mehmonxonalar',
      authMyBookings: 'Bronlarim',
      toursHeroEyebrow: "TRAVEL WORLD",
      toursHeroTitle: "Orzuingizdagi sayohatni tanlang",
      toursHeroDescription: "Eng qiziqarli yo‘nalishlar uchun maxsus sayohat turlarini kashf eting.",
      toursSectionLabel: "SAYOHAT TURLARI",
      toursPopular: "Mashhur turlar",
      tourBadgePopular: "Mashhur",
      tourBadgeTop: "Top",
      tourBadgePremium: "Premium",
      tourBadgeNew: "Yangi",
      tourCountryUzbekistan: "O‘zbekiston",
      tourCountryTurkey: "Turkiya",
      tourCountryUAE: "Birlashgan Arab Amirliklari",
      tourCountryFrance: "Fransiya",
      tourSamarkandTitle: "Samarqand tarixiy sayohati",
      tourSamarkandDescription: "Registon maydoni, qadimiy madrasalar va Samarqandning tarixiy obidalarini kashf eting.",
      tourIstanbulTitle: "Istanbul sayohati",
      tourIstanbulDescription: "Tarixiy masjidlar, Bosfor bo‘g‘ozi va Istanbulning mashhur maskanlarini tomosha qiling.",
      tourDubaiTitle: "Dubai premium sayohati",
      tourDubaiDescription: "Zamonaviy arxitektura, mashhur diqqatga sazovor joylar va unutilmas dam olish.",
      tourParisTitle: "Paris madaniy sayohati",
      tourParisDescription: "Eyfel minorasi, mashhur muzeylar va Parijning go‘zal ko‘chalarini kashf eting.",
      tourStartingPrice: "Boshlang‘ich narx",
      tourDetails: "Batafsil",

      destHeroTitle: "Dunyoni biz bilan kashf eting",

      destHeroDescription: "Tarixiy shaharlardan zamonaviy megapolislargacha o‘zingizga mos sayohat yo‘nalishini tanlang. Yangi manzillar va unutilmas taassuroflar sizni kutmoqda!",

      destSectionLabel: "SAYOHATINGIZNI REJALASHTIRING",

      destSectionTitle: "Sayohat yo‘nalishlari",

      destSectionHint: "O‘zingizga yoqqan shaharni tanlang.",

      destSearchPlaceholder: "Shahar yoki mamlakat nomini qidiring...",

      destSearchAria: "Yo‘nalishlarni qidirish",

      destLoading: "Yo‘nalishlar yuklanmoqda...",

      destNoResults: "Bu nom bo‘yicha yo‘nalish topilmadi. Boshqa nomni kiriting.",

      destLoadError: "Yo‘nalishlarni yuklab bo‘lmadi. Backend server ishlayotganini tekshiring.",

      destUnnamed: "Nomsiz yo‘nalish",

      destFallbackDescription: "Bu yo‘nalish haqida ma’lumot tez orada qo‘shiladi.",

      destDetails: "Batafsil",

      destCityTashkent: "Toshkent",

      destCitySamarkand: "Samarqand",

      destCityBukhara: "Buxoro",

      destCityIstanbul: "Istanbul",

      destCityDubai: "Dubai",

      destCityParis: "Paris",

      destCountryUzbekistan: "O‘zbekiston",

      destCountryTurkey: "Turkiya",

      destCountryUAE: "BAA",

      destCountryFrance: "Fransiya",

      destDescTashkent: "O‘zbekistonning zamonaviy poytaxti.",

      destDescSamarkand: "Tarixiy obidalar va qadimiy me’morchilik shahri.",

      destDescBukhara: "Qadimiy tarix va Sharq me’morchiligi bilan mashhur shahar.",

      destDescIstanbul: "Osiyo va Yevropani bog‘lab turuvchi mashhur shahar.",

      destDescDubai: "Zamonaviy arxitektura va hashamatli sayohatlar shahri.",

      destDescParis: "San’at, moda va tarix bilan mashhur Yevropa shahri.",

      destinationBack: "← Yo‘nalishlarga qaytish",
      destinationViewTours: "Turlarni ko‘rish",
      destinationOtherDestinations: "Boshqa yo‘nalishlar",
      destinationNotFoundTitle: "Yo‘nalish topilmadi",
      destinationNotFoundText: "Bunday yo‘nalish mavjud emas.",
      destinationLoadErrorTitle: "Ma’lumotlarni yuklab bo‘lmadi",
      destinationLoadErrorText: "Backend ishlayotganini tekshirib, sahifani qayta oching.",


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
      homeHotelsLabel: "ВЫБРАНО ДЛЯ ВАС",
      homeHotelsTitle: "Популярные отели",
      homeHotelsDescription: "Лучшие места для комфортного отдыха и незабываемых впечатлений во время путешествия.",
      servicesEyebrow: "ВОЗМОЖНОСТИ TRAVEL WORLD",
      servicesTitle: "Все возможности для вашего путешествия",
      servicesDescription: "Открывайте новые направления, выбирайте комфортные отели и планируйте незабываемое путешествие вместе с нами.",
      serviceDestinationsLabel: "НОВЫЕ НАПРАВЛЕНИЯ",
      serviceDestinationsTitle: "Направления путешествий",
      serviceDestinationsDescription: "Откройте для себя города и страны своей мечты.",
      serviceDestinationsLink: "Смотреть направления ↗",
      serviceHotelsLabel: "КОМФОРТНЫЙ ОТДЫХ",
      serviceHotelsTitle: "Подборка отелей",
      serviceHotelsDescription: "Найдите подходящие и комфортные места для своего путешествия.",
      serviceHotelsLink: "Смотреть отели ↗",
      serviceToursLabel: "НЕЗАБЫВАЕМЫЕ ВПЕЧАТЛЕНИЯ",
      serviceToursTitle: "Туры",
      serviceToursDescription: "Выберите путешествие, которое подходит именно вам.",
      serviceToursLink: "Смотреть туры ↗",
      allHotels: "Посмотреть все отели →",
      hotelsLoading: "Загрузка отелей...",
      noHotels: "Пока нет доступных отелей.",
      hotelsLoadError: "Не удалось загрузить отели. Проверьте работу сервера.",
      hotelFallbackDescription: "Отель для комфортного и приятного отдыха.",
      perNightLabel: "за одну ночь",
      details: "Подробнее",
      bookNow: "Забронировать",
      hotel: "Отель",
      checkPrice: "Уточните цену",
      perNight: "сум / ночь",
      ratingUnavailable: "⭐ Рейтинг недоступен",
      bookingTitle: "Бронирование отеля",
      customerFirstName: "Имя",
      customerLastName: "Фамилия",
      customerEmail: "Адрес электронной почты",
      customerPhoto: "Фото для подтверждения личности",
      customerPhotoHint: "JPEG, PNG или WebP. Максимальный размер: 5 МБ.",
      customerDetailsRequired: "Введите имя, фамилию и электронную почту.",
      customerEmailInvalid: "Введите корректный адрес электронной почты.",
      customerPhotoRequired: "Загрузите свою фотографию.",
      customerPhotoInvalid: "Разрешены только изображения JPEG, PNG или WebP.",
      customerPhotoTooLarge: "Размер фотографии не должен превышать 5 МБ.",
      arrivalDate: "Дата заезда",
      departureDate: "Дата выезда",
      guestCount: "Количество гостей",
      guest: "чел.",
      estimatedTotal: "Предварительная общая стоимость:",
      selectDates: "Выберите даты",
      confirmBooking: "Подтвердить бронирование",
      selectRoom: "Выберите номер",
      selectRoomPlaceholder: "Выберите номер",
      roomSelection: "Выберите тип номера",
      roomBedType: "Тип кровати",
      roomCapacity: "Вместимость",
      roomArea: "Площадь номера",
      roomAmenities: "Удобства номера",
      roomCapacityError: "Количество гостей превышает вместимость выбранного номера.",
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
      authLoginTitle: 'Вход в систему',
      authLoginSubtitle: 'Войдите в свой аккаунт Travel World и просмотрите бронирования.',
      authRegisterTitle: 'Создать аккаунт',
      authRegisterDescription: 'Зарегистрируйтесь, чтобы пользоваться туристическими услугами Travel World.',
      authName: 'Ваше имя',
      authEmail: 'Ваш адрес электронной почты',
      authPassword: 'Пароль',
      authPasswordPlaceholder: 'Введите пароль',
      authPasswordHint: 'Не менее 8 символов',
      authLoginButton: 'Войти',
      authChecking: 'Проверка...',
      authLoginError: 'Не удалось войти в систему.',
      authTokenMissing: 'В ответе сервера отсутствует токен.',
      authLoginSuccess: 'Вход выполнен! Открываем ваши бронирования.',
      authRegisterButton: 'Зарегистрироваться',
      authRegistering: 'Регистрация...',
      authRegisterError: 'Не удалось зарегистрироваться.',
      authRegisterTokenMissing: 'Сервер не вернул токен.',
      authRegisterSuccess: 'Регистрация прошла успешно!',
      authServerError: 'Не удалось связаться с сервером.',
      authNoAccount: 'Нет аккаунта?',
      authHasAccount: 'Уже есть аккаунт?',
      authRegisterLink: 'Зарегистрируйтесь',
      authSignInLink: 'Войдите в систему',
      authHome: 'Главная',
      authDestinations: 'Направления',
      authHotels: 'Отели',
      authMyBookings: 'Мои бронирования',
      toursHeroEyebrow: "TRAVEL WORLD",
      toursHeroTitle: "Выберите путешествие своей мечты",
      toursHeroDescription: "Откройте для себя специальные туры по самым интересным направлениям.",
      toursSectionLabel: "ТУРИСТИЧЕСКИЕ ТУРЫ",
      toursPopular: "Популярные туры",
      tourBadgePopular: "Популярный",
      tourBadgeTop: "Топ",
      tourBadgePremium: "Премиум",
      tourBadgeNew: "Новинка",
      tourCountryUzbekistan: "Узбекистан",
      tourCountryTurkey: "Турция",
      tourCountryUAE: "Объединённые Арабские Эмираты",
      tourCountryFrance: "Франция",
      tourSamarkandTitle: "Историческое путешествие по Самарканду",
      tourSamarkandDescription: "Откройте площадь Регистан, старинные медресе и исторические памятники Самарканда.",
      tourIstanbulTitle: "Путешествие в Стамбул",
      tourIstanbulDescription: "Посетите исторические мечети, пролив Босфор и знаменитые места Стамбула.",
      tourDubaiTitle: "Премиум-путешествие в Дубай",
      tourDubaiDescription: "Современная архитектура, известные достопримечательности и незабываемый отдых.",
      tourParisTitle: "Культурное путешествие по Парижу",
      tourParisDescription: "Откройте Эйфелеву башню, знаменитые музеи и красивые улицы Парижа.",
      tourStartingPrice: "Начальная цена",
      tourDetails: "Подробнее",

      destHeroTitle: "Откройте мир вместе с нами",

      destHeroDescription: "Выберите подходящее направление: от исторических городов до современных мегаполисов. Вас ждут новые места и незабываемые впечатления!",

      destSectionLabel: "ПЛАНИРУЙТЕ ПУТЕШЕСТВИЕ",

      destSectionTitle: "Направления путешествий",

      destSectionHint: "Выберите понравившийся город.",

      destSearchPlaceholder: "Поиск по названию города или страны...",

      destSearchAria: "Поиск направлений",

      destLoading: "Загрузка направлений...",

      destNoResults: "По этому запросу направления не найдены. Попробуйте другое название.",

      destLoadError: "Не удалось загрузить направления. Проверьте работу сервера.",

      destUnnamed: "Направление без названия",

      destFallbackDescription: "Информация об этом направлении скоро появится.",

      destDetails: "Подробнее",

      destCityTashkent: "Ташкент",

      destCitySamarkand: "Самарканд",

      destCityBukhara: "Бухара",

      destCityIstanbul: "Стамбул",

      destCityDubai: "Дубай",

      destCityParis: "Париж",

      destCountryUzbekistan: "Узбекистан",

      destCountryTurkey: "Турция",

      destCountryUAE: "ОАЭ",

      destCountryFrance: "Франция",

      destDescTashkent: "Современная столица Узбекистана.",

      destDescSamarkand: "Город исторических памятников и древней архитектуры.",

      destDescBukhara: "Город, известный своей древней историей и восточной архитектурой.",

      destDescIstanbul: "Знаменитый город, соединяющий Азию и Европу.",

      destDescDubai: "Город современной архитектуры и роскошного отдыха.",

      destDescParis: "Европейский город, известный искусством, модой и историей.",

      destinationBack: "← Вернуться к направлениям",
      destinationViewTours: "Смотреть туры",
      destinationOtherDestinations: "Другие направления",
      destinationNotFoundTitle: "Направление не найдено",
      destinationNotFoundText: "Такого направления не существует.",
      destinationLoadErrorTitle: "Не удалось загрузить данные",
      destinationLoadErrorText: "Проверьте работу сервера и обновите страницу.",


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
      homeHotelsLabel: "SELECTED FOR YOU",
      homeHotelsTitle: "Popular hotels",
      homeHotelsDescription: "The best places for comfort and unforgettable experiences during your trip.",
      servicesEyebrow: "TRAVEL WORLD EXPERIENCES",
      servicesTitle: "Everything you need for your journey",
      servicesDescription: "Discover new destinations, choose comfortable hotels, and plan an unforgettable trip with us.",
      serviceDestinationsLabel: "NEW DESTINATIONS",
      serviceDestinationsTitle: "Travel destinations",
      serviceDestinationsDescription: "Discover the cities and countries of your dreams.",
      serviceDestinationsLink: "Explore destinations ↗",
      serviceHotelsLabel: "COMFORTABLE STAYS",
      serviceHotelsTitle: "Featured hotels",
      serviceHotelsDescription: "Find comfortable places that suit your journey.",
      serviceHotelsLink: "Explore hotels ↗",
      serviceToursLabel: "UNFORGETTABLE EXPERIENCES",
      serviceToursTitle: "Travel tours",
      serviceToursDescription: "Choose a tour that matches your travel style.",
      serviceToursLink: "Explore tours ↗",
      allHotels: "View all hotels →",
      hotelsLoading: "Loading hotels...",
      noHotels: "No hotels are available yet.",
      hotelsLoadError: "Could not load hotels. Please check the backend server.",
      hotelFallbackDescription: "A hotel for a comfortable and enjoyable stay.",
      perNightLabel: "per night",
      details: "Details",
      bookNow: "Book now",
      hotel: "Hotel",
      checkPrice: "Check price",
      perNight: "UZS / night",
      ratingUnavailable: "⭐ Rating unavailable",
      bookingTitle: "Hotel booking",
      customerFirstName: "First name",
      customerLastName: "Last name",
      customerEmail: "Email address",
      customerPhoto: "Identity photo",
      customerPhotoHint: "JPEG, PNG, or WebP. Maximum size: 5 MB.",
      customerDetailsRequired: "Enter your first name, last name, and email.",
      customerEmailInvalid: "Enter a valid email address.",
      customerPhotoRequired: "Please upload your photo.",
      customerPhotoInvalid: "Only JPEG, PNG, or WebP images are allowed.",
      customerPhotoTooLarge: "The photo must not exceed 5 MB.",
      arrivalDate: "Check-in date",
      departureDate: "Check-out date",
      guestCount: "Number of guests",
      guest: "guest(s)",
      estimatedTotal: "Estimated total:",
      selectDates: "Select dates",
      confirmBooking: "Confirm booking",
      selectRoom: "Select a room",
      selectRoomPlaceholder: "Choose a room",
      roomSelection: "Select a room type",
      roomBedType: "Bed type",
      roomCapacity: "Capacity",
      roomArea: "Room size",
      roomAmenities: "Room amenities",
      roomCapacityError: "The number of guests exceeds the selected room's capacity.",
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
      authLoginTitle: 'Sign in',
      authLoginSubtitle: 'Sign in to your Travel World account and view your bookings.',
      authRegisterTitle: 'Create an account',
      authRegisterDescription: 'Register to use Travel World travel services.',
      authName: 'Your name',
      authEmail: 'Email address',
      authPassword: 'Password',
      authPasswordPlaceholder: 'Enter your password',
      authPasswordHint: 'At least 8 characters',
      authLoginButton: 'Sign in',
      authChecking: 'Checking...',
      authLoginError: 'An error occurred while signing in.',
      authTokenMissing: 'The server response did not contain a token.',
      authLoginSuccess: 'Signed in successfully! Opening your bookings.',
      authRegisterButton: 'Register',
      authRegistering: 'Registering...',
      authRegisterError: 'Registration failed.',
      authRegisterTokenMissing: 'The server did not return a token.',
      authRegisterSuccess: 'Registration successful!',
      authServerError: 'Could not connect to the server.',
      authNoAccount: 'Don’t have an account?',
      authHasAccount: 'Already have an account?',
      authRegisterLink: 'Register',
      authSignInLink: 'Sign in',
      authHome: 'Home',
      authDestinations: 'Destinations',
      authHotels: 'Hotels',
      authMyBookings: 'My bookings',
      toursHeroEyebrow: "TRAVEL WORLD",
      toursHeroTitle: "Choose the trip of your dreams",
      toursHeroDescription: "Discover special travel packages to the most exciting destinations.",
      toursSectionLabel: "TRAVEL TOURS",
      toursPopular: "Popular tours",
      tourBadgePopular: "Popular",
      tourBadgeTop: "Top",
      tourBadgePremium: "Premium",
      tourBadgeNew: "New",
      tourCountryUzbekistan: "Uzbekistan",
      tourCountryTurkey: "Turkey",
      tourCountryUAE: "United Arab Emirates",
      tourCountryFrance: "France",
      tourSamarkandTitle: "Historical Samarkand tour",
      tourSamarkandDescription: "Discover Registan Square, ancient madrasahs and Samarkand’s historic landmarks.",
      tourIstanbulTitle: "Istanbul tour",
      tourIstanbulDescription: "Explore historic mosques, the Bosphorus Strait and Istanbul’s famous attractions.",
      tourDubaiTitle: "Dubai premium tour",
      tourDubaiDescription: "Modern architecture, famous attractions and an unforgettable holiday.",
      tourParisTitle: "Cultural Paris tour",
      tourParisDescription: "Discover the Eiffel Tower, famous museums and the beautiful streets of Paris.",
      tourStartingPrice: "Starting price",
      tourDetails: "View details",

      destHeroTitle: "Discover the world with us",

      destHeroDescription: "Choose your ideal destination, from historic cities to modern metropolises. New places and unforgettable experiences are waiting for you!",

      destSectionLabel: "PLAN YOUR JOURNEY",

      destSectionTitle: "Travel destinations",

      destSectionHint: "Choose a city you would like to visit.",

      destSearchPlaceholder: "Search by city or country name...",

      destSearchAria: "Search destinations",

      destLoading: "Loading destinations...",

      destNoResults: "No destinations found for this search. Try another name.",

      destLoadError: "Could not load destinations. Please check that the backend server is running.",

      destUnnamed: "Unnamed destination",

      destFallbackDescription: "Information about this destination will be added soon.",

      destDetails: "View details",

      destCityTashkent: "Tashkent",

      destCitySamarkand: "Samarkand",

      destCityBukhara: "Bukhara",

      destCityIstanbul: "Istanbul",

      destCityDubai: "Dubai",

      destCityParis: "Paris",

      destCountryUzbekistan: "Uzbekistan",

      destCountryTurkey: "Turkey",

      destCountryUAE: "UAE",

      destCountryFrance: "France",

      destDescTashkent: "The modern capital of Uzbekistan.",

      destDescSamarkand: "A city of historic landmarks and ancient architecture.",

      destDescBukhara: "A city famous for its ancient history and Eastern architecture.",

      destDescIstanbul: "A famous city connecting Asia and Europe.",

      destDescDubai: "A city of modern architecture and luxury travel.",

      destDescParis: "A European city renowned for art, fashion and history.",

      destinationBack: "← Back to destinations",
      destinationViewTours: "View tours",
      destinationOtherDestinations: "Other destinations",
      destinationNotFoundTitle: "Destination not found",
      destinationNotFoundText: "This destination does not exist.",
      destinationLoadErrorTitle: "Unable to load information",
      destinationLoadErrorText: "Check the backend server and reload the page.",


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
          ["uz", "🇺🇿 UZ", "O‘zbek tili"],
          ["ru", "🇷🇺 RU", "Русский язык"],
          ["en", "🇬🇧 EN", "English"]
        ].forEach(function (item) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = item[1];
          button.setAttribute("data-language", item[0]);
          button.setAttribute("aria-label", item[2]);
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

    document.querySelectorAll(".navbar a[href]:not(.logo)").forEach(function (link) {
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

    const languageLabels = {
      uz: ["🇺🇿 UZ", "O‘zbek tili"],
      ru: ["🇷🇺 RU", "Русский язык"],
      en: ["🇬🇧 EN", "English"]
    };

    document.querySelectorAll("[data-language]").forEach(function (button) {
      const language = button.getAttribute("data-language");
      if (languageLabels[language]) {
        button.textContent = languageLabels[language][0];
        button.setAttribute("aria-label", languageLabels[language][1]);
      }
    });

    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () {
        applyLanguage(button.getAttribute("data-language"));
      });
    });

    applyLanguage(getLanguage());
  });
})();
