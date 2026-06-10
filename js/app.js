/* GT-LOCATION Client Portal Application Logic */

// Initial Mock Cars Dataset (Synced with LocalStorage if exists)
const INITIAL_CARS = [
  {
    id: 1,
    name: "Range Rover Sport",
    category: "suv",
    seats: 5,
    bags: 3,
    transmission: "Automatique",
    fuel: "Diesel",
    pricePerDay: 1200,
    availability: "available",
    imageColor: "#000000" // Black
  },
  {
    id: 2,
    name: "Mercedes-Benz C-Class",
    category: "sedan",
    seats: 5,
    bags: 2,
    transmission: "Automatique",
    fuel: "Essence",
    pricePerDay: 850,
    availability: "available",
    imageColor: "#555555" // Grey
  },
  {
    id: 3,
    name: "Dacia Sandero Stepway",
    category: "economy",
    seats: 5,
    bags: 1,
    transmission: "Manuelle",
    fuel: "Essence",
    pricePerDay: 250,
    availability: "available",
    imageColor: "#1565C0" // Blue
  },
  {
    id: 4,
    name: "Toyota Land Cruiser Prado",
    category: "4x4",
    seats: 7,
    bags: 4,
    transmission: "Automatique",
    fuel: "Diesel",
    pricePerDay: 1500,
    availability: "available",
    imageColor: "#D32F2F" // Red
  },
  {
    id: 5,
    name: "Hyundai Tucson",
    category: "suv",
    seats: 5,
    bags: 2,
    transmission: "Automatique",
    fuel: "Diesel",
    pricePerDay: 600,
    availability: "available",
    imageColor: "#263238" // Dark metallic
  },
  {
    id: 6,
    name: "Peugeot 208",
    category: "economy",
    seats: 5,
    bags: 1,
    transmission: "Manuelle",
    fuel: "Diesel",
    pricePerDay: 280,
    availability: "available",
    imageColor: "#FFFFFF" // White
  }
];

