/* ==========================================================================
   Ochoa Hair Salon — Interactive Behavior & Bilingual EN/ES Engine (TS)
   3626 Williamson Rd, Roanoke, VA 24012 · (540) 526-5503
   ========================================================================== */

type Lang = "en" | "es";

interface I18nDict {
  [key: string]: string | ((timeStr: string) => string);
  statusOpen: (closeStr: string) => string;
  statusClosedToday: (openStr: string) => string;
  statusClosedNext: (openStr: string) => string;
  errName: string;
}

const SHOP_PHONE_E164 = "+15405265503";

// Verified Hours (Eastern Time): Mon-Fri 9:00 AM - 7:30 PM | Sat-Sun 9:00 AM - 9:00 PM
const HOURS: Record<number, [number, number]> = {
  0: [9 * 60, 21 * 60], // Sun: 9:00 AM – 9:00 PM
  1: [9 * 60, 19 * 60 + 30], // Mon: 9:00 AM – 7:30 PM
  2: [9 * 60, 19 * 60 + 30], // Tue: 9:00 AM – 7:30 PM
  3: [9 * 60, 19 * 60 + 30], // Wed: 9:00 AM – 7:30 PM
  4: [9 * 60, 19 * 60 + 30], // Thu: 9:00 AM – 7:30 PM
  5: [9 * 60, 19 * 60 + 30], // Fri: 9:00 AM – 7:30 PM
  6: [9 * 60, 21 * 60], // Sat: 9:00 AM – 9:00 PM
};

