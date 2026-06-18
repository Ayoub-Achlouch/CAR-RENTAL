// ================================================================
//  CONFIGURATION
// ================================================================
//
//  HOW TO SET UP GOOGLE SHEETS AS DATABASE:
//  -----------------------------------------
//  1. Create a Google Sheet with these columns as headers (first row):
//     id | name | price | year | gear | fuel | seats | status | images | description
//
//  2. Fill in your car data (one row per car). Images column:
//     comma-separated URLs like: url1.jpg,url2.jpg,url3.jpg
//
//  3. Go to Extensions > Apps Script in your sheet
//
//  4. Delete any existing code and paste this:
//
//     function doGet() {
//       const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
//       const data = sheet.getDataRange().getValues();
//       const headers = data.shift();
//       const result = data.map(row => {
//         let obj = {};
//         headers.forEach((h, i) => { obj[h] = row[i]; });
//         return obj;
//       });
//       return ContentService
//         .createTextOutput(JSON.stringify(result))
//         .setMimeType(ContentService.MimeType.JSON);
//     }
//
//  5. Click Deploy > New Deployment > Web App
//     - Execute as: Me
//     - Access: Anyone
//     - Click Deploy
//
//  6. Copy the Web App URL and paste it below:
// ================================================================
const API_URL = 'https://script.google.com/macros/s/AKfycbwJmgo3c9yxP58qE7gA3N8TQCUljCb7F1sHpO5iHdTIpaadNctVUFn87JAg06ypzf1IFg/exec';

// ================================================================
//  HOW TO CHANGE WHATSAPP NUMBER:
//  Replace the number below with your WhatsApp number (international
//  format, without + sign). Example: 212600000000
// ================================================================
const WHATSAPP_NUMBER = '212600000000';

// ================================================================
//  STATE
// ================================================================
let currentLang = localStorage.getItem('carRentalLang') || 'en';
let allCars = [];
let filteredCars = [];
let currentImageIndex = 0;
let currentCarImages = [];
let currentCar = null;
const imgCache = new Map();
let searchTimer = null;

// Search/filter state
let searchQuery = '';
let statusFilter = 'all';
let fuelFilter = 'all';

// ================================================================
//  DOM REFS
// ================================================================
const $ = (sel, ctx) => (ctx || document).querySelector(sel);
const $$ = (sel, ctx) => (ctx || document).querySelectorAll(sel);

const navMenu = $('#navMenu');
const navToggle = $('#navToggle');
const navLinks = $$('.nav-link');
const carsGrid = $('#carsGrid');
const modal = $('#carModal');
const modalClose = $('#modalClose');
const modalImage = $('#modalImage');
const modalName = $('#modalName');
const modalPrice = $('#modalPrice');
const modalSpecs = $('#modalSpecs');
const modalStatus = $('#modalStatus');
const modalDesc = $('#modalDesc');
const galleryPrev = $('#galleryPrev');
const galleryNext = $('#galleryNext');
const galleryCounter = $('#galleryCounter');
const modalBookBtn = $('#modalBookBtn');
const bookingForm = $('#bookingForm');
const carSelect = $('#carSelect');
const toast = $('#toast');
const footerYear = $('#footerYear');
const langBtns = $$('.lang-btn');
const searchInput = $('#searchInput');
const filterStatus = $('#filterStatus');
const filterFuel = $('#filterFuel');

// ================================================================
//  LANGUAGE SYSTEM
// ================================================================
function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => acc && acc[key], obj);
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('carRentalLang', lang);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;

  langBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    const value = getNestedValue(translations[lang], key);
    if (value) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else if (el.tagName === 'OPTION') {
        el.textContent = value;
      } else {
        el.textContent = value;
      }
    }
  });

  const placeholderOption = carSelect.querySelector('option[value=""]');
  if (placeholderOption) {
    const key = placeholderOption.dataset.key;
    const value = getNestedValue(translations[lang], key);
    if (value) placeholderOption.textContent = value;
  }

  if (allCars.length) filterAndRenderCars();
  renderAbout();
  renderContact();
  populateCarSelect();
  updateModalContent();

  const logo = document.querySelector('.nav-logo');
  if (logo) logo.textContent = lang === 'ar' ? 'تأجير سيارات' : lang === 'fr' ? 'Location Auto' : 'CarRental';
}