// Helper to generate elegant car SVG illustrations inline
function getCarSVG(category, color) {
  const strokeColor = color === "#FFFFFF" ? "#0D1B2A" : "#FFFFFF";
  if (category === "suv") {
    return `
      <svg viewBox="0 0 200 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="suvGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#222"/>
          </linearGradient>
        </defs>
        <!-- Ground Shadow -->
        <ellipse cx="100" cy="88" rx="80" ry="8" fill="rgba(0,0,0,0.15)"/>
        <!-- SUV Body -->
        <path d="M15,65 L18,50 Q22,40 38,40 L90,40 Q105,38 120,44 L165,48 Q185,50 185,65 L180,78 Q175,82 165,82 L35,82 Q20,82 15,65 Z" fill="url(#suvGrad)" stroke="#111" stroke-width="1.5"/>
        <!-- Cabin/Windows -->
        <path d="M40,43 L88,43 L88,58 L32,58 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <path d="M92,43 L120,45 L135,58 L92,58 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <!-- Lights -->
        <polygon points="15,62 25,60 22,68" fill="#FFEB3B"/> <!-- Front light -->
        <rect x="178" y="58" width="5" height="12" rx="1" fill="#FF1744"/> <!-- Tail light -->
        <!-- Wheels -->
        <circle cx="50" cy="80" r="14" fill="#111" stroke="#ccc" stroke-width="2"/>
        <circle cx="50" cy="80" r="6" fill="#666"/>
        <circle cx="150" cy="80" r="14" fill="#111" stroke="#ccc" stroke-width="2"/>
        <circle cx="150" cy="80" r="6" fill="#666"/>
        <!-- Details -->
        <line x1="28" y1="80" x2="35" y2="80" stroke="#fff" stroke-width="1.5"/>
        <rect x="80" y="66" width="30" height="2" fill="#fff" opacity="0.5"/>
      </svg>
    `;
  } else if (category === "sedan") {
    return `
      <svg viewBox="0 0 200 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sedanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#222"/>
          </linearGradient>
        </defs>
        <!-- Ground Shadow -->
        <ellipse cx="100" cy="88" rx="85" ry="6" fill="rgba(0,0,0,0.15)"/>
        <!-- Sedan Body -->
        <path d="M10,68 L22,58 Q32,46 55,46 L115,46 Q130,46 145,55 L185,62 Q195,65 190,75 L180,80 Q170,82 160,82 L40,82 Q20,82 10,68 Z" fill="url(#sedanGrad)" stroke="#111" stroke-width="1.5"/>
        <!-- Cabin/Windows -->
        <path d="M52,49 L88,49 L88,62 L42,62 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <path d="M92,49 L125,49 L138,62 L92,62 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <!-- Lights -->
        <polygon points="12,65 22,62 18,70" fill="#FFEB3B"/> <!-- Front -->
        <rect x="185" y="63" width="5" height="10" rx="1" fill="#FF1744"/> <!-- Tail -->
        <!-- Wheels -->
        <circle cx="48" cy="80" r="12" fill="#111" stroke="#ccc" stroke-width="2"/>
        <circle cx="48" cy="80" r="5" fill="#666"/>
        <circle cx="152" cy="80" r="12" fill="#111" stroke="#ccc" stroke-width="2"/>
        <circle cx="152" cy="80" r="5" fill="#666"/>
      </svg>
    `;
  } else if (category === "economy") {
    return `
      <svg viewBox="0 0 200 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="econGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#222"/>
          </linearGradient>
        </defs>
        <!-- Ground Shadow -->
        <ellipse cx="100" cy="88" rx="70" ry="7" fill="rgba(0,0,0,0.15)"/>
        <!-- Compact Body -->
        <path d="M20,70 L28,52 Q35,42 55,42 L110,42 Q125,42 135,48 L170,60 Q180,64 175,76 L170,80 Q160,82 150,82 L45,82 Q30,82 20,70 Z" fill="url(#econGrad)" stroke="#111" stroke-width="1.5"/>
        <!-- Windows -->
        <path d="M52,45 L88,45 L88,58 L42,58 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <path d="M92,45 L120,45 L128,58 L92,58 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <!-- Lights -->
        <polygon points="22,66 28,60 26,71" fill="#FFEB3B"/>
        <rect x="170" y="62" width="4" height="10" rx="1" fill="#FF1744"/>
        <!-- Wheels -->
        <circle cx="50" cy="80" r="11" fill="#111" stroke="#ccc" stroke-width="1.5"/>
        <circle cx="50" cy="80" r="4" fill="#666"/>
        <circle cx="140" cy="80" r="11" fill="#111" stroke="#ccc" stroke-width="1.5"/>
        <circle cx="140" cy="80" r="4" fill="#666"/>
      </svg>
    `;
  } else { // 4x4
    return `
      <svg viewBox="0 0 200 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="jeepGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#222"/>
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="100" cy="88" rx="80" ry="8" fill="rgba(0,0,0,0.15)"/>
        <!-- Boxy Body -->
        <path d="M15,66 L15,48 Q15,48 25,48 L35,48 L42,32 L132,32 L142,48 L175,48 L180,68 L178,78 L168,80 L32,80 L18,78 Z" fill="url(#jeepGrad)" stroke="#111" stroke-width="1.5"/>
        <!-- Windows -->
        <path d="M48,36 L88,36 L88,54 L44,54 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <path d="M92,36 L130,36 L124,54 L92,54 Z" fill="#E0F7FA" opacity="0.8" stroke="#111" stroke-width="1"/>
        <!-- Spare Wheel on back -->
        <rect x="178" y="52" width="8" height="20" rx="2" fill="#111" stroke="#333"/>
        <!-- Lights -->
        <circle cx="16" cy="56" r="4" fill="#FFEB3B"/>
        <!-- High Wheels -->
        <circle cx="52" cy="78" r="15" fill="#111" stroke="#ccc" stroke-width="2.5"/>
        <circle cx="52" cy="78" r="6" fill="#444"/>
        <circle cx="142" cy="78" r="15" fill="#111" stroke="#ccc" stroke-width="2.5"/>
        <circle cx="142" cy="78" r="6" fill="#444"/>
      </svg>
    `;
  }
}