const I18N: Record<Lang, I18nDict> = {
  en: {
    skip: "Skip to main content",
    brandSub: "Salon & Barbershop · Williamson Rd",
    navCraft: "Craft",
    navServices: "Services",
    navStudio: "Late Hours",
    navGallery: "Lookbook",
    navReviews: "Reviews",
    navVisit: "Visit",
    bookChair: "Request a Chair",
    langLabel: "Language / Idioma",
    callNow: "Call (540) 526-5503",
    cashPill: "Cash Only · Please Bring Cash",
    heroWelcome: "Bienvenidos · 3626 Williamson Rd · Roanoke, VA",
    heroTitle: "Sharp Fades.<br /><em>Late-Night Chairs.</em>",
    heroLead:
      "Bilingual hair salon and barbershop on Williamson Road built for the whole family. Precision skin fades, clean beard trims, women’s cuts, curls, and kids’ styles—open every day with late weekend hours until 9:00 PM.",
    reserveChair: "Request a Chair",
    viewMenu: "Explore Services",
    proofRatingKey: "Roanoke Rating",
    proofRatingVal: "4.5★ Across 103+ Reviews",
    proofHoursKey: "Late-Night Weekends",
    proofHoursVal: "Mon–Fri 9–7:30 · Sat–Sun Until 9 PM",
    proofCashKey: "Payment Heads-Up",
    proofCashVal: "Cash-Only Salon · Honest Local Rates",
    proofLangKey: "Bilingual Floor",
    proofLangVal: "English & Español · Family Friendly",
    headsCashLabel: "Cash-Only Heads-Up:",
    headsCashText: "Please bring cash for your cut or styling session.",
    headsBackLabel: "Finding the Door:",
    headsBackText: "3626 Williamson Rd — entrance is around the back of the building.",
    headsPhotoLabel: "Pro Tip:",
    headsPhotoText: "Bring a reference photo so your stylist matches your exact look.",
    craftEyebrow: "The Ochoa Standard",
    craftTitle: "One Neighborhood Floor for Every Cut",
    craftIntro:
      "Whether you’re stopping in after a late shift on Saturday night or bringing the whole family on Sunday afternoon, our multi-chair bilingual crew delivers sharp work at fair Roanoke prices.",
    craft1Title: "Skin Fades & Tapers",
    craft1Text:
      "Zero-blends, mid-drop fades, classic tapers, and razor line-ups executed cleanly for men and teens.",
    craft2Title: "Beard Trims & Line-Ups",
    craft2Text:
      "Balanced cheek lines, neck sculpting, sideburn fades, and crisp straight-razor edge work.",
    craft3Title: "Family & Kids’ Cuts",
    craft3Text:
      "Patient, friendly chairs where kids leave looking sharp and parents appreciate honest pricing.",
    craft4Title: "Women’s, Curls & Braids",
    craft4Text:
      "Layered women’s haircuts, curly hair shaping, color services, and neat hair braiding under one roof.",
    servicesEyebrow: "Menu of Services",
    servicesTitle: "Fades, Beard Trims & Family Salon",
    servicesIntro:
      "Walk in 7 days a week or request a chair ahead. Typical Roanoke price ranges are shown below; your barber or stylist confirms exact pricing at consultation. Cash only.",
    tabAll: "All Services",
    tabFades: "Fades & Cuts",
    tabBeard: "Beard & Razor",
    tabFamily: "Kids & Family",
    tabSalon: "Women’s & Curls",
    tagSignature: "Signature",
    tagMostPopular: "Most Requested",
    tagRazor: "Beard & Razor",
    tagFamily: "Family Favorite",
    tagSalon: "Full Salon",
    tagSpecialty: "Curls · Color · Braids",
    srv1Name: "Skin Fade, Taper & Drop Fade",
    srv1Desc:
      "Clean zero-fade, mid-drop, or low taper blended evenly into textured top work, finished with crisp ear and neckline detailing.",
    srv2Name: "Full Cut & Beard Trim Combo",
    srv2Desc:
      "Complete fade or scissor haircut paired with tapered beard shaping, symmetrical cheek lines, and a crisp razor edge-up.",
    srv3Name: "Beard Trim & Razor Line-Up",
    srv3Desc:
      "Detailed beard grooming, sideburn fade-in, clean neck and mustache shaping, and sharp straight-razor edging.",
    srv4Name: "Kids’ & Family Cuts",
    srv4Desc:
      "Patient, friendly cuts for boys, girls, and parents alike—tapers, trims, school-ready fades, and classic styles at honest neighborhood rates.",
    srv5Name: "Women’s Haircut & Layered Styling",
    srv5Desc:
      "Precision women’s cuts, face-framing layers, dry or wet trims, and polished styling tailored to your natural hair movement.",
    srv6Name: "Curly Styling, Color & Braiding",
    srv6Desc:
      "Dedicated curly hair shaping, hair coloring services, and clean hair braiding. Bring reference photos for an exact consultation at the chair.",
    requestChair: "Request Chair →",
    walkinBannerTitle: "Cash-Only Heads-Up & Late Weekend Hours Until 9:00 PM.",
    walkinBannerSub:
      "Need a fresh fade after work or a Sunday evening family cut? We stay open until 7:30 PM Mon–Fri and until 9:00 PM Sat & Sun. Please bring cash.",
    callShop: "Call (540) 526-5503",
    studioEyebrow: "Open Late · English & Español",
    studioTitle: "Built Around Real Roanoke Schedules",
    studioLead:
      "Most salons close right as your day ends. Ochoa Hair Salon keeps the lights on until 7:30 PM all week and until 9:00 PM every Saturday and Sunday—with bilingual barbers and stylists ready for walk-ins or chair requests.",
    studioCaption: "Sat & Sun open until 9:00 PM · 3626 Williamson Rd, Roanoke, VA",
    team1Title: "Jose — Client-Favorite Stylist & Barber",
    team1Role: "Praised in Roanoke reviews for detailed, efficient cuts and friendly care.",
    team2Title: "Multi-Chair Bilingual Team",
    team2Role: "Full barbershop & salon crew speaking both English and Español—request your favorite chair or take the next open seat.",
    team3Title: "Reference Photos Encouraged",
    team3Role: "Bring a photo of your ideal fade height, beard line, or layered cut so we nail the details on the first pass.",
    am1: "Open Until 9 PM Sat–Sun",
    am2: "Cash-Only Salon",
    am3: "English & Español",
    am4: "Kids & Families Welcome",
    am5: "Entrance Around the Back",
    bookWithTeam: "Request Jose or Next Open Chair",
    galleryEyebrow: "Style & Studio Lookbook",
    galleryTitle: "Craft Plates & Service Guide",
    galleryIntro:
      "Explore our monochrome & copper craft plates highlighting core services, late-night weekend hours, and arrival notes. Click any plate to inspect in the full lightbox.",
    galAll: "All Plates",
    galFades: "Fades",
    galBeard: "Beards",
    galFamily: "Family",
    galSalon: "Women’s & Curls",
    galShop: "Hours & Map",
    galExpand: "Inspect ↗",
    galLabel1: "01 · Skin Fades & Tapers",
    galLabel2: "02 · Beard & Straight Razor",
    galLabel3: "03 · Kids’ & Family Chairs",
    galLabel4: "04 · Women’s, Curls & Braids",
    galLabel5: "05 · Open Until 9 PM Weekends",
    galLabel6: "06 · 3626 Williamson Rd Guide",
    galCap1: "Plate 01 — Skin Fades & Clean Tapers: seamless zero-blends and sharp line-ups on Williamson Rd.",
    galCap2: "Plate 02 — Beard Sculpting & Razor Line-Ups: symmetrical cheek lines and crisp neckline finishes.",
    galCap3: "Plate 03 — Kids' & Family Cuts: welcoming bilingual chairs for every generation in Roanoke.",
    galCap4: "Plate 04 — Women's Haircuts, Curly Styling, Hair Color & Braiding crafted at Ochoa Hair Salon.",
    galCap5: "Plate 05 — Late-Night Weekend Hours: open Saturday & Sunday until 9:00 PM (Mon–Fri until 7:30 PM).",
    galCap6: "Plate 06 — Arrival Guide: 3626 Williamson Rd NW, entrance around the back, cash-only heads-up.",
    reviewsEyebrow: "Roanoke Reputation",
    reviewsTitle: "Trusted on Williamson Road",
    scoreMeta: "4.5★ average across 103+ customer reviews",
    rev1Badge: "Family & Kids’ Cut",
    rev1Quote: "“My son looks so handsome with his fresh cut.”",
    rev1Author: "Roanoke Parent",
    rev1Meta: "Verified Public Review · Kids’ Fade",
    rev2Badge: "Detailed & Friendly",
    rev2Quote:
      "Clients regularly highlight Jose and the welcoming floor team for efficient, detailed cuts, consistent fades, and a friendly neighborhood vibe.",
    rev2Author: "Williamson Rd Regulars",
    rev2Meta: "103+ Public Reviews · 4.5★ Rating",
    rev3Badge: "Honest Value & Tip",
    rev3Quote:
      "Known across Roanoke as a solid, budget-friendly local spot ($20–$25 basic cuts). Pro tip from regulars: bring a reference picture and cash.",
    rev3Author: "Roanoke Community",
    rev3Meta: "Local Tip · Reference Photos Welcome",
    readAllReviews: "View Ochoa Hair Salon on Google Maps →",
    visitEyebrow: "Location & Late Hours",
    visitTitle: "Visit Us at 3626 Williamson Rd",
    addressHeading: "Address & Entrance",
    parkingNote:
      "Entrance is located around the back of the building · Free on-site parking on Williamson Rd NW.",
    phoneHeading: "Phone & Payment",
    cashVisitNote: "Cash-Only Heads-Up: Please bring cash for all cuts and styling services.",
    hoursHeading: "Hours of Operation",
    lateTag: "Late 9 PM",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",
    openDirections: "Get Directions",
    mapCardTitle: "Entrance Around the Back of 3626 Williamson Rd",
    mapCardSub:
      "Pull into 3626 Williamson Rd NW in Roanoke and head around to the back entrance. Remember to bring cash.",
    stickyCall: "Call",
    stickyMap: "Map",
    modalEyebrow: "Ochoa Hair Salon · Williamson Rd",
    modalTitle: "Request Your Chair",
    modalSub:
      "Pick your service, stylist preference, and preferred time window. We’ll prepare an instant text or direct call to (540) 526-5503.",
    modalCashNotice:
      "Heads-Up: Ochoa Hair Salon is cash-only. Please bring cash (and a reference photo if you have one!).",
    lblService: "Service",
    lblStylist: "Barber / Stylist Preference",
    lblDay: "Preferred Day",
    lblTime: "Time Window",
    lblName: "Your Name",
    prepareRequest: "Prepare Chair Request",
    confirmTitle: "Chair Request Ready",
    confirmSub:
      "Send your pre-filled text message directly to Ochoa Hair Salon, or call now to check live chair availability.",
    sendSms: "Text Request to (540) 526-5503",
    callDirect: "Call (540) 526-5503 Directly",
    editRequest: "Edit Details",
    errName: "Please enter your name so our team knows who to expect.",
    footerTagline: "3626 Williamson Rd, Roanoke, VA 24012 · Cash Only · English & Español",
    statusOpen: (closeStr) => `Open Now · Closes ${closeStr}`,
    statusClosedToday: (openStr) => `Closed · Opens Today at ${openStr}`,
    statusClosedNext: (openStr) => `Closed · Opens Tomorrow at ${openStr}`,
  },
  es: {
    skip: "Saltar al contenido principal",
    brandSub: "Salón y Barbería · Williamson Rd",
    navCraft: "Especialidades",
    navServices: "Servicios",
    navStudio: "Horario Nocturno",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navVisit: "Visítanos",
    bookChair: "Solicitar Silla",
    langLabel: "Idioma / Language",
    callNow: "Llamar (540) 526-5503",
    cashPill: "Solo Efectivo · Trae Efectivo",
    heroWelcome: "Bienvenidos · 3626 Williamson Rd · Roanoke, VA",
    heroTitle: "Fades Limpios.<br /><em>Abierto Hasta las 9 PM.</em>",
    heroLead:
      "Salón de belleza y barbería bilingüe en Williamson Road para toda la familia. Skin fades, perfilado de barba, cortes para dama, cabello rizado y niños — abierto los 7 días con horario extendido hasta las 9:00 PM sábado y domingo.",
    reserveChair: "Solicitar Silla",
    viewMenu: "Ver Servicios",
    proofRatingKey: "Calificación en Roanoke",
    proofRatingVal: "4.5★ en Más de 103 Reseñas",
    proofHoursKey: "Fines de Semana Nocturnos",
    proofHoursVal: "Lun–Vie 9–7:30 · Sáb–Dom Hasta 9 PM",
    proofCashKey: "Aviso de Pago",
    proofCashVal: "Solo Efectivo · Precios Justos",
    proofLangKey: "Atención Bilingüe",
    proofLangVal: "Español e Inglés · Ambiente Familiar",
    headsCashLabel: "Aviso Solo Efectivo:",
    headsCashText: "Por favor trae efectivo para tu corte o servicio de salón.",
    headsBackLabel: "Cómo Entrar:",
    headsBackText: "3626 Williamson Rd — la entrada está en la parte trasera del edificio.",
    headsPhotoLabel: "Consejo Local:",
    headsPhotoText: "Trae una foto de referencia para lograr el estilo exacto que buscas.",
    craftEyebrow: "El Estándar Ochoa",
    craftTitle: "Un Solo Salón Para Toda La Familia",
    craftIntro:
      "Ya sea que salgas tarde del trabajo el sábado por la noche o traigas a tu familia el domingo, nuestro equipo bilingüe ofrece cortes detallados a precios accesibles en Roanoke.",
    craft1Title: "Skin Fades y Tapers",
    craft1Text:
      "Degradados limpios a cero, drop fades, tapers clásicos y cerquillos precisos para caballeros y jóvenes.",
    craft2Title: "Barba y Perfilado a Navaja",
    craft2Text:
      "Líneas simétricas en mejillas y cuello, patillas desvanecidas y acabado limpio con navaja.",
    craft3Title: "Cortes Familiares y de Niños",
    craft3Text:
      "Trato amable y paciente para niños, adolescentes y padres con precios honestos de vecindario.",
    craft4Title: "Damas, Rizos y Trenzas",
    craft4Text:
      "Cortes en capas para mujer, manejo de cabello rizado, tinte y trenzas bajo el mismo techo.",
    servicesEyebrow: "Menú de Servicios",
    servicesTitle: "Fades, Barba y Salón Familiar",
    servicesIntro:
      "Pasa sin cita los 7 días o solicita tu silla. Mostramos rangos típicos en Roanoke; tu barbero o estilista confirma el precio exacto al consultar. Solo efectivo.",
    tabAll: "Todos",
    tabFades: "Fades y Cortes",
    tabBeard: "Barba y Navaja",
    tabFamily: "Niños y Familia",
    tabSalon: "Damas y Rizos",
    tagSignature: "Especialidad",
    tagMostPopular: "Más Solicitado",
    tagRazor: "Barba y Navaja",
    tagFamily: "Familiar",
    tagSalon: "Salón Completo",
    tagSpecialty: "Rizos · Tinte · Trenzas",
    srv1Name: "Skin Fade, Taper y Drop Fade",
    srv1Desc:
      "Degradado a piel, mid-drop o taper limpio integrado con tijera o textura superior y contornos bien definidos.",
    srv2Name: "Combo Corte y Perfilado de Barba",
    srv2Desc:
      "Corte o fade completo combinado con arreglo de barba, líneas simétricas en mejillas y acabado limpio con navaja.",
    srv3Name: "Arreglo de Barba y Cerquillo",
    srv3Desc:
      "Mantenimiento detallado de barba, desvanecido de patillas, cuello limpio y perfilado preciso a navaja.",
    srv4Name: "Cortes de Niños y Familiares",
    srv4Desc:
      "Cortes pacientes y prolijos para niños, niñas y adultos — fades escolares, tapers y estilos clásicos a precios accesibles.",
    srv5Name: "Corte y Capas Para Dama",
    srv5Desc:
      "Cortes para mujer, capas con movimiento, puntas y peinado adaptado a tu textura natural.",
    srv6Name: "Cabello Rizado, Tinte y Trenzas",
    srv6Desc:
      "Corte y estilo para rizos, coloración y trenzas limpias. Trae fotos de referencia para una consulta exacta en la silla.",
    requestChair: "Solicitar Silla →",
    walkinBannerTitle: "Aviso Solo Efectivo y Horario Nocturno Hasta las 9:00 PM.",
    walkinBannerSub:
      "¿Necesitas un fade después del trabajo o un corte familiar el domingo en la noche? Abrimos hasta las 7:30 PM Lun–Vie y hasta las 9:00 PM Sáb y Dom. Trae efectivo.",
    callShop: "Llamar (540) 526-5503",
    studioEyebrow: "Abierto Tarde · Español e Inglés",
    studioTitle: "Pensado Para Tu Horario Real en Roanoke",
    studioLead:
      "Cuando otros salones ya cerraron, Ochoa Hair Salon sigue atendiendo: hasta las 7:30 PM entre semana y hasta las 9:00 PM sábados y domingos, con barberos y estilistas bilingües listos para atenderte.",
    studioCaption: "Sáb y Dom abierto hasta las 9:00 PM · 3626 Williamson Rd, Roanoke, VA",
    team1Title: "Jose — Barbero y Estilista Recomendado",
    team1Role: "Destacado en reseñas locales por su detalle, rapidez y excelente trato.",
    team2Title: "Equipo Bilingüe de Múltiples Sillas",
    team2Role: "Barberos y estilistas que hablan Español e Inglés — pide tu silla favorita o toma el próximo turno disponible.",
    team3Title: "Trae Tu Foto de Referencia",
    team3Role: "Mostrar una foto del fade, barba o corte en capas que deseas nos ayuda a lograr el resultado exacto.",
    am1: "Hasta las 9 PM Sáb–Dom",
    am2: "Solo Efectivo",
    am3: "Español e Inglés",
    am4: "Ideal Para Niños y Familias",
    am5: "Entrada en la Parte Trasera",
    bookWithTeam: "Pedir Silla con Jose o Próximo Turno",
    galleryEyebrow: "Catálogo de Estilos y Estudio",
    galleryTitle: "Guía Visual de Cortes y Servicios",
    galleryIntro:
      "Explora nuestras láminas editoriales en negro y cobre con nuestros servicios principales, horario nocturno y guía de llegada. Haz clic en cualquier lámina para verla en grande.",
    galAll: "Todo",
    galFades: "Fades",
    galBeard: "Barbas",
    galFamily: "Familia",
    galSalon: "Damas y Rizos",
    galShop: "Horario y Mapa",
    galExpand: "Ampliar ↗",
    galLabel1: "01 · Skin Fades y Tapers",
    galLabel2: "02 · Barba y Navaja",
    galLabel3: "03 · Niños y Familia",
    galLabel4: "04 · Damas, Rizos y Trenzas",
    galLabel5: "05 · Hasta las 9 PM Sáb y Dom",
    galLabel6: "06 · Guía 3626 Williamson Rd",
    galCap1: "Lámina 01 — Skin Fades y Tapers Limpios: degradados parejos y cerquillos en Williamson Rd.",
    galCap2: "Lámina 02 — Barba y Perfilado a Navaja: líneas simétricas y cuello limpio.",
    galCap3: "Lámina 03 — Cortes de Niños y Familia: sillas bilingües y trato amable en Roanoke.",
    galCap4: "Lámina 04 — Cortes de Dama, Rizos, Tinte y Trenzas en Ochoa Hair Salon.",
    galCap5: "Lámina 05 — Horario Nocturno de Fin de Semana: abierto Sábado y Domingo hasta las 9:00 PM.",
    galCap6: "Lámina 06 — Guía de Llegada: 3626 Williamson Rd NW, entrada por atrás, solo efectivo.",
    reviewsEyebrow: "Reputación en Roanoke",
    reviewsTitle: "Recomendado en Williamson Road",
    scoreMeta: "Promedio de 4.5★ en más de 103 reseñas de clientes",
    rev1Badge: "Corte Infantil y Familiar",
    rev1Quote: "“My son looks so handsome with his fresh cut.” (Mi hijo quedó guapísimo con su corte).",
    rev1Author: "Familia de Roanoke",
    rev1Meta: "Reseña Pública Verificada · Corte Infantil",
    rev2Badge: "Detallistas y Amables",
    rev2Quote:
      "Los clientes destacan constantemente a Jose y al equipo por sus cortes rápidos, detallados, fades parejos y ambiente cálido.",
    rev2Author: "Clientes de Williamson Rd",
    rev2Meta: "Más de 103 Reseñas · 4.5★",
    rev3Badge: "Buen Precio y Consejo",
    rev3Quote:
      "Reconocido en Roanoke por sus precios accesibles ($20–$25 cortes básicos). Consejo de clientes frecuentes: trae foto de referencia y efectivo.",
    rev3Author: "Comunidad de Roanoke",
    rev3Meta: "Consejo Local · Fotos de Referencia Bienvenidas",
    readAllReviews: "Ver Ochoa Hair Salon en Google Maps →",
    visitEyebrow: "Ubicación y Horario Nocturno",
    visitTitle: "Visítanos en 3626 Williamson Rd",
    addressHeading: "Dirección y Entrada",
    parkingNote:
      "La entrada está en la parte trasera del edificio · Estacionamiento gratuito en Williamson Rd NW.",
    phoneHeading: "Teléfono y Pago",
    cashVisitNote: "Aviso Solo Efectivo: Por favor trae efectivo para todos los servicios.",
    hoursHeading: "Horario de Atención",
    lateTag: "Hasta 9 PM",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    daySun: "Domingo",
    openDirections: "Cómo Llegar",
    mapCardTitle: "Entrada en la Parte Trasera de 3626 Williamson Rd",
    mapCardSub:
      "Ingresa a 3626 Williamson Rd NW en Roanoke y dirígete a la entrada trasera del edificio. Recuerda traer efectivo.",
    stickyCall: "Llamar",
    stickyMap: "Mapa",
    modalEyebrow: "Ochoa Hair Salon · Williamson Rd",
    modalTitle: "Solicita Tu Silla",
    modalSub:
      "Elige tu servicio, preferencia de barbero/estilista y horario. Prepararemos un texto o llamada directa al (540) 526-5503.",
    modalCashNotice:
      "Aviso: Ochoa Hair Salon acepta solo efectivo. ¡Trae efectivo y una foto de referencia si tienes una!",
    lblService: "Servicio",
    lblStylist: "Barbero / Estilista",
    lblDay: "Día Preferido",
    lblTime: "Horario",
    lblName: "Tu Nombre",
    prepareRequest: "Preparar Solicitud",
    confirmTitle: "Solicitud Lista Para Enviar",
    confirmSub:
      "Envía el mensaje de texto directo a Ochoa Hair Salon o llama ahora para confirmar disponibilidad.",
    sendSms: "Enviar Texto al (540) 526-5503",
    callDirect: "Llamar al (540) 526-5503",
    editRequest: "Editar Datos",
    errName: "Por favor ingresa tu nombre para que nuestro equipo sepa quién llega.",
    footerTagline: "3626 Williamson Rd, Roanoke, VA 24012 · Solo Efectivo · Español e Inglés",
    statusOpen: (closeStr) => `Abierto Ahora · Cierra ${closeStr}`,
    statusClosedToday: (openStr) => `Cerrado · Abre Hoy a las ${openStr}`,
    statusClosedNext: (openStr) => `Cerrado · Abre Mañana a las ${openStr}`,
  },
};

