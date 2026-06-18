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
let carsData = [];
let currentImageIndex = 0;
let currentCarImages = [];

// ================================================================
//  DOM REFS
// ================================================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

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

// ================================================================
//  LANGUAGE SYSTEM
// ================================================================
function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => acc && acc[key], obj);
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('carRentalLang', lang);

  // Set direction
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lang;

  // Update lang buttons
  langBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Translate elements with data-key attribute
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key;
    const value = getNestedValue(translations[lang], key);
    if (value) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Translate option placeholder
  const placeholderOption = carSelect.querySelector('option[value=""]');
  if (placeholderOption) {
    const key = placeholderOption.dataset.key;
    const value = getNestedValue(translations[lang], key);
    if (value) placeholderOption.textContent = value;
  }

  // Re-render dynamic content
  if (carsData.length) renderCars();
  renderAbout();
  renderContact();
  populateCarSelect();
  updateModalContent();

  // Update navbar brand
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
      fallback.textContent = '';
      wrap.prepend(fallback);
    }
  }
}, true);

// ================================================================
//  FETCH CARS
// ================================================================
async function loadCars() {
  try {
    const res = await fetch('cars.json');
    carsData = await res.json();
    renderCars();
    populateCarSelect();
  } catch (err) {
    carsGrid.innerHTML = `<p class="no-cars">${getNestedValue(translations[currentLang], 'cars.noCars') || 'No cars available.'}</p>`;
  }
}

// ================================================================
//  RENDER CARS
// ================================================================
function renderCars() {
  const t = translations[currentLang].cars;
  if (!carsData.length) {
    carsGrid.innerHTML = `<p class="no-cars">${t.noCars}</p>`;
    return;
  }

  carsGrid.innerHTML = carsData.map(car => {
    const statusText = t[car.status.toLowerCase()] || car.status;
    const statusClass = car.status.toLowerCase();
    const mainImg = car.images[0] || '';

    return `
      <div class="car-card" data-car-id="${car.id}">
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
      </div>
    `;
  }).join('');

  // Click to open modal
  document.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.carId);
      const car = carsData.find(c => c.id === id);
      if (car) openModal(car);
    });
  });
}

// ================================================================
//  CAR MODAL
// ================================================================
function openModal(car) {
  currentCarImages = [...car.images];
  currentImageIndex = 0;

  modal.dataset.carId = car.id;
  updateModalContent(car);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateModalContent(car) {
  // If called without argument, find the car from modal dataset
  if (!car) {
    const id = parseInt(modal.dataset.carId);
    car = carsData.find(c => c.id === id);
    if (!car) return;
  }

  const t = translations[currentLang].cars;
  const statusText = t[car.status.toLowerCase()] || car.status;
  const statusClass = car.status.toLowerCase();

  modalImage.src = currentCarImages[currentImageIndex] || '';
  modalImage.alt = car.name;
  modalImage.onerror = null;
  modalImage.style.display = '';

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
  const t = translations[currentLang].cars;
  modalImage.src = currentCarImages[currentImageIndex];
  galleryCounter.textContent = `${t.image} ${currentImageIndex + 1} ${t.of} ${currentCarImages.length}`;
}

galleryPrev.addEventListener('click', () => {
  if (currentCarImages.length === 0) return;
  currentImageIndex = (currentImageIndex - 1 + currentCarImages.length) % currentCarImages.length;
  updateGalleryImage();
});

galleryNext.addEventListener('click', () => {
  if (currentCarImages.length === 0) return;
  currentImageIndex = (currentImageIndex + 1) % currentCarImages.length;
  updateGalleryImage();
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Modal Book Now button
modalBookBtn.addEventListener('click', () => {
  const id = parseInt(modal.dataset.carId);
  const car = carsData.find(c => c.id === id);
  if (car) {
    closeModal();
    // Scroll to booking and select car
    document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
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
      <div class="about-card-icon"></div>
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
  const placeholder = carSelect.querySelector('option[value=""]');
  const optionsHTML = carsData
    .filter(car => car.status.toLowerCase() === 'available')
    .map(car => `<option value="${car.id}">${car.name} - ${car.price} MAD/day</option>`)
    .join('');

  carSelect.innerHTML = `<option value="">${getNestedValue(translations[currentLang], 'booking.placeholderCar') || 'Choose a car...'}</option>` + optionsHTML;
  if (currentValue) carSelect.value = currentValue;
}

// ================================================================
//  BOOKING FORM - WHATSAPP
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

  const car = carsData.find(c => c.id == carId);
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

  // Auto-set return date min when pickup date changes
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
//  INIT
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  loadCars();
  setMinDates();
});