// State variables
let cars = [];
let selectedCar = null;
let bookingDurationDays = 1;
let selectedExtras = {
  gps: false,
  seat: false,
  insurance: false
};
let currentStep = 1;

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
  // Setup dates selectors (default pickup: tomorrow, return: day after)
  const pickupInput = document.getElementById("pickup-date");
  const returnInput = document.getElementById("return-date");
  
  if (pickupInput && returnInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 3);

    pickupInput.min = today.toISOString().split("T")[0];
    pickupInput.value = tomorrow.toISOString().split("T")[0];
    returnInput.min = tomorrow.toISOString().split("T")[0];
    returnInput.value = dayAfter.toISOString().split("T")[0];
    
    // Listen to changes to calculate dates
    pickupInput.addEventListener("change", () => {
      returnInput.min = pickupInput.value;
      if (new Date(returnInput.value) <= new Date(pickupInput.value)) {
        const nextDay = new Date(pickupInput.value);
        nextDay.setDate(nextDay.getDate() + 2);
        returnInput.value = nextDay.toISOString().split("T")[0];
      }
      calculateDuration();
    });

    returnInput.addEventListener("change", () => {
      calculateDuration();
    });
  }

  // Load from local storage or set initial
  if (!localStorage.getItem("gt_fleet")) {
    localStorage.setItem("gt_fleet", JSON.stringify(INITIAL_CARS));
  }
  cars = JSON.parse(localStorage.getItem("gt_fleet"));

  calculateDuration();
  renderFleet("all");
});

function calculateDuration() {
  const pDate = new Date(document.getElementById("pickup-date").value);
  const rDate = new Date(document.getElementById("return-date").value);
  const diffTime = Math.abs(rDate - pDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  bookingDurationDays = diffDays || 1;
}

// Render Fleet Grid
function renderFleet(filterCategory, searchMatchIds = null) {
  const grid = document.getElementById("fleet-grid-container");
  if (!grid) return;
  
  grid.innerHTML = "";
  
  const filtered = cars.filter(car => {
    // Category filter
    if (filterCategory !== "all" && car.category !== filterCategory) return false;
    // Search match filter
    if (searchMatchIds && !searchMatchIds.includes(car.id)) return false;
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        <p style="font-size: 18px; font-weight: 500;">Aucun véhicule disponible pour ces critères.</p>
        <button class="btn-secondary" style="margin-top: 16px;" onclick="resetSearchFilters()">Réinitialiser les filtres</button>
      </div>
    `;
    return;
  }

  filtered.forEach(car => {
    const isRented = car.availability !== "available";
    const statusText = isRented ? "Louée" : "Réserver";
    const disabledAttr = isRented ? "disabled style='background-color: var(--text-muted); cursor: not-allowed; opacity: 0.7;'" : "";
    
    const card = document.createElement("div");
    card.className = "car-card";
    card.id = `car-card-${car.id}`;
    
    card.innerHTML = `
      <div class="car-img-wrapper">
        <span class="car-category-badge">${car.category}</span>
        <img src="img/cars/${car.id}.png" onerror="this.onerror=null; this.src='img/cars/' + (
          '${car.category}' === 'suv' ? '1.png' :
          '${car.category}' === 'sedan' ? '2.png' :
          '${car.category}' === 'economy' ? '3.png' : '4.png'
        );" alt="${car.name}" class="car-img">
      </div>
      <div class="car-details">
        <h3 class="car-title">${car.name}</h3>
        <div class="car-specs">
          <div class="spec-item">👤 <span>${car.seats} Places</span></div>
          <div class="spec-item">💼 <span>${car.bags} Bagages</span></div>
          <div class="spec-item">⚙️ <span>${car.transmission}</span></div>
          <div class="spec-item">⛽ <span>${car.fuel}</span></div>
        </div>
        <div class="car-pricing">
          <div class="price-box">
            <span class="price-num">${car.pricePerDay} MAD</span>
            <span class="price-unit">/ Jour</span>
          </div>
          <button class="btn-primary" onclick="openBookingModal(${car.id})" id="book-btn-${car.id}" ${disabledAttr}>${statusText}</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Category filter tabs handler
function filterFleet(category, element) {
  // Update buttons state
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => btn.classList.remove("active"));
  element.classList.add("active");
  
  // Re-render
  renderFleet(category);
}

// Apply Search widget filters
function applySearchFilters() {
  const selectedClass = document.getElementById("car-class").value;
  
  // Update category filter bar active state
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    const cat = btn.id.split("-")[1];
    if (cat === selectedClass) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  calculateDuration();
  renderFleet(selectedClass);
  
  // Smooth scroll down to fleet section
  document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
}

function resetSearchFilters() {
  document.getElementById("car-class").value = "all";
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 3);
  
  document.getElementById("pickup-date").value = tomorrow.toISOString().split("T")[0];
  document.getElementById("return-date").value = dayAfter.toISOString().split("T")[0];
  
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => btn.classList.remove("active"));
  document.getElementById("filter-all").classList.add("active");
  
  calculateDuration();
  renderFleet("all");
}