function switchLanguage(lang) {
  applyLanguage(lang);
}

langBtns.forEach(btn => {
  btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
});

// ================================================================
//  MOBILE MENU
// ================================================================
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// ================================================================
//  ACTIVE NAV LINK ON SCROLL (Intersection Observer)
// ================================================================
const sections = $$('.section');
const observerOptions = {
  rootMargin: '-100px 0px -50% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ================================================================
//  FETCH CARS FROM GOOGLE SHEETS
// ================================================================
async function fetchCars() {
  try {
    const res = await fetch(API_URL);
    const cars = await res.json();

    // Parse each car: convert types, split image strings
    allCars = cars.map(car => ({
      id: Number(car.id),
      name: String(car.name || ''),
      price: String(car.price || '0'),
      year: String(car.year || ''),
      gear: String(car.gear || ''),
      fuel: String(car.fuel || ''),
      seats: String(car.seats || ''),
      status: String(car.status || 'Available'),
      images: car.images ? String(car.images).split(',').map(s => s.trim()).filter(Boolean) : [],
      description: String(car.description || '')
    }));

    filterAndRenderCars();
    populateCarSelect();
  } catch (err) {
    carsGrid.innerHTML = `<p class="no-cars">${getNestedValue(translations[currentLang], 'cars.noCars') || 'No cars available.'}</p>`;
  }
}

// ================================================================
//  SEARCH & FILTER
// ================================================================
function filterAndRenderCars() {
  filteredCars = allCars.filter(car => {
    const matchesSearch = !searchQuery || car.name.toLowerCase().includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || car.status.toLowerCase() === statusFilter;
    const matchesFuel = fuelFilter === 'all' || car.fuel.toLowerCase() === fuelFilter;
    return matchesSearch && matchesStatus && matchesFuel;
  });

  renderCars(filteredCars);
}

// Debounced search
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = searchInput.value.trim().toLowerCase();
    filterAndRenderCars();
  }, 200);
});

filterStatus.addEventListener('change', () => {
  statusFilter = filterStatus.value;
  filterAndRenderCars();
});

filterFuel.addEventListener('change', () => {
  fuelFilter = filterFuel.value;
  filterAndRenderCars();
});

