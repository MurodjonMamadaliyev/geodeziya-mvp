
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { uzExtra, ruExtra, enExtra } from "./translations";

const resources = {
  uz: {
    translation: {
      home: "BOSH SAHIFA",
      geodesy: "GEODEZIYA",
      gis: "GIS",
      map: "XARITA",
      mapNomenclature: "NOMENKLATURA",
      projects: "LOYIHALAR",
      contact: "ALOQA",

      homePage: {
        homeEyebrow: "GEOMAKONIY FAN / ANIQLIK ASOSIDA",
        homeKicker: "O‘LCHANG. ANGLANG. KASHF ETING.",
        heroTitle1: "O‘zgaruvchan",
        heroTitle2: "dunyo uchun",
        heroTitle3: "aniqlik.",
        heroDescription:
          "Geodeziya, geoinformatika va zamonaviy geofazoviy texnologiyalar orqali dunyoni o‘rganamiz — aniq dala o‘lchovlaridan tortib, aqlli xaritalar va 3D modellargacha.",
        exploreProjects: "LOYIHALARNI KO‘RISH",
        getInTouch: "BOG‘LANISH",
        heroImageAlt: "Yuqoridan ko‘rinadigan keng tabiiy manzara",
        fieldReference: "DALA KOORDINATALARI",
        spatialPerspective: "GEOMAKONIY TAJRIBA",
        scienceTechnologyAccuracy: "FAN · TEXNOLOGIYA · ANIQLIK",
        scrollToExplore: "KO‘RISH UCHUN PASTGA TUSHING",
        ourApproach: "BIZNING YONDASHUVIMIZ",
        introTitle: "Makonni anglash",
        introTitleEmphasis: "aniq ma’lumotdan boshlanadi.",
        introDescription:
          "Geodeziya va geoinformatika o‘lchash fanini raqamli texnologiyalar bilan bog‘laydi. Biz atrofimizdagi dunyoni tasvirlash uchun joylashuv, masofa, balandlik va geofazoviy ma’lumotlar bilan ishlaymiz.",
        discoverOurField: "SOHAMIZ BILAN TANISHING",
        coreExpertise: "ASOSIY YO‘NALISHLAR",
        ourFields: "Bizning faoliyat yo‘nalishlarimiz.",
        fieldsDescription:
          "Ishonchli ma’lumotlarni taqdim etish uchun an’anaviy geodezik usullarni zamonaviy geofazoviy vositalar bilan birlashtiramiz.",
        service1Tag: "O‘LCHASH",
        service1Title: "Yuqori aniqlikdagi geodeziya",
        service1Text:
          "GNSS orqali joylashuvni aniqlash, geodezik tayanch tarmoqlar va aniq muhandislik o‘lchovlari.",
        service1Alt: "Geodezik o‘lchash uskunalari",
        service2Tag: "GEOMAKONIY TAHLIL",
        service2Title: "Geoinformatika va GIS",
        service2Text:
          "Geofazoviy ma’lumotlar bazalari, geografik axborot tizimlari va tushunarli xarita tasvirlari.",
        service2Alt: "Zamonaviy shahar binolari",
        service3Tag: "AEROSYOMKA",
        service3Title: "Fotogrammetriya va UAV",
        service3Text:
          "Dron orqali ma’lumot yig‘ish, ortofotoplanlar yaratish va hududning uch o‘lchamli modellarini ishlab chiqish.",
        service3Alt: "Parvozdagi dron",
        exploreField: "YO‘NALISHNI KO‘RISH",
        technologyMethod: "TEXNOLOGIYA VA USUL",
        featureTitle1: "Daladan",
        featureTitle2: "raqamli dunyoga.",
        featureImageAlt: "Dramatik osmon ostidagi keng manzara",
        featureDescription:
          "Har bir ishonchli xarita sifatli ma’lumotlardan boshlanadi. Zamonaviy asboblar va puxta qayta ishlash dala kuzatuvlarini aniq raqamli ma’lumotlarga aylantiradi.",
        learnAboutGeodesy: "GEODEZIYA HAQIDA",
        howWeWork: "BIZ QANDAY ISHLAYMIZ",
        processTitle: "Puxta jarayon. Ishonchli natija.",
        processDescription:
          "Tizimli ish jarayoni dastlabki kuzatuvdan yakuniy geofazoviy mahsulotgacha aniqlikni ta’minlaydi.",
        viewOurProjects: "LOYIHALARIMIZNI KO‘RING",
        step1Title: "Dala ma’lumotlarini yig‘ish",
        step1Text:
          "GNSS qabul qilgichlari, elektron taxeometrlar va puxta dala kuzatuvlari.",
        step2Title: "Ma’lumotlarni qayta ishlash",
        step2Text:
          "Geofazoviy ma’lumotlarni tartibga solish, tekshirish va qayta ishlash.",
        step3Title: "Xaritalash va vizualizatsiya",
        step3Text:
          "Murakkab ma’lumotlarni foydali xaritalar va vizual ko‘rinishlarga aylantirish.",
        step4Title: "Tadqiqot va natijalarni taqdim etish",
        step4Text:
          "Aniq va ishonchli natijalar olish uchun zamonaviy usullardan foydalanish.",
        startConversation: "MULOQOTNI BOSHLASH",
        ctaTitle: "Loyihangiz bormi?",
        ctaDescription:
          "Geodezik o‘lchovlar, xaritalash yoki geofazoviy ma’lumotlarga oid ehtiyojlaringizni muhokama qilaylik.",
        contactOurTeam: "BIZ BILAN BOG‘LANING",
        footerBrandDescription:
          "O‘lchash, xaritalash va geofazoviy ma’lumotlar orqali dunyoni anglash.",
        footerExplore: "BO‘LIMLAR",
        footerInstitute: "INSTITUT",
        footerGetInTouch: "BOG‘LANISH",
        gisUav: "GIS VA UAV",
        about: "BIZ HAQIMIZDA",
        research: "TADQIQOTLAR",
        publications: "NASHRLAR",
        standards: "STANDARTLAR",
        location: "Toshkent, O‘zbekiston",
        sendInquiry: "MUROJAAT YUBORISH",
        copyrightText: "GEODEZIYA VA GEOINFORMATIKA INSTITUTI",
        privacyPolicy: "MAXFIYLIK SIYOSATI",
        termsOfService: "FOYDALANISH SHARTLARI",
        designedForPrecision: "ANIQLIK UCHUN YARATILGAN",
      },
      ...uzExtra,
    },
  },

  ru: {
    translation: {
      home: "ГЛАВНАЯ",
      geodesy: "ГЕОДЕЗИЯ",
      gis: "ГИС",
      map: "КАРТА",
      mapNomenclature: "НОМЕНКЛАТУРА",
      projects: "ПРОЕКТЫ",
      contact: "КОНТАКТЫ",
      homePage: {
        homeEyebrow: "ГЕОПРОСТРАНСТВЕННАЯ НАУКА / ТОЧНОСТЬ",
        homeKicker: "ИЗМЕРЯЙТЕ. ПОНИМАЙТЕ. ОТКРЫВАЙТЕ.",
        heroTitle1: "Точность для",
        heroTitle2: "меняющегося",
        heroTitle3: "мира.",
        heroDescription:
          "Изучаем мир с помощью геодезии, геоинформатики и современных геопространственных технологий — от точных полевых измерений до интеллектуальных карт и 3D-моделей.",
        exploreProjects: "НАШИ ПРОЕКТЫ",
        getInTouch: "СВЯЗАТЬСЯ",
        heroImageAlt: "Обширный природный ландшафт, вид сверху",
        fieldReference: "ПОЛЕВЫЕ КООРДИНАТЫ",
        spatialPerspective: "ГЕОПРОСТРАНСТВЕННЫЙ ВЗГЛЯД",
        scienceTechnologyAccuracy: "НАУКА · ТЕХНОЛОГИИ · ТОЧНОСТЬ",
        scrollToExplore: "ПРОКРУТИТЕ ВНИЗ",
        ourApproach: "НАШ ПОДХОД",
        introTitle: "Понимание пространства",
        introTitleEmphasis: "начинается с точной информации.",
        introDescription:
          "Геодезия и геоинформатика объединяют науку измерений с цифровыми технологиями. Мы работаем с местоположением, расстояниями, высотами и пространственными данными, чтобы описывать окружающий мир.",
        discoverOurField: "УЗНАТЬ О НАШЕЙ ОБЛАСТИ",
        coreExpertise: "КЛЮЧЕВЫЕ НАПРАВЛЕНИЯ",
        ourFields: "Наши направления деятельности.",
        fieldsDescription:
          "Мы объединяем традиционные методы измерений с современными геопространственными инструментами для получения надёжной информации.",
        service1Tag: "ИЗМЕРЕНИЯ",
        service1Title: "Высокоточная геодезия",
        service1Text:
          "GNSS-позиционирование, геодезические опорные сети и точные инженерные измерения.",
        service1Alt: "Геодезическое оборудование",
        service2Tag: "ПРОСТРАНСТВЕННЫЙ АНАЛИЗ",
        service2Title: "Геоинформатика и GIS",
        service2Text:
          "Пространственные базы данных, географические информационные системы и наглядная визуализация карт.",
        service2Alt: "Современные городские здания",
        service3Tag: "АЭРОСЪЁМКА",
        service3Title: "Фотограмметрия и UAV",
        service3Text:
          "Сбор данных с помощью дронов, создание ортофотопланов и трёхмерных моделей местности.",
        service3Alt: "Дрон в полёте",
        exploreField: "ИЗУЧИТЬ НАПРАВЛЕНИЕ",
        technologyMethod: "ТЕХНОЛОГИИ И МЕТОДЫ",
        featureTitle1: "От полевых",
        featureTitle2: "измерений к цифровому миру.",
        featureImageAlt: "Широкий пейзаж под выразительным небом",
        featureDescription:
          "Каждая надёжная карта начинается с качественных данных. Современные приборы и тщательная обработка превращают полевые наблюдения в точную цифровую информацию.",
        learnAboutGeodesy: "О ГЕОДЕЗИИ",
        howWeWork: "КАК МЫ РАБОТАЕМ",
        processTitle: "Продуманный процесс. Надёжный результат.",
        processDescription:
          "Структурированный рабочий процесс обеспечивает ясность от первых наблюдений до готового пространственного продукта.",
        viewOurProjects: "НАШИ ПРОЕКТЫ",
        step1Title: "Сбор полевых данных",
        step1Text:
          "GNSS-приёмники, электронные тахеометры и тщательные полевые наблюдения.",
        step2Title: "Обработка данных",
        step2Text:
          "Организация, проверка и обработка геопространственной информации.",
        step3Title: "Картографирование и визуализация",
        step3Text:
          "Преобразование сложных наборов данных в полезные карты и визуальные материалы.",
        step4Title: "Исследования и представление результатов",
        step4Text:
          "Применение современных методов для получения точных и надёжных результатов.",
        startConversation: "НАЧАТЬ ОБСУЖДЕНИЕ",
        ctaTitle: "У вас есть проект?",
        ctaDescription:
          "Давайте обсудим ваши задачи в области геодезии, картографии и пространственных данных.",
        contactOurTeam: "СВЯЗАТЬСЯ С НАМИ",
        footerBrandDescription:
          "Понимание нашего мира через измерения, картографирование и пространственные данные.",
        footerExplore: "РАЗДЕЛЫ",
        footerInstitute: "ИНСТИТУТ",
        footerGetInTouch: "КОНТАКТЫ",
        gisUav: "GIS И UAV",
        about: "О НАС",
        research: "ИССЛЕДОВАНИЯ",
        publications: "ПУБЛИКАЦИИ",
        standards: "СТАНДАРТЫ",
        location: "Ташкент, Узбекистан",
        sendInquiry: "ОТПРАВИТЬ ЗАПРОС",
        copyrightText: "ИНСТИТУТ ГЕОДЕЗИИ И ГЕОИНФОРМАТИКИ",
        privacyPolicy: "ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ",
        termsOfService: "УСЛОВИЯ ИСПОЛЬЗОВАНИЯ",
        designedForPrecision: "СОЗДАНО ДЛЯ ТОЧНОСТИ",
      },
      ...ruExtra,
    },
  },

  en: {
    translation: {
      home: "HOME",
      geodesy: "GEODESY",
      gis: "GIS",
      map: "MAP",
      mapNomenclature: "NOMENCLATURE",
      projects: "PROJECTS",
      contact: "CONTACT",
      homePage: {
        homeEyebrow: "GEOSPATIAL SCIENCE / BUILT ON PRECISION",
        homeKicker: "MEASURE. UNDERSTAND. DISCOVER.",
        heroTitle1: "Precision for",
        heroTitle2: "a changing",
        heroTitle3: "world.",
        heroDescription:
          "Exploring the world through geodesy, geoinformatics and advanced spatial technologies — from precise field measurements to intelligent maps and 3D models.",
        exploreProjects: "EXPLORE PROJECTS",
        getInTouch: "GET IN TOUCH",
        heroImageAlt: "Expansive natural landscape viewed from above",
        fieldReference: "FIELD REFERENCE",
        spatialPerspective: "SPATIAL PERSPECTIVE",
        scienceTechnologyAccuracy: "SCIENCE · TECHNOLOGY · ACCURACY",
        scrollToExplore: "SCROLL TO EXPLORE",
        ourApproach: "OUR APPROACH",
        introTitle: "Understanding space begins with",
        introTitleEmphasis: "accurate information.",
        introDescription:
          "Geodesy and geoinformatics connect measurement science with digital technologies. We work with location, distance, elevation and spatial data to describe the world around us.",
        discoverOurField: "DISCOVER OUR FIELD",
        coreExpertise: "CORE EXPERTISE",
        ourFields: "Our fields of work.",
        fieldsDescription:
          "Combining established surveying methods with modern geospatial tools to deliver reliable information.",
        service1Tag: "MEASUREMENT",
        service1Title: "High-Precision Geodesy",
        service1Text:
          "GNSS positioning, geodetic control networks and accurate engineering surveys.",
        service1Alt: "Surveying field equipment",
        service2Tag: "SPATIAL INTELLIGENCE",
        service2Title: "Geoinformatics & GIS",
        service2Text:
          "Spatial databases, geographic information systems and clear map visualizations.",
        service2Alt: "Modern city buildings",
        service3Tag: "AERIAL MAPPING",
        service3Title: "Photogrammetry & UAV",
        service3Text:
          "Drone data capture, orthophoto production and three-dimensional terrain models.",
        service3Alt: "Drone in flight",
        exploreField: "EXPLORE FIELD",
        technologyMethod: "TECHNOLOGY & METHOD",
        featureTitle1: "From the field",
        featureTitle2: "to the digital world.",
        featureImageAlt: "Wide landscape under a dramatic sky",
        featureDescription:
          "Every reliable map begins with quality data. Modern instruments and careful processing convert field observations into accurate digital information.",
        learnAboutGeodesy: "LEARN ABOUT GEODESY",
        howWeWork: "HOW WE WORK",
        processTitle: "A considered process. Reliable results.",
        processDescription:
          "A structured workflow maintains clarity from the first observation to the final spatial product.",
        viewOurProjects: "VIEW OUR PROJECTS",
        step1Title: "Field data collection",
        step1Text:
          "GNSS receivers, total stations and careful field observations.",
        step2Title: "Data processing",
        step2Text:
          "Organizing, checking and processing geospatial information.",
        step3Title: "Mapping & visualization",
        step3Text:
          "Turning complex datasets into useful maps and visual outputs.",
        step4Title: "Research & delivery",
        step4Text:
          "Applying modern methods to produce clear, reliable results.",
        startConversation: "START A CONVERSATION",
        ctaTitle: "Have a project in mind?",
        ctaDescription:
          "Let's discuss your surveying, mapping or spatial data needs.",
        contactOurTeam: "CONTACT OUR TEAM",
        footerBrandDescription:
          "Understanding our world through measurement, mapping and spatial data.",
        footerExplore: "EXPLORE",
        footerInstitute: "INSTITUTE",
        footerGetInTouch: "GET IN TOUCH",
        gisUav: "GIS & UAV",
        about: "ABOUT",
        research: "RESEARCH",
        publications: "PUBLICATIONS",
        standards: "STANDARDS",
        location: "Tashkent, Uzbekistan",
        sendInquiry: "SEND AN INQUIRY",
        copyrightText: "INSTITUTE OF GEODESY & GEOINFORMATICS",
        privacyPolicy: "PRIVACY POLICY",
        termsOfService: "TERMS OF SERVICE",
        designedForPrecision: "DESIGNED FOR PRECISION",
      },
      ...enExtra,
    },
  },
};

// Brauzerda saqlangan tilni xavfsiz olish
const getSavedLanguage = () => {
  try {
    const savedLanguage = localStorage.getItem("site-language");

    return ["uz", "ru", "en"].includes(savedLanguage)
      ? savedLanguage
      : "uz";
  } catch {
    return "uz";
  }
};

// i18next sozlamalari
i18n.use(initReactI18next).init({
  resources,

  lng: getSavedLanguage(),

  fallbackLng: "uz",

  supportedLngs: ["uz", "ru", "en"],

  interpolation: {
    escapeValue: false,
  },

  returnNull: false,

  returnEmptyString: false,
});

const applyDocumentLanguage = (language) => {
  const normalizedLanguage = ["uz", "ru", "en"].includes(language)
    ? language
    : "uz";

  document.documentElement.lang = normalizedLanguage;
};

applyDocumentLanguage(i18n.language);
i18n.on("languageChanged", applyDocumentLanguage);

export default i18n;