// WIZARD BOOKING MODAL LOGIC

function openBookingModal(carId) {
  selectedCar = cars.find(c => c.id === carId);
  if (!selectedCar) return;
  
  // Set modal title
  document.getElementById("modal-car-title").innerText = `Réserver: ${selectedCar.name}`;
  
  // Reset extras selection
  selectedExtras = { gps: false, seat: false, insurance: false };
  updateExtrasUI();
  
  // Setup pricing summary
  calculateDuration();
  updatePricingSummary();
  
  // Reset Wizard steps
  currentStep = 1;
  updateWizardStepUI();
  
  // Reset Driver form
  document.getElementById("driver-info-form").reset();
  
  // Set default payment mode
  document.getElementById("pay-on-arrival").checked = true;
  togglePaymentInputs(false);
  
  // Show Modal
  const modal = document.getElementById("booking-modal");
  modal.classList.add("open");
}

function closeBookingModal() {
  const modal = document.getElementById("booking-modal");
  modal.classList.remove("open");
  selectedCar = null;
}

function toggleExtra(extraId) {
  selectedExtras[extraId] = !selectedExtras[extraId];
  updateExtrasUI();
  updatePricingSummary();
}

function updateExtrasUI() {
  const extraIds = ['gps', 'seat', 'insurance'];
  extraIds.forEach(id => {
    const card = document.getElementById(`extra-${id}`);
    if (selectedExtras[id]) {
      card.classList.add("selected");
    } else {
      card.classList.remove("selected");
    }
  });
}

function updatePricingSummary() {
  if (!selectedCar) return;
  
  const basePrice = selectedCar.pricePerDay;
  const carTotal = basePrice * bookingDurationDays;
  
  let optionsDailyTotal = 0;
  if (selectedExtras.gps) optionsDailyTotal += 50;
  if (selectedExtras.seat) optionsDailyTotal += 30;
  if (selectedExtras.insurance) optionsDailyTotal += 120;
  
  const optionsTotal = optionsDailyTotal * bookingDurationDays;
  const grandTotal = carTotal + optionsTotal;
  
  document.getElementById("summary-base-price").innerText = `${basePrice} MAD`;
  document.getElementById("summary-days").innerText = `${bookingDurationDays} jour${bookingDurationDays > 1 ? 's' : ''}`;
  document.getElementById("summary-options-price").innerText = `${optionsTotal} MAD`;
  document.getElementById("summary-total-price").innerText = `${grandTotal} MAD`;
}

function togglePaymentInputs(show) {
  const cardFields = document.getElementById("payment-card-fields");
  if (show) {
    cardFields.style.display = "block";
    document.getElementById("card-num").required = true;
    document.getElementById("card-expiry").required = true;
    document.getElementById("card-cvv").required = true;
  } else {
    cardFields.style.display = "none";
    document.getElementById("card-num").required = false;
    document.getElementById("card-expiry").required = false;
    document.getElementById("card-cvv").required = false;
  }
}

function validateDriverForm() {
  const form = document.getElementById("driver-info-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return false;
  }
  return true;
}

function validatePaymentForm() {
  const payMethod = document.querySelector('input[name="payment-method"]:checked').value;
  if (payMethod === 'card') {
    const num = document.getElementById("card-num").value.trim();
    const exp = document.getElementById("card-expiry").value.trim();
    const cvv = document.getElementById("card-cvv").value.trim();
    if (!num || !exp || !cvv) {
      alert("Veuillez remplir les informations de carte bancaire.");
      return false;
    }
  }
  return true;
}

function nextWizardStep() {
  if (currentStep === 1) {
    currentStep = 2;
    updateWizardStepUI();
  } else if (currentStep === 2) {
    // Validate driver form
    if (validateDriverForm()) {
      currentStep = 3;
      updateWizardStepUI();
    }
  } else if (currentStep === 3) {
    // Validate payment
    if (validatePaymentForm()) {
      completeReservation();
    }
  } else if (currentStep === 4) {
    // Wizard complete, close modal
    closeBookingModal();
    renderFleet("all");
  }
}

function prevWizardStep() {
  if (currentStep > 1 && currentStep < 4) {
    currentStep--;
    updateWizardStepUI();
  }
}

