const translations = {
  en: {
    nav: {
      home: "Home",
      cars: "Cars",
      booking: "Booking",
      about: "About",
      contact: "Contact",
      location: "Location"
    },
    home: {
      title: "Rent a Car Today",
      description: "Explore our fleet of well-maintained vehicles at the best prices. Easy booking, flexible rental options, and exceptional service.",
      viewCars: "View Cars",
      bookNow: "Book Now"
    },
    cars: {
      title: "Our Fleet",
      description: "Choose from our wide range of vehicles",
      available: "Available",
      unavailable: "Unavailable",
      rented: "Rented",
      madPerDay: "MAD/day",
      details: "Car Details",
      close: "Close",
      bookNow: "Book Now",
      image: "Image",
      of: "of",
      specs: "Specifications",
      year: "Year",
      gear: "Gear",
      fuel: "Fuel",
      seats: "Seats",
      status: "Status",
      description: "Description",
      noCars: "No cars available at the moment.",
      searchPlaceholder: "Search cars...",
      filterAll: "All",
      filterAllFuels: "All Fuels"
    },
    booking: {
      title: "Book a Car",
      description: "Fill in the details below to reserve your vehicle",
      fullName: "Full Name",
      phone: "Phone",
      email: "Email",
      selectCar: "Select a car",
      pickupDate: "Pickup Date",
      pickupTime: "Pickup Time",
      returnDate: "Return Date",
      returnTime: "Return Time",
      location: "Pickup Location",
      message: "Message (optional)",
      submit: "Book Now",
      success: "Booking request sent successfully!",
      placeholderCar: "Choose a car..."
    },
    about: {
      title: "About Us",
      description: "We are a trusted car rental company dedicated to providing reliable vehicles and exceptional customer service.",
      whyTitle: "Why Choose Us",
      whyItems: [
        { title: "Best Prices", desc: "Competitive rates with no hidden fees. We guarantee the best value for your money." },
        { title: "24/7 Support", desc: "Round-the-clock customer assistance. We are always here to help you." },
        { title: "Well Maintained", desc: "All vehicles are regularly serviced and inspected for your safety and comfort." },
        { title: "Free Delivery", desc: "Free delivery and collection anywhere in the city. We bring the car to you." }
      ],
      servicesTitle: "Our Services",
      servicesItems: [
        { title: "Short Term Rental", desc: "Daily and weekly rental options for your short-term needs." },
        { title: "Long Term Rental", desc: "Monthly and yearly contracts with special discounted rates." },
        { title: "Airport Transfer", desc: "Convenient pickup and drop-off service at the airport." },
        { title: "Corporate Rental", desc: "Tailored fleet solutions and special packages for businesses." }
      ]
    },
    contact: {
      title: "Contact Us",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      hours: "Working Hours",
      hoursValue: "Monday - Sunday: 8:00 AM - 10:00 PM",
      phoneValue: "+212 5XX XX XX XX",
      whatsappValue: "+212 6XX XX XX XX",
      emailValue: "contact@carrental.com"
    },
    location: {
      title: "Our Location",
      address: "123 Avenue Mohammed V, Casablanca, Morocco"
    },
    footer: {
      rights: "All rights reserved.",
      made: "Car Rental Service"
    },
    messages: {
      bookingError: "Please fill in all required fields.",
      bookingSuccess: "Booking request sent! You will be redirected to WhatsApp."
    }
  },

  fr: {
    nav: {
      home: "Accueil",
      cars: "Voitures",
      booking: "Réservation",
      about: "À Propos",
      contact: "Contact",
      location: "Localisation"
    },
    home: {
      title: "Louez une Voiture Aujourd'hui",
      description: "Découvrez notre flotte de véhicules bien entretenus aux meilleurs prix. Réservation facile, options de location flexibles et service exceptionnel.",
      viewCars: "Voir les Voitures",
      bookNow: "Réserver"
    },
    cars: {
      title: "Notre Flotte",
      description: "Choisissez parmi notre large gamme de véhicules",
      available: "Disponible",
      unavailable: "Indisponible",
      rented: "Loué",
      madPerDay: "MAD/jour",
      details: "Détails du Véhicule",
      close: "Fermer",
      bookNow: "Réserver",
      image: "Image",
      of: "sur",
      specs: "Spécifications",
      year: "Année",
      gear: "Transmission",
      fuel: "Carburant",
      seats: "Places",
      status: "Statut",
      description: "Description",
      noCars: "Aucune voiture disponible pour le moment.",
      searchPlaceholder: "Rechercher des voitures...",
      filterAll: "Tous",
      filterAllFuels: "Tous les Carburants"
    },
    booking: {
      title: "Réserver une Voiture",
      description: "Remplissez les détails ci-dessous pour réserver votre véhicule",
      fullName: "Nom Complet",
      phone: "Téléphone",
      email: "Email",
      selectCar: "Choisir une voiture",
      pickupDate: "Date de Prise en Charge",
      pickupTime: "Heure de Prise en Charge",
      returnDate: "Date de Retour",
      returnTime: "Heure de Retour",
      location: "Lieu de Prise en Charge",
      message: "Message (optionnel)",
      submit: "Réserver",
      success: "Demande de réservation envoyée avec succès!",
      placeholderCar: "Choisissez une voiture..."
    },
    about: {
      title: "À Propos de Nous",
      description: "Nous sommes une société de location de voitures de confiance dédiée à fournir des véhicules fiables et un service client exceptionnel.",
      whyTitle: "Pourquoi Nous Choisir",
      whyItems: [
        { title: "Meilleurs Prix", desc: "Tarifs compétitifs sans frais cachés. Nous garantissons le meilleur rapport qualité-prix." },
        { title: "Support 24/7", desc: "Assistance client 24h/24 et 7j/7. Nous sommes toujours là pour vous aider." },
        { title: "Bien Entretenu", desc: "Tous les véhicules sont régulièrement entretenus et inspectés pour votre sécurité et confort." },
        { title: "Livraison Gratuite", desc: "Livraison et récupération gratuites partout dans la ville. Nous vous apportons la voiture." }
      ],
      servicesTitle: "Nos Services",
      servicesItems: [
        { title: "Location Court Terme", desc: "Options de location à la journée et à la semaine pour vos besoins à court terme." },
        { title: "Location Long Terme", desc: "Contrats mensuels et annuels avec des tarifs réduits spéciaux." },
        { title: "Transfert Aéroport", desc: "Service de prise en charge et de dépose pratique à l'aéroport." },
        { title: "Location Entreprise", desc: "Solutions de flotte sur mesure et forfaits spéciaux pour les entreprises." }
      ]
    },
    contact: {
      title: "Contactez-Nous",
      phone: "Téléphone",
      whatsapp: "WhatsApp",
      email: "Email",
      hours: "Horaires de Travail",
      hoursValue: "Lundi - Dimanche: 8:00 - 22:00",
      phoneValue: "+212 5XX XX XX XX",
      whatsappValue: "+212 6XX XX XX XX",
      emailValue: "contact@carrental.com"
    },
    location: {
      title: "Notre Localisation",
      address: "123 Avenue Mohammed V, Casablanca, Maroc"
    },
    footer: {
      rights: "Tous droits réservés.",
      made: "Service de Location de Voitures"
    },
    messages: {
      bookingError: "Veuillez remplir tous les champs obligatoires.",
      bookingSuccess: "Demande de réservation envoyée! Vous serez redirigé vers WhatsApp."
    }
  },

  ar: {
    nav: {
      home: "الرئيسية",
      cars: "السيارات",
      booking: "الحجز",
      about: "من نحن",
      contact: "اتصل بنا",
      location: "الموقع"
    },
    home: {
      title: "استأجر سيارة اليوم",
      description: "استكشف أسطولنا من المركبات المجهزة جيداً بأفضل الأسعار. حجز سهل، خيارات إيجار مرنة، وخدمة استثنائية.",
      viewCars: "عرض السيارات",
      bookNow: "احجز الآن"
    },
    cars: {
      title: "أسطولنا",
      description: "اختر من بين مجموعتنا الواسعة من المركبات",
      available: "متاحة",
      unavailable: "غير متاحة",
      rented: "مستأجرة",
      madPerDay: "درهم/اليوم",
      details: "تفاصيل السيارة",
      close: "إغلاق",
      bookNow: "احجز الآن",
      image: "صورة",
      of: "من",
      specs: "المواصفات",
      year: "السنة",
      gear: "ناقل الحركة",
      fuel: "الوقود",
      seats: "المقاعد",
      status: "الحالة",
      description: "الوصف",
      noCars: "لا توجد سيارات متاحة حالياً.",
      searchPlaceholder: "ابحث عن سيارات...",
      filterAll: "الكل",
      filterAllFuels: "جميع أنواع الوقود"
    },
    booking: {
      title: "احجز سيارة",
      description: "املأ التفاصيل أدناه لحجز سيارتك",
      fullName: "الاسم الكامل",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      selectCar: "اختر سيارة",
      pickupDate: "تاريخ الاستلام",
      pickupTime: "وقت الاستلام",
      returnDate: "تاريخ الإرجاع",
      returnTime: "وقت الإرجاع",
      location: "مكان الاستلام",
      message: "رسالة (اختياري)",
      submit: "احجز الآن",
      success: "تم إرسال طلب الحجز بنجاح!",
      placeholderCar: "اختر سيارة..."
    },
    about: {
      title: "من نحن",
      description: "نحن شركة موثوقة لتأجير السيارات ملتزمة بتوفير مركبات موثوقة وخدمة عملاء استثنائية.",
      whyTitle: "لماذا تختارنا",
      whyItems: [
        { title: "أفضل الأسعار", desc: "أسعار تنافسية بدون رسوم خفية. نضمن لك أفضل قيمة مقابل أموالك." },
        { title: "دعم على مدار الساعة", desc: "مساعدة العملاء على مدار الساعة طوال أيام الأسبوع. نحن هنا دائماً لمساعدتك." },
        { title: "صيانة جيدة", desc: "جميع المركبات تخضع للصيانة والفحص الدوري لسلامتك وراحتك." },
        { title: "توصيل مجاني", desc: "توصيل واستلام مجاني في أي مكان بالمدينة. نحن نأتيك بالسيارة." }
      ],
      servicesTitle: "خدماتنا",
      servicesItems: [
        { title: "إيجار قصير المدى", desc: "خيارات إيجار يومية وأسبوعية لاحتياجاتك قصيرة المدى." },
        { title: "إيجار طويل المدى", desc: "عقود شهرية وسنوية بأسعار مخفضة خاصة." },
        { title: "خدمة المطار", desc: "خدمة التوصيل والاستلام من وإلى المطار بكل سهولة." },
        { title: "إيجار الشركات", desc: "حلول أسطول مخصصة وباقات خاصة للشركات." }
      ]
    },
    contact: {
      title: "اتصل بنا",
      phone: "الهاتف",
      whatsapp: "واتساب",
      email: "البريد الإلكتروني",
      hours: "ساعات العمل",
      hoursValue: "الاثنين - الأحد: 8:00 صباحاً - 10:00 مساءً",
      phoneValue: "+212 5XX XX XX XX",
      whatsappValue: "+212 6XX XX XX XX",
      emailValue: "contact@carrental.com"
    },
    location: {
      title: "موقعنا",
      address: "123 شارع محمد الخامس، الدار البيضاء، المغرب"
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      made: "خدمة تأجير السيارات"
    },
    messages: {
      bookingError: "يرجى ملء جميع الحقول المطلوبة.",
      bookingSuccess: "تم إرسال طلب الحجز! سيتم إعادة توجيهك إلى واتساب."
    }
  }
};