export function initSite(): void {
  let currentLang: Lang = "en";

  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const [openMins, closeMins] = HOURS[day];
    const tomorrowDay = (day + 1) % 7;
    const [tomorrowOpen] = HOURS[tomorrowDay];
    const dict = I18N[currentLang];

    let isOpen = false;
    let label = "";

    if (mins >= openMins && mins < closeMins) {
      isOpen = true;
      label = dict.statusOpen(formatMinutes(closeMins));
    } else if (mins < openMins) {
      isOpen = false;
      label = dict.statusClosedToday(formatMinutes(openMins));
    } else {
      isOpen = false;
      label = dict.statusClosedNext(formatMinutes(tomorrowOpen));
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  function applyLanguage(lang: Lang): void {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateOpenStatus();
  }

  document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lang === "es" ? "es" : "en";
      applyLanguage(target);
    });
  });

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Service Category Filtering
  const serviceTabs = document.querySelectorAll<HTMLButtonElement>("[data-service-filter]");
  const serviceCards = document.querySelectorAll<HTMLElement>("#services-grid .service-card");

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.serviceFilter ?? "all";
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      serviceCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Keyboard Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    const capKey = item.dataset.captionKey;
    const translated = capKey ? I18N[currentLang][capKey] : undefined;
    lbCaption.textContent =
      typeof translated === "string" ? translated : item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Chair Request Modal
  const modal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form") as HTMLFormElement | null;
  const formView = document.getElementById("booking-form-view");
  const confirmView = document.getElementById("booking-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("booking-reset-btn");
  const errEl = document.getElementById("booking-error");
  const serviceSelect = document.getElementById("bk-service") as HTMLSelectElement | null;

  function openBookingModal(preselectedService?: string): void {
    if (!modal) return;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeBookingModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-booking").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.service));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeBookingModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const service = String(data.get("service") || "");
    const stylist = String(data.get("stylist") || "");
    const day = String(data.get("day") || "");
    const time = String(data.get("time") || "");
    const name = String(data.get("name") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = I18N[currentLang].errName;
      document.getElementById("bk-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const smsBody =
      currentLang === "es"
        ? `¡Hola Ochoa Hair Salon! Soy ${name}. Quisiera pedir una silla para: ${service} (Barbero/Estilista: ${stylist}) — ${day}, ${time}. (Pago en efectivo listo).`
        : `Hi Ochoa Hair Salon! This is ${name}. I'd like to request a chair for: ${service} (Stylist/Barber: ${stylist}) — ${day}, ${time}. (Cash ready).`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SHOP_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        [currentLang === "es" ? "Nombre" : "Client", name],
        [currentLang === "es" ? "Servicio" : "Service", service],
        [currentLang === "es" ? "Barbero / Estilista" : "Stylist / Barber", stylist],
        [currentLang === "es" ? "Horario" : "Preferred Time", `${day} · ${time}`],
        [currentLang === "es" ? "Pago" : "Payment", currentLang === "es" ? "Solo efectivo" : "Cash only"],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeBookingModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