// ================================================================
//  RENDER CARS (with Document Fragment)
// ================================================================
function renderCars(cars) {
  const t = translations[currentLang].cars;

  if (!cars || !cars.length) {
    carsGrid.innerHTML = `<p class="no-cars">${t.noCars}</p>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  cars.forEach(car => {
    const statusText = t[car.status.toLowerCase()] || car.status;
    const statusClass = car.status.toLowerCase();
    const mainImg = car.images[0] || '';

    const card = document.createElement('div');
    card.className = 'car-card';
    card.dataset.carId = car.id;

    card.innerHTML = `
      <div class="car-card-img-wrap">
        <img src="${mainImg}" alt="${car.name}" class="car-card-img" loading="lazy">
      </div>
      <div class="car-card-body">
        <div class="car-card-header">
          <h3 class="car-card-name">${car.name}</h3>
          <span class="car-card-price">${car.price} <small>${t.madPerDay}</small></span>
        </div>
        <div class="car-card-specs">
          <span class="car-card-spec">📅 ${car.year}</span>
          <span class="car-card-spec">⚙️ ${car.gear}</span>
          <span class="car-card-spec">⛽ ${car.fuel}</span>
          <span class="car-card-spec">👤 ${car.seats}</span>
        </div>
        <span class="car-card-status ${statusClass}">${statusText}</span>
      </div>
    `;

    fragment.appendChild(card);
  });

  carsGrid.innerHTML = '';
  carsGrid.appendChild(fragment);
}

// ================================================================
//  CAR CARD CLICK — Event Delegation
// ================================================================
carsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.car-card');
  if (!card) return;
  const id = parseInt(card.dataset.carId);
  const car = allCars.find(c => c.id === id);
  if (car) openModal(car);
});

// ================================================================
//  CAR MODAL
// ================================================================
function openModal(car) {
  currentCar = car;
  currentCarImages = car.images && car.images.length ? [...car.images] : [];
  currentImageIndex = 0;

  modal.dataset.carId = car.id;
  updateModalContent(car);

  // Preload all images for instant gallery switching
  preloadImages(currentCarImages);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function preloadImages(images) {
  images.forEach(src => {
    if (!imgCache.has(src)) {
      const img = new Image();
      img.src = src;
      imgCache.set(src, img);
    }
  });
}

function updateModalContent(car) {
  if (!car) {
    const id = parseInt(modal.dataset.carId);
    car = allCars.find(c => c.id === id);
    if (!car) return;
  }

  const t = translations[currentLang].cars;
  const statusText = t[car.status.toLowerCase()] || car.status;
  const statusClass = car.status.toLowerCase();

  // Fade out then update image
  modalImage.classList.add('fade');
  setTimeout(() => {
    modalImage.src = currentCarImages[currentImageIndex] || '';
    modalImage.alt = car.name;
    modalImage.classList.remove('fade');
  }, 150);

  modalName.textContent = car.name;
  modalPrice.textContent = car.price;

  modalSpecs.innerHTML = `
    <div class="modal-spec-item"><strong>${t.year}:</strong> ${car.year}</div>
    <div class="modal-spec-item"><strong>${t.gear}:</strong> ${car.gear}</div>
    <div class="modal-spec-item"><strong>${t.fuel}:</strong> ${car.fuel}</div>
    <div class="modal-spec-item"><strong>${t.seats}:</strong> ${car.seats}</div>
  `;

  modalStatus.textContent = statusText;
  modalStatus.className = 'modal-status ' + statusClass;
  modalDesc.textContent = car.description;

  galleryCounter.textContent = `${t.image} ${currentImageIndex + 1} ${t.of} ${currentCarImages.length}`;
}

function updateGalleryImage() {
  if (!currentCarImages.length) return;
  const t = translations[currentLang].cars;

  // Fade transition
  modalImage.classList.add('fade');
  setTimeout(() => {
    modalImage.src = currentCarImages[currentImageIndex];
    modalImage.classList.remove('fade');
    galleryCounter.textContent = `${t.image} ${currentImageIndex + 1} ${t.of} ${currentCarImages.length}`;
  }, 150);
}

galleryPrev.addEventListener('click', () => {
  if (!currentCarImages.length) return;
  currentImageIndex = (currentImageIndex - 1 + currentCarImages.length) % currentCarImages.length;
  updateGalleryImage();
});

galleryNext.addEventListener('click', () => {
  if (!currentCarImages.length) return;
  currentImageIndex = (currentImageIndex + 1) % currentCarImages.length;
  updateGalleryImage();
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Keyboard support for modal
document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') galleryPrev.click();
  if (e.key === 'ArrowRight') galleryNext.click();
});

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

modalBookBtn.addEventListener('click', () => {
  const id = parseInt(modal.dataset.carId);
  const car = allCars.find(c => c.id === id);
  if (car) {
    closeModal();
    $('#booking').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      carSelect.value = car.id;
    }, 500);
  }
});

// ================================================================
//  RENDER ABOUT
// ================================================================
function renderAbout() {
  const t = translations[currentLang].about;

  const whyGrid = $('#whyGrid');
  whyGrid.innerHTML = t.whyItems.map(item => `
    <div class="about-card">
      <div class="about-card-icon">⭐</div>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </div>
  `).join('');

  const servicesGrid = $('#servicesGrid');
  servicesGrid.innerHTML = t.servicesItems.map(item => `
    <div class="about-card">
      <div class="about-card-icon">🚗</div>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
    </div>
  `).join('');
}

// ================================================================
//  RENDER CONTACT
// ================================================================
function renderContact() {
  const t = translations[currentLang].contact;
  const grid = $('#contactGrid');

  const items = [
    { icon: '📞', label: t.phone, value: t.phoneValue },
    { icon: '💬', label: t.whatsapp, value: t.whatsappValue },
    { icon: '✉️', label: t.email, value: t.emailValue },
    { icon: '🕐', label: t.hours, value: t.hoursValue }
  ];

  grid.innerHTML = items.map(item => `
    <div class="contact-card">
      <div class="contact-card-icon">${item.icon}</div>
      <h4>${item.label}</h4>
      <p>${item.value}</p>
    </div>
  `).join('');
}

// ================================================================
//  POPULATE CAR SELECT
// ================================================================
function populateCarSelect() {
  const currentValue = carSelect.value;
  const optionsHTML = allCars
    .filter(car => car.status.toLowerCase() === 'available')
    .map(car => `<option value="${car.id}">${car.name} - ${car.price} MAD/day</option>`)
    .join('');

  const placeholder = getNestedValue(translations[currentLang], 'booking.placeholderCar') || 'Choose a car...';
  carSelect.innerHTML = `<option value="">${placeholder}</option>` + optionsHTML;
  if (currentValue) carSelect.value = currentValue;
}

// ================================================================
//  BOOKING FORM — WHATSAPP
// ================================================================
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fullName = $('#fullName').value.trim();
  const phone = $('#phone').value.trim();
  const email = $('#email').value.trim();
  const carId = carSelect.value;
  const pickupDate = $('#pickupDate').value;
  const pickupTime = $('#pickupTime').value;
  const returnDate = $('#returnDate').value;
  const returnTime = $('#returnTime').value;
  const pickupLocation = $('#pickupLocation').value.trim();
  const message = $('#message').value.trim();

  if (!fullName || !phone || !email || !carId || !pickupDate || !pickupTime || !returnDate || !returnTime || !pickupLocation) {
    showToast(translations[currentLang].messages.bookingError, 'error');
    return;
  }

  const car = allCars.find(c => c.id == carId);
  const carName = car ? car.name : 'N/A';

  const whatsappMessage = `New car rental request:

Customer:
Name: ${fullName}
Phone: ${phone}
Email: ${email}

Car: ${carName}

Pickup:
Date: ${pickupDate}
Time: ${pickupTime}

Return:
Date: ${returnDate}
Time: ${returnTime}

Location: ${pickupLocation}

Message: ${message || 'N/A'}`;

  const encoded = encodeURIComponent(whatsappMessage);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

  showToast(translations[currentLang].messages.bookingSuccess, 'success');

  setTimeout(() => {
    window.open(url, '_blank');
  }, 1200);

  bookingForm.reset();
});

// ================================================================
//  TOAST
// ================================================================
function showToast(text, type = 'success') {
  toast.textContent = text;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// ================================================================
//  SET MIN DATES ON DATE INPUTS
// ================================================================
function setMinDates() {
  const today = new Date().toISOString().split('T')[0];
  const pickupDate = $('#pickupDate');
  const returnDate = $('#returnDate');
  if (pickupDate) pickupDate.min = today;
  if (returnDate) returnDate.min = today;

  if (pickupDate && returnDate) {
    pickupDate.addEventListener('change', () => {
      returnDate.min = pickupDate.value || today;
      if (returnDate.value && returnDate.value < returnDate.min) {
        returnDate.value = returnDate.min;
      }
    });
  }
}

// ================================================================
//  SET FOOTER YEAR
// ================================================================
footerYear.textContent = new Date().getFullYear();

// ================================================================
//  GLOBAL IMAGE ERROR HANDLING
// ================================================================
document.addEventListener('error', function (e) {
  const target = e.target;
  if (target.tagName === 'IMG') {
    target.style.display = 'none';
    const wrap = target.parentElement;
    if (wrap && !wrap.querySelector('.img-fallback')) {
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.textContent = '🚗';
      wrap.prepend(fallback);
    }
  }
}, true);

// ================================================================
//  PASSIVE SCROLL LISTENER (for performance)
// ================================================================
// Only add if we need custom scroll behavior in the future
// window.addEventListener('scroll', handler, { passive: true });

// ================================================================
//  INIT
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  fetchCars();
  setMinDates();
});