function updateWizardStepUI() {
  // Toggle active panels
  for (let i = 1; i <= 4; i++) {
    const panel = document.getElementById(`panel-${i}`);
    const dot = document.getElementById(`step-dot-${i}`);
    
    if (i === currentStep) {
      panel.classList.add("active");
      dot.classList.add("active");
      dot.classList.remove("completed");
    } else {
      panel.classList.remove("active");
      if (i < currentStep) {
        dot.classList.add("completed");
        dot.classList.remove("active");
      } else {
        dot.classList.remove("completed", "active");
      }
    }
  }

  // Update navigation progress bar width
  const progressPercent = ((currentStep - 1) / 3) * 100;
  document.getElementById("wizard-progress-bar").style.width = `${progressPercent}%`;

  // Show/Hide buttons
  const prevBtn = document.getElementById("btn-prev-step");
  const nextBtn = document.getElementById("btn-next-step");
  
  if (currentStep === 1) {
    prevBtn.style.visibility = "hidden";
    nextBtn.innerText = "Continuer";
  } else if (currentStep === 2) {
    prevBtn.style.visibility = "visible";
    nextBtn.innerText = "Continuer";
  } else if (currentStep === 3) {
    prevBtn.style.visibility = "visible";
    nextBtn.innerText = "Confirmer la réservation";
  } else if (currentStep === 4) {
    prevBtn.style.visibility = "hidden";
    nextBtn.innerText = "Fermer";
  }
}

// Generate unique reservation ID
function generateResID() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "GT-2026-";
  for (let i = 0; i < 4; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

// Complete Reservation process and sync
function completeReservation() {
  const resId = generateResID();
  
  const pickupLoc = document.getElementById("pickup-location").value;
  const pickupDate = document.getElementById("pickup-date").value;
  const returnDate = document.getElementById("return-date").value;
  
  const firstName = document.getElementById("driver-fname").value;
  const lastName = document.getElementById("driver-lname").value;
  const email = document.getElementById("driver-email").value;
  const phone = document.getElementById("driver-phone").value;
  const license = document.getElementById("driver-license").value;
  const passport = document.getElementById("driver-passport").value;
  
  const payMethod = document.querySelector('input[name="payment-method"]:checked').value;
  
  // Calculate total price
  const basePrice = selectedCar.pricePerDay;
  const carTotal = basePrice * bookingDurationDays;
  let optionsDailyTotal = 0;
  if (selectedExtras.gps) optionsDailyTotal += 50;
  if (selectedExtras.seat) optionsDailyTotal += 30;
  if (selectedExtras.insurance) optionsDailyTotal += 120;
  
  const optionsTotal = optionsDailyTotal * bookingDurationDays;
  const totalCost = carTotal + optionsTotal;

  const reservation = {
    resId: resId,
    carId: selectedCar.id,
    carName: selectedCar.name,
    carCategory: selectedCar.category,
    pickupLocation: pickupLoc,
    pickupDate: pickupDate,
    returnDate: returnDate,
    duration: bookingDurationDays,
    driver: {
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      license: license,
      passport: passport
    },
    extras: { ...selectedExtras },
    paymentMethod: payMethod,
    totalCost: totalCost,
    status: "pending",
    timestamp: new Date().toISOString()
  };

  // Save Reservation to LocalStorage
  let reservations = JSON.parse(localStorage.getItem("gt_reservations")) || [];
  reservations.push(reservation);
  localStorage.setItem("gt_reservations", JSON.stringify(reservations));

  // Update Car Availability in LocalStorage
  // Note: Car is locked to "reserved" when approved in ERP, but let's keep track
  
  // Show confirmation screen
  document.getElementById("confirmed-res-id").innerText = resId;
  currentStep = 4;
  updateWizardStepUI();
}

// FLOATING HUB INTERACTIVITY (Chatbot & Complaints)
function toggleHubMenu() {
  const hub = document.getElementById("floating-hub");
  hub.classList.toggle("active");
}

function toggleHubWindow(windowId) {
  const windows = document.querySelectorAll(".hub-window");
  windows.forEach(w => {
    if (w.id !== windowId) w.classList.remove("active");
  });
  
  const target = document.getElementById(windowId);
  target.classList.toggle("active");
}

function closeHubWindow(windowId) {
  document.getElementById(windowId).classList.remove("active");
}

function handleChatKeyPress(event) {
  if (event.key === "Enter") {
    sendChatMessage();
  }
}

function sendChatMessage() {
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;
  
  appendChatMessage(text, "user");
  input.value = "";
  
  setTimeout(() => {
    let reply = "Bonjour cher client ! 😊 Comment puis-je vous aider aujourd'hui ? Si vous rencontrez un problème avec votre location, je vous recommande d'utiliser le bouton de réclamation (⚠️) ou le bouton d'assistance panne/accident (🚨) situés juste au-dessus du bouton flash ⚡ pour régler le problème rapidement avec notre équipe.";
    const query = text.toLowerCase();
    
    if (query.includes("tarif") || query.includes("prix") || query.includes("coute") || query.includes("coûte")) {
      reply = "Avec plaisir ! Nos tarifs débutent à 250 MAD/jour pour nos citadines et vont jusqu'à 1200 MAD/jour pour nos SUV de prestige. N'hésitez pas à consulter notre catalogue ci-dessus ! 🚗";
    } else if (query.includes("agadir") || query.includes("lieu") || query.includes("adresse")) {
      reply = "Nous sommes basés en plein cœur d'Agadir, et nous livrons également à la Marina, à Taghazout et directement à l'Aéroport Al Massira. 🌸";
    } else if (query.includes("aeroport") || query.includes("aéroport") || query.includes("livraison")) {
      reply = "Tout à fait ! Nous vous livrons gratuitement votre véhicule directement à l'Aéroport d'Agadir Al Massira 24h/24 et 7j/7. Un agent vous accueillera avec plaisir. ✈️";
    } else if (query.includes("dispo") || query.includes("flotte") || query.includes("voiture") || query.includes("véhicule")) {
      reply = "Notre flotte premium comprend des Range Rover, des berlines Mercedes Classe C, des Toyota Prado et des Hyundai Tucson. Nous serions ravis de préparer l'un d'eux pour vous ! 🌟";
    } else if (query.includes("probleme") || query.includes("problème") || query.includes("panne") || query.includes("accident") || query.includes("reclamation") || query.includes("réclamation")) {
      reply = "Je suis navré d'apprendre cela ! 😟 Pour régler cela immédiatement, je vous recommande vivement d'utiliser l'assistant du site : cliquez sur l'icône de réclamation (⚠️) pour un problème de service ou l'icône d'urgence (🚨) pour une assistance panne ou accident. Notre équipe prendra le relais en priorité absolue !";
    }
    
    appendChatMessage(reply, "bot");
  }, 600);
}

function appendChatMessage(text, sender) {
  const container = document.getElementById("chat-messages");
  if (!container) return;
  const msg = document.createElement("div");
  msg.className = `chat-msg ${sender}`;
  msg.innerText = text;
  container.appendChild(msg);
  
  const body = document.getElementById("chat-body");
  if (body) body.scrollTop = body.scrollHeight;
}

function submitClientComplaint() {
  const email = document.getElementById("complaint-email").value;
  const resId = document.getElementById("complaint-res-id").value;
  const message = document.getElementById("complaint-message").value;
  
  const complaint = {
    id: "REC-" + Date.now(),
    email: email,
    resId: resId || "N/A",
    message: message,
    status: "pending",
    timestamp: new Date().toISOString()
  };
  
  let complaints = JSON.parse(localStorage.getItem("gt_complaints")) || [];
  complaints.push(complaint);
  localStorage.setItem("gt_complaints", JSON.stringify(complaints));
  
  alert("Votre réclamation a bien été envoyée. Notre équipe la traitera dans les plus brefs délais.");
  
  document.getElementById("complaint-email").value = "";
  document.getElementById("complaint-res-id").value = "";
  document.getElementById("complaint-message").value = "";
  closeHubWindow("complaint-window");
}

function submitClientIncident() {
  const type = document.getElementById("incident-type").value;
  const email = document.getElementById("incident-email").value;
  const resId = document.getElementById("incident-res-id").value;
  const message = document.getElementById("incident-message").value;
  
  const incident = {
    id: "INC-" + Date.now(),
    type: type,
    email: email,
    resId: resId,
    message: message,
    status: "pending",
    timestamp: new Date().toISOString()
  };
  
  let incidents = JSON.parse(localStorage.getItem("gt_incidents")) || [];
  incidents.push(incident);
  localStorage.setItem("gt_incidents", JSON.stringify(incidents));
  
  alert("URGENCE SIGNALÉE ! Un agent GT-Location vous contacte immédiatement et dépêche une assistance à votre position.");
  
  document.getElementById("incident-email").value = "";
  document.getElementById("incident-res-id").value = "";
  document.getElementById("incident-message").value = "";
  closeHubWindow("emergency-window");
}
