/* GT-LOCATION ERP — Complete Business Management System */

// =============================================================
// GLOBAL STATE & DATA STORES
// =============================================================
let fleet = [];
let reservations = [];
let clients = [];
let invoices = [];
let maintenanceRecords = [];
let staff = [];
let expenses = [];
let complaints = [];
let incidents = [];
let trackedVehicles = {};
let activeHUDVehicleId = null;
let gpsAnimationId = null;
let currentModule = "dashboard";

// Agadir Map Path nodes for GPS simulation
const MAP_NODES = {
  taghazout: { name: "Taghazout", x: 80, y: 60 },
  marina: { name: "Marina Port", x: 185, y: 150 },
  cityCenter: { name: "Centre-Ville", x: 230, y: 220 },
  inezgane: { name: "Inezgane", x: 380, y: 290 },
  airport: { name: "Aéroport Al Massira", x: 500, y: 340 }
};

const GEOFENCE = { minX: 40, maxX: 560, minY: 40, maxY: 360 };

const VEHICLE_PATHS = [
  [MAP_NODES.taghazout, MAP_NODES.marina, MAP_NODES.cityCenter, MAP_NODES.inezgane, MAP_NODES.airport],
  [MAP_NODES.airport, MAP_NODES.inezgane, MAP_NODES.cityCenter, MAP_NODES.marina],
  [MAP_NODES.cityCenter, MAP_NODES.inezgane, MAP_NODES.airport, MAP_NODES.inezgane, MAP_NODES.cityCenter]
];

// =============================================================
// SEED DATA — Comprehensive demo data for all modules
// =============================================================
function seedDemoData() {
  // FLEET
  if (!localStorage.getItem("gt_fleet") || JSON.parse(localStorage.getItem("gt_fleet")).length === 0) {
    fleet = [
      { id: 1, name: "Range Rover Sport", category: "suv", seats: 5, bags: 3, transmission: "Automatique", fuel: "Diesel", pricePerDay: 800, availability: "rented", imageColor: "#1A1A1A", plate: "23456-B-8", km: 42300, year: 2024 },
      { id: 2, name: "Mercedes Classe C", category: "sedan", seats: 5, bags: 2, transmission: "Automatique", fuel: "Diesel", pricePerDay: 600, availability: "available", imageColor: "#C0C0C0", plate: "34567-A-16", km: 31200, year: 2023 },
      { id: 3, name: "Dacia Logan", category: "economy", seats: 5, bags: 2, transmission: "Manuelle", fuel: "Diesel", pricePerDay: 200, availability: "available", imageColor: "#FFFFFF", plate: "45678-C-8", km: 87400, year: 2022 },
      { id: 4, name: "Toyota Land Cruiser", category: "4x4", seats: 7, bags: 4, transmission: "Automatique", fuel: "Diesel", pricePerDay: 1200, availability: "rented", imageColor: "#2F4F4F", plate: "56789-B-8", km: 28100, year: 2024 },
      { id: 5, name: "BMW Série 3", category: "sedan", seats: 5, bags: 2, transmission: "Automatique", fuel: "Essence", pricePerDay: 700, availability: "available", imageColor: "#0A0A0A", plate: "67890-A-16", km: 19800, year: 2024 },
      { id: 6, name: "Clio 5", category: "economy", seats: 5, bags: 1, transmission: "Manuelle", fuel: "Essence", pricePerDay: 180, availability: "maintenance", imageColor: "#FF0000", plate: "78901-C-8", km: 95600, year: 2021 },
      { id: 7, name: "Hyundai Tucson", category: "suv", seats: 5, bags: 3, transmission: "Automatique", fuel: "Diesel", pricePerDay: 550, availability: "available", imageColor: "#1E3A5F", plate: "89012-B-8", km: 35200, year: 2023 },
      { id: 8, name: "Volkswagen Golf 8", category: "economy", seats: 5, bags: 2, transmission: "Automatique", fuel: "Diesel", pricePerDay: 350, availability: "available", imageColor: "#2C2C2C", plate: "90123-A-16", km: 28700, year: 2023 },
      { id: 9, name: "Toyota Hilux", category: "4x4", seats: 5, bags: 3, transmission: "Manuelle", fuel: "Diesel", pricePerDay: 900, availability: "available", imageColor: "#8B4513", plate: "01234-B-8", km: 52400, year: 2022 },
      { id: 10, name: "Audi A4", category: "sedan", seats: 5, bags: 2, transmission: "Automatique", fuel: "Diesel", pricePerDay: 750, availability: "rented", imageColor: "#1C1C1C", plate: "12345-A-8", km: 22100, year: 2024 }
    ];
    localStorage.setItem("gt_fleet", JSON.stringify(fleet));
  }

  // CLIENTS
  if (!localStorage.getItem("gt_clients") || JSON.parse(localStorage.getItem("gt_clients")).length === 0) {
    clients = [
      { id: 1, firstName: "Mohammed", lastName: "Amrani", email: "m.amrani@gmail.com", phone: "+212 661-234567", license: "12/987654", cin: "AB123456", address: "Agadir, Hay Salam", type: "vip", notes: "Client fidèle depuis 2020", totalRentals: 12, totalSpent: 48000, createdAt: "2020-03-15" },
      { id: 2, firstName: "Sophie", lastName: "Durand", email: "sophie.d@orange.fr", phone: "+33 6 78 90 12 34", license: "FR-2345678", cin: "FR987654", address: "Paris, France", type: "standard", notes: "Touriste régulière", totalRentals: 3, totalSpent: 7200, createdAt: "2024-06-10" },
      { id: 3, firstName: "Youssef", lastName: "Benali", email: "y.benali@hotmail.com", phone: "+212 654-876543", license: "16/543210", cin: "BJ456789", address: "Casablanca, Maroc", type: "entreprise", notes: "Location pour entreprise ORACLETECH", totalRentals: 8, totalSpent: 32000, createdAt: "2022-01-20" },
      { id: 4, firstName: "Emma", lastName: "Johnson", email: "emma.j@mail.co.uk", phone: "+44 7911 123456", license: "UK-8765432", cin: "UK765432", address: "London, UK", type: "standard", notes: "", totalRentals: 1, totalSpent: 4800, createdAt: "2026-05-01" },
      { id: 5, firstName: "Karim", lastName: "El Idrissi", email: "karim.elid@gmail.com", phone: "+212 678-112233", license: "08/112233", cin: "CD112233", address: "Agadir, Founty", type: "vip", notes: "Directeur hotel Atlas", totalRentals: 15, totalSpent: 67500, createdAt: "2019-11-05" },
      { id: 6, firstName: "Fatima", lastName: "Zahra Bennani", email: "fz.bennani@yahoo.com", phone: "+212 661-998877", license: "08/998877", cin: "EF998877", address: "Tiznit, Maroc", type: "standard", notes: "", totalRentals: 2, totalSpent: 3600, createdAt: "2025-12-10" },
      { id: 7, firstName: "Pierre", lastName: "Martin", email: "p.martin@sfr.fr", phone: "+33 6 12 34 56 78", license: "FR-1122334", cin: "FR112233", address: "Lyon, France", type: "standard", notes: "Recommandé par hotel", totalRentals: 4, totalSpent: 12800, createdAt: "2024-07-22" },
      { id: 8, firstName: "Hassan", lastName: "Tazi", email: "h.tazi@gmail.com", phone: "+212 655-445566", license: "08/445566", cin: "GH445566", address: "Agadir, Cité Dakhla", type: "entreprise", notes: "Société transport TAZI SARL", totalRentals: 20, totalSpent: 96000, createdAt: "2018-04-12" }
    ];
    localStorage.setItem("gt_clients", JSON.stringify(clients));
  }

  // RESERVATIONS
  if (!localStorage.getItem("gt_reservations") || JSON.parse(localStorage.getItem("gt_reservations")).length === 0) {
    reservations = [
      { resId: "GT-2026-A1B2", carId: 1, carName: "Range Rover Sport", driver: { firstName: "Mohammed", lastName: "Amrani", phone: "+212 661-234567", email: "m.amrani@gmail.com", license: "12/987654", passport: "AB123456" }, clientId: 1, pickupLocation: "Agadir Aéroport Al Massira", pickupDate: "2026-06-08", returnDate: "2026-06-15", duration: 7, extras: { gps: true, seat: false, insurance: true }, totalCost: 6790, paymentMethod: "card", status: "active", timestamp: "2026-06-07T10:00:00Z" },
      { resId: "GT-2026-C3D4", carId: 4, carName: "Toyota Land Cruiser", driver: { firstName: "Youssef", lastName: "Benali", phone: "+212 654-876543", email: "y.benali@hotmail.com", license: "16/543210", passport: "BJ456789" }, clientId: 3, pickupLocation: "Agadir Centre-Ville", pickupDate: "2026-06-09", returnDate: "2026-06-14", duration: 5, extras: { gps: true, seat: true, insurance: false }, totalCost: 6400, paymentMethod: "arrival", status: "active", timestamp: "2026-06-08T14:00:00Z" },
      { resId: "GT-2026-E5F6", carId: 10, carName: "Audi A4", driver: { firstName: "Pierre", lastName: "Martin", phone: "+33 6 12 34 56 78", email: "p.martin@sfr.fr", license: "FR-1122334", passport: "FR112233" }, clientId: 7, pickupLocation: "Taghazout Hotels", pickupDate: "2026-06-10", returnDate: "2026-06-17", duration: 7, extras: { gps: true, seat: false, insurance: true }, totalCost: 6440, paymentMethod: "card", status: "active", timestamp: "2026-06-09T08:30:00Z" },
      { resId: "GT-2026-G7H8", carId: 2, carName: "Mercedes Classe C", driver: { firstName: "Emma", lastName: "Johnson", phone: "+44 7911 123456", email: "emma.j@mail.co.uk", license: "UK-8765432", passport: "UK765432" }, clientId: 4, pickupLocation: "Agadir Aéroport Al Massira", pickupDate: "2026-06-12", returnDate: "2026-06-16", duration: 4, extras: { gps: false, seat: false, insurance: true }, totalCost: 2880, paymentMethod: "card", status: "pending", timestamp: "2026-06-09T18:00:00Z" },
      { resId: "GT-2026-I9J0", carId: 5, carName: "BMW Série 3", driver: { firstName: "Karim", lastName: "El Idrissi", phone: "+212 678-112233", email: "karim.elid@gmail.com", license: "08/112233", passport: "CD112233" }, clientId: 5, pickupLocation: "Agadir Marina", pickupDate: "2026-06-14", returnDate: "2026-06-21", duration: 7, extras: { gps: true, seat: false, insurance: false }, totalCost: 5250, paymentMethod: "arrival", status: "pending", timestamp: "2026-06-10T09:00:00Z" },
      { resId: "GT-2026-K1L2", carId: 3, carName: "Dacia Logan", driver: { firstName: "Fatima", lastName: "Zahra Bennani", phone: "+212 661-998877", email: "fz.bennani@yahoo.com", license: "08/998877", passport: "EF998877" }, clientId: 6, pickupLocation: "Agadir Centre-Ville", pickupDate: "2026-05-20", returnDate: "2026-05-25", duration: 5, extras: { gps: false, seat: false, insurance: false }, totalCost: 1000, paymentMethod: "arrival", status: "completed", timestamp: "2026-05-18T11:00:00Z" }
    ];
    localStorage.setItem("gt_reservations", JSON.stringify(reservations));
  }

  // INVOICES
  if (!localStorage.getItem("gt_invoices") || JSON.parse(localStorage.getItem("gt_invoices")).length === 0) {
    invoices = [
      { id: "FAC-2026-001", resId: "GT-2026-A1B2", clientId: 1, clientName: "Mohammed Amrani", date: "2026-06-08", dueDate: "2026-06-22", amount: 6790, tax: 1358, totalTTC: 8148, status: "paid", paidDate: "2026-06-08" },
      { id: "FAC-2026-002", resId: "GT-2026-C3D4", clientId: 3, clientName: "Youssef Benali", date: "2026-06-09", dueDate: "2026-06-23", amount: 6400, tax: 1280, totalTTC: 7680, status: "pending", paidDate: null },
      { id: "FAC-2026-003", resId: "GT-2026-E5F6", clientId: 7, clientName: "Pierre Martin", date: "2026-06-10", dueDate: "2026-06-24", amount: 6440, tax: 1288, totalTTC: 7728, status: "paid", paidDate: "2026-06-10" },
      { id: "FAC-2026-004", resId: "GT-2026-K1L2", clientId: 6, clientName: "Fatima Zahra Bennani", date: "2026-05-20", dueDate: "2026-06-03", amount: 1000, tax: 200, totalTTC: 1200, status: "paid", paidDate: "2026-05-25" },
      { id: "FAC-2026-005", resId: "GT-2026-OLD1", clientId: 8, clientName: "Hassan Tazi", date: "2026-05-10", dueDate: "2026-05-24", amount: 9600, tax: 1920, totalTTC: 11520, status: "overdue", paidDate: null }
    ];
    localStorage.setItem("gt_invoices", JSON.stringify(invoices));
  }

  // MAINTENANCE
  if (!localStorage.getItem("gt_maintenance") || JSON.parse(localStorage.getItem("gt_maintenance")).length === 0) {
    maintenanceRecords = [
      { id: 1, carId: 6, carName: "Clio 5", type: "Freins", date: "2026-06-10", cost: 2800, priority: "urgent", status: "in-progress", notes: "Remplacement plaquettes et disques avant" },
      { id: 2, carId: 3, carName: "Dacia Logan", type: "Vidange & Filtres", date: "2026-06-15", cost: 600, priority: "normal", status: "planned", notes: "Vidange 100 000 km" },
      { id: 3, carId: 9, carName: "Toyota Hilux", type: "Pneus", date: "2026-06-18", cost: 4800, priority: "high", status: "planned", notes: "Remplacement 4 pneus tout-terrain BF Goodrich" },
      { id: 4, carId: 7, carName: "Hyundai Tucson", type: "Climatisation", date: "2026-06-20", cost: 1200, priority: "normal", status: "planned", notes: "Recharge gaz et vérification compresseur" },
      { id: 5, carId: 2, carName: "Mercedes Classe C", type: "Contrôle Technique", date: "2026-05-28", cost: 350, priority: "normal", status: "completed", notes: "Visite technique annuelle - Conforme" },
      { id: 6, carId: 1, carName: "Range Rover Sport", type: "Diagnostic Électronique", date: "2026-05-15", cost: 500, priority: "normal", status: "completed", notes: "Diagnostic système télématique GPS" },
      { id: 7, carId: 4, carName: "Toyota Land Cruiser", type: "Vidange & Filtres", date: "2026-05-05", cost: 1200, priority: "normal", status: "completed", notes: "Huile synthétique + filtre à air neuf" }
    ];
    localStorage.setItem("gt_maintenance", JSON.stringify(maintenanceRecords));
  }

  // STAFF
  if (!localStorage.getItem("gt_staff") || JSON.parse(localStorage.getItem("gt_staff")).length === 0) {
    staff = [
      { id: 1, firstName: "Hamza", lastName: "Elabbar", role: "Responsable Agence", salary: 12000, phone: "+212 661-111111", status: "active", hireDate: "2018-01-15" },
      { id: 2, firstName: "Amina", lastName: "Ezzahiri", role: "Agent Commercial", salary: 6500, phone: "+212 662-222222", status: "active", hireDate: "2020-03-01" },
      { id: 3, firstName: "Rachid", lastName: "Bouazza", role: "Chauffeur Livreur", salary: 5000, phone: "+212 663-333333", status: "active", hireDate: "2019-06-10" },
      { id: 4, firstName: "Omar", lastName: "Tahiri", role: "Mécanicien", salary: 6000, phone: "+212 664-444444", status: "active", hireDate: "2021-02-20" },
      { id: 5, firstName: "Laila", lastName: "Mansouri", role: "Comptable", salary: 8000, phone: "+212 665-555555", status: "active", hireDate: "2020-09-01" },
      { id: 6, firstName: "Samir", lastName: "Idrissi", role: "Support Client", salary: 5500, phone: "+212 666-666666", status: "active", hireDate: "2022-01-15" },
      { id: 7, firstName: "Hassan", lastName: "Moulay", role: "Chauffeur Livreur", salary: 5000, phone: "+212 667-777777", status: "leave", hireDate: "2023-04-01" },
      { id: 8, firstName: "Nadia", lastName: "Cherkaoui", role: "Agent Commercial", salary: 6500, phone: "+212 668-888888", status: "active", hireDate: "2024-01-10" },
      { id: 9, firstName: "Yassine", lastName: "Belhaj", role: "Technicien GPS", salary: 7000, phone: "+212 669-999999", status: "active", hireDate: "2021-07-15" }
    ];
    localStorage.setItem("gt_staff", JSON.stringify(staff));
  }

  // EXPENSES
  if (!localStorage.getItem("gt_expenses") || JSON.parse(localStorage.getItem("gt_expenses")).length === 0) {
    expenses = [
      { id: 1, name: "Assurance flotte (Juin)", category: "Assurance", amount: 15000, date: "2026-06-01", type: "expense", icon: "🛡" },
      { id: 2, name: "Carburant diesel (stock)", category: "Carburant", amount: 8500, date: "2026-06-03", type: "expense", icon: "⛽" },
      { id: 3, name: "Loyer agence Centre-Ville", category: "Loyer", amount: 12000, date: "2026-06-01", type: "expense", icon: "🏢" },
      { id: 4, name: "Salaires Juin (9 employés)", category: "Salaires", amount: 61500, date: "2026-06-05", type: "expense", icon: "👥" },
      { id: 5, name: "Pièces détachées garage", category: "Maintenance", amount: 4200, date: "2026-06-07", type: "expense", icon: "🔧" },
      { id: 6, name: "Abonnement GPS / Télématique", category: "Technologie", amount: 3500, date: "2026-06-01", type: "expense", icon: "📡" },
      { id: 7, name: "Publicité Google Ads", category: "Marketing", amount: 2500, date: "2026-06-02", type: "expense", icon: "📢" },
      { id: 8, name: "Electricité et eau agence", category: "Charges", amount: 1800, date: "2026-06-01", type: "expense", icon: "💡" },
      { id: 9, name: "Fournitures bureau", category: "Charges", amount: 600, date: "2026-06-04", type: "expense", icon: "📝" },
      { id: 10, name: "Frais bancaires", category: "Finance", amount: 450, date: "2026-06-01", type: "expense", icon: "🏦" }
    ];
    localStorage.setItem("gt_expenses", JSON.stringify(expenses));
  }

  // COMPLAINTS
  if (!localStorage.getItem("gt_complaints") || JSON.parse(localStorage.getItem("gt_complaints")).length === 0) {
    complaints = [
      { id: "REC-1001", email: "jean.dupont@gmail.com", resId: "GT-2026-A1B2", message: "Le GPS n'était pas activé lors de la réception de la voiture à l'aéroport.", status: "pending", timestamp: "2026-06-09T14:30:00.000Z" },
      { id: "REC-1002", email: "yassine.b@outlook.com", resId: "GT-2026-C3D4", message: "Retard de 20 minutes pour la livraison à l'hôtel de Taghazout.", status: "resolved", timestamp: "2026-06-08T09:15:00.000Z" }
    ];
    localStorage.setItem("gt_complaints", JSON.stringify(complaints));
  }

  // INCIDENTS
  if (!localStorage.getItem("gt_incidents") || JSON.parse(localStorage.getItem("gt_incidents")).length === 0) {
    incidents = [
      { id: "INC-5001", type: "Accident", email: "martin.p@gmail.com", resId: "GT-2026-B5C6", message: "Collision légère au rond-point de la Marina d'Agadir. Pas de blessés.", status: "pending", timestamp: "2026-06-09T22:10:00.000Z" },
      { id: "INC-5002", type: "Panne", email: "sophie.l@yahoo.fr", resId: "GT-2026-D7E8", message: "Témoin moteur rouge allumé et surchauffe près de l'Aéroport Al Massira.", status: "resolved", timestamp: "2026-06-08T16:45:00.000Z" }
    ];
    localStorage.setItem("gt_incidents", JSON.stringify(incidents));
  }
}

// =============================================================
// INITIALIZATION
// =============================================================
document.addEventListener("DOMContentLoaded", () => {
  seedDemoData();
  loadAllData();
  updateDashboard();
  renderRevenueChart();
  renderReservationsTable();
  renderFleetTable();
  renderClientsTable();
  renderContratsPanel();
  renderComplaintsTable();
  renderIncidentsTable();
  renderInvoicesTable();
  renderMaintenanceModule();
  renderStaffGrid();
  updateComptabilite();
  updateSidebarBadges();
  addMockAlerts();
  renderRecentActivity();

  const canvas = document.getElementById("gpsCanvas");
  if (canvas) { canvas.width = 600; canvas.height = 400; }

  syncTrackedVehicles();
  setInterval(simulationTick, 1000);

  // Update clock
  updateERPClock();
  setInterval(updateERPClock, 60000);
});

function updateERPClock() {
  const el = document.getElementById("erp-datetime");
  if (el) {
    const now = new Date();
    el.innerText = now.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) + " — " + now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }
}

// =============================================================
// DATA PERSISTENCE
// =============================================================
function loadAllData() {
  fleet = JSON.parse(localStorage.getItem("gt_fleet")) || [];
  reservations = JSON.parse(localStorage.getItem("gt_reservations")) || [];
  clients = JSON.parse(localStorage.getItem("gt_clients")) || [];
  invoices = JSON.parse(localStorage.getItem("gt_invoices")) || [];
  maintenanceRecords = JSON.parse(localStorage.getItem("gt_maintenance")) || [];
  staff = JSON.parse(localStorage.getItem("gt_staff")) || [];
  expenses = JSON.parse(localStorage.getItem("gt_expenses")) || [];
  complaints = JSON.parse(localStorage.getItem("gt_complaints")) || [];
  incidents = JSON.parse(localStorage.getItem("gt_incidents")) || [];

  // Proactive migration for Hamza Elabbar as Responsable Agence
  if (staff.length > 0 && staff[0].firstName === "Khalid") {
    staff[0].firstName = "Hamza";
    staff[0].lastName = "Elabbar";
    saveAllData();
  }
}

function saveAllData() {
  localStorage.setItem("gt_fleet", JSON.stringify(fleet));
  localStorage.setItem("gt_reservations", JSON.stringify(reservations));
  localStorage.setItem("gt_clients", JSON.stringify(clients));
  localStorage.setItem("gt_invoices", JSON.stringify(invoices));
  localStorage.setItem("gt_maintenance", JSON.stringify(maintenanceRecords));
  localStorage.setItem("gt_staff", JSON.stringify(staff));
  localStorage.setItem("gt_expenses", JSON.stringify(expenses));
  localStorage.setItem("gt_complaints", JSON.stringify(complaints));
  localStorage.setItem("gt_incidents", JSON.stringify(incidents));
}

// =============================================================
// MODULE NAVIGATION
// =============================================================
function switchModule(moduleId) {
  currentModule = moduleId;
  document.querySelectorAll(".erp-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".erp-sidebar-item").forEach(i => i.classList.remove("active"));

  document.getElementById(`panel-${moduleId}`).classList.add("active");
  document.getElementById(`nav-${moduleId}`).classList.add("active");

  // GPS lifecycle
  if (moduleId === "gps") { startGPSSimulation(); } else { stopGPSSimulation(); }

  // Refresh data on module switch
  loadAllData();
  updateDashboard();
  if (moduleId === "reservations") renderReservationsTable();
  if (moduleId === "fleet") renderFleetTable();
  if (moduleId === "clients") renderClientsTable();
  if (moduleId === "contrats") renderContratsPanel();
  if (moduleId === "facturation") renderInvoicesTable();
  if (moduleId === "maintenance") renderMaintenanceModule();
  if (moduleId === "comptabilite") updateComptabilite();
  if (moduleId === "rh") renderStaffGrid();
  if (moduleId === "reclamations") renderComplaintsTable();
  if (moduleId === "incidents") renderIncidentsTable();

  // Close mobile sidebar
  document.getElementById("erp-sidebar").classList.remove("open");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("open");
}

function updateSidebarBadges() {
  const pendingRes = reservations.filter(r => r.status === "pending").length;
  const badgePending = document.getElementById("badge-pending-res");
  if (badgePending) badgePending.innerText = pendingRes;

  const urgentMaint = maintenanceRecords.filter(m => m.priority === "urgent" && m.status !== "completed").length;
  const badgeMaint = document.getElementById("badge-maint-urgent");
  if (badgeMaint) badgeMaint.innerText = urgentMaint;

  const pendingComplaints = complaints.filter(c => c.status === "pending").length;
  const badgeComplaints = document.getElementById("badge-reclamations-count");
  if (badgeComplaints) badgeComplaints.innerText = pendingComplaints;

  const pendingIncidents = incidents.filter(i => i.status === "pending").length;
  const badgeIncidents = document.getElementById("badge-incidents-count");
  if (badgeIncidents) badgeIncidents.innerText = pendingIncidents;
}

// =============================================================
// DASHBOARD MODULE
// =============================================================
function updateDashboard() {
  loadAllData();
  const totalFleet = fleet.length;
  const availableFleet = fleet.filter(c => c.availability === "available").length;
  const activeRentals = reservations.filter(r => r.status === "active").length;
  const revenue = reservations.filter(r => r.status === "active" || r.status === "completed").reduce((s, r) => s + r.totalCost, 0);
  const utilization = totalFleet > 0 ? Math.round((activeRentals / totalFleet) * 100) : 0;
  const pendingCount = reservations.filter(r => r.status === "pending").length;

  document.getElementById("val-fleet-count").innerText = totalFleet;
  document.getElementById("val-fleet-avail").innerText = availableFleet;
  document.getElementById("val-rentals-active").innerText = activeRentals;
  document.getElementById("val-revenue-total").innerText = `${revenue.toLocaleString()} MAD`;
  document.getElementById("val-utilization-rate").innerText = `${utilization}%`;
  
  const valClients = document.getElementById("val-clients-count");
  if (valClients) valClients.innerText = clients.length;
  const valPending = document.getElementById("val-pending-count");
  if (valPending) valPending.innerText = pendingCount;

  const utilTrend = document.getElementById("val-utilization-trend");
  if (utilTrend) {
    if (utilization > 70) { utilTrend.innerText = "Demande forte"; utilTrend.className = "kpi-trend up"; }
    else { utilTrend.innerText = "Ce mois"; utilTrend.className = "kpi-trend"; }
  }

  updateSidebarBadges();
}

function renderRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, 'rgba(33,150,243,0.35)');
  gradient.addColorStop(1, 'rgba(33,150,243,0)');

  if (window.myRevenueChart) {
    window.myRevenueChart.destroy();
  }

  window.myRevenueChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan','Fév','Mar','Avr','Mai','Juin'],
      datasets: [{
        data: [42000, 58000, 51000, 88000, 102000, 125000],
        borderColor: '#2196F3',
        borderWidth: 3,
        backgroundColor: gradient,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#0E1B2E',
        pointBorderColor: '#2196F3',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0E1B2E',
          borderColor: '#2196F3',
          borderWidth: 1,
          titleColor: '#fff',
          bodyColor: '#2196F3',
          bodyFont: { weight: '700' },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (context) => `${context.parsed.y.toLocaleString('fr-FR')} MAD`
          }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,0.04)', borderDash: [4,4] },
          ticks: { color: '#5C6B7E', callback: v => (v/1000)+'K' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#5C6B7E' }
        }
      }
    }
  });
}

function renderRecentActivity() {
  const list = document.getElementById("recent-activity-list");
  if (!list) return;

  const activities = [
    { text: "Réservation GT-2026-A1B2 activée — Range Rover Sport", time: "Il y a 2h", icon: "🚗" },
    { text: "Client Mohammed Amrani — contrat démarré", time: "Il y a 2h", icon: "👤" },
    { text: "Facture FAC-2026-003 payée par Pierre Martin", time: "Il y a 5h", icon: "💳" },
    { text: "Intervention freins planifiée pour Clio 5", time: "Hier", icon: "🔧" },
    { text: "Nouveau client Emma Johnson ajoutée au CRM", time: "Hier", icon: "👥" },
    { text: "GPS alerte vitesse — Toyota Land Cruiser (128 km/h)", time: "Hier", icon: "⚡" }
  ];

  list.innerHTML = "";
  activities.forEach(a => {
    list.innerHTML += `<div class="expense-item"><div class="expense-info"><div class="expense-icon">${a.icon}</div><div class="expense-detail"><div class="expense-name">${a.text}</div><div class="expense-cat">${a.time}</div></div></div></div>`;
  });
}

// =============================================================
// ALERTS
// =============================================================
const mockAlertMessages = [
  { text: "Traceur GPS véhicule #3 activé.", type: "success", time: "Il y a 5 min" },
  { text: "Assistance client sollicitée à Taghazout.", type: "warning", time: "Il y a 15 min" },
  { text: "Véhicule #1 : Niveau carburant bas (18%).", type: "warning", time: "Il y a 45 min" }
];

function addMockAlerts() {
  const list = document.getElementById("dashboard-alerts-list");
  if (!list) return;
  list.innerHTML = "";
  mockAlertMessages.forEach(msg => pushAlertToUI(msg.text, msg.type, msg.time));
  updateAlertsCount();
}

function pushAlertToUI(text, type, time = "À l'instant") {
  const list = document.getElementById("dashboard-alerts-list");
  if (!list) return;
  const item = document.createElement("div");
  item.className = `alert-item ${type}`;
  let icon = "🔔";
  if (type === "danger") icon = "⚠️";
  if (type === "warning") icon = "⚡";
  if (type === "success") icon = "✓";
  item.innerHTML = `<div class="alert-icon">${icon}</div><div class="alert-body"><div class="alert-text">${text}</div><div class="alert-time">${time}</div></div>`;
  list.insertBefore(item, list.firstChild);
  if (list.children.length > 8) list.removeChild(list.lastChild);
  updateAlertsCount();
}

function updateAlertsCount() {
  const badge = document.getElementById("alerts-count-badge");
  const list = document.getElementById("dashboard-alerts-list");
  if (badge && list) badge.innerText = `${list.children.length} Alertes`;
}

// =============================================================
// RESERVATIONS MODULE
// =============================================================
function renderReservationsTable() {
  const tbody = document.getElementById("reservations-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  // Stats
  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("res-stat-total", reservations.length);
  el("res-stat-pending", reservations.filter(r => r.status === "pending").length);
  el("res-stat-active", reservations.filter(r => r.status === "active").length);
  el("res-stat-revenue", reservations.filter(r => r.status === "active" || r.status === "completed").reduce((s, r) => s + r.totalCost, 0).toLocaleString() + " MAD");
  el("reservations-total-count", reservations.length);

  if (reservations.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:30px;">Aucune réservation enregistrée.</td></tr>`;
    return;
  }

  const sorted = [...reservations].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  sorted.forEach(res => {
    const tr = document.createElement("tr");
    tr.id = `res-row-${res.resId}`;

    let actionButtons = "";
    if (res.status === "pending") {
      actionButtons = `<button class="btn-erp btn-erp-success btn-erp-sm" onclick="approveReservation('${res.resId}')">Approuver</button><button class="btn-erp btn-erp-danger btn-erp-sm" onclick="cancelReservation('${res.resId}')">Annuler</button>`;
    } else if (res.status === "approved") {
      actionButtons = `<button class="btn-erp btn-erp-primary btn-erp-sm" onclick="checkoutReservation('${res.resId}')">Livrer</button><button class="btn-erp btn-erp-danger btn-erp-sm" onclick="cancelReservation('${res.resId}')">Annuler</button>`;
    } else if (res.status === "active") {
      actionButtons = `<button class="btn-erp btn-erp-warning btn-erp-sm" onclick="checkinReservation('${res.resId}')">Retour</button>`;
    } else {
      actionButtons = `<span style="color:var(--text-muted);font-size:11px;">Archivé</span>`;
    }

    tr.innerHTML = `
      <td><strong>${res.resId}</strong></td>
      <td><div style="font-weight:600;">${res.driver.firstName} ${res.driver.lastName}</div><div style="font-size:11px;color:var(--text-muted);">${res.driver.phone}</div></td>
      <td>${res.carName}</td>
      <td><div style="font-size:12px;">📍 ${res.pickupLocation}</div><div style="font-size:11px;color:var(--text-muted);">${res.pickupDate} → ${res.returnDate} (${res.duration}j)</div></td>
      <td><strong>${res.totalCost.toLocaleString()} MAD</strong><br><span style="font-size:10px;color:var(--text-muted);">${res.paymentMethod === 'arrival' ? 'Sur place' : 'Carte'}</span></td>
      <td><span class="badge status-${res.status}">${res.status}</span></td>
      <td><div style="display:flex;gap:4px;flex-wrap:wrap;">${actionButtons}</div></td>`;
    tbody.appendChild(tr);
  });
}

function filterReservationsTable() {
  const query = (document.getElementById("search-reservations").value || "").toLowerCase();
  const statusFilter = document.getElementById("filter-res-status").value;
  const rows = document.querySelectorAll("#reservations-table-body tr");
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const matchesStatus = statusFilter === "all" || text.includes(statusFilter);
    row.style.display = matchesQuery && matchesStatus ? "" : "none";
  });
}

function approveReservation(resId) {
  const res = reservations.find(r => r.resId === resId); if (!res) return;
  res.status = "approved";
  saveAllData(); updateDashboard(); renderReservationsTable();
  pushAlertToUI(`Réservation ${resId} approuvée.`, "success");
}

function checkoutReservation(resId) {
  const res = reservations.find(r => r.resId === resId); if (!res) return;
  res.status = "active";
  const car = fleet.find(c => c.id === res.carId);
  if (car) car.availability = "rented";
  saveAllData(); updateDashboard(); renderReservationsTable(); syncTrackedVehicles();
  pushAlertToUI(`Départ véhicule pour contrat ${resId}.`, "success");
}

function checkinReservation(resId) {
  const res = reservations.find(r => r.resId === resId); if (!res) return;
  res.status = "completed";
  const car = fleet.find(c => c.id === res.carId);
  if (car) car.availability = "available";
  saveAllData(); updateDashboard(); renderReservationsTable(); syncTrackedVehicles();
  pushAlertToUI(`Retour effectué pour contrat ${resId}.`, "success");
}

function cancelReservation(resId) {
  const res = reservations.find(r => r.resId === resId); if (!res) return;
  res.status = "cancelled";
  const car = fleet.find(c => c.id === res.carId);
  if (car) car.availability = "available";
  saveAllData(); updateDashboard(); renderReservationsTable(); syncTrackedVehicles();
  pushAlertToUI(`Réservation ${resId} annulée.`, "danger");
}

function exportReservationsCSV() {
  let csv = "Réf,Client,Véhicule,Départ,Retour,Durée,Montant,Statut\n";
  reservations.forEach(r => {
    csv += `${r.resId},"${r.driver.firstName} ${r.driver.lastName}",${r.carName},${r.pickupDate},${r.returnDate},${r.duration},${r.totalCost},${r.status}\n`;
  });
  downloadCSV(csv, "gt_reservations.csv");
}

// =============================================================
// FLEET MODULE
// =============================================================
function renderFleetTable() {
  const tbody = document.getElementById("fleet-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  // Fleet stats
  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("fleet-stat-available", fleet.filter(c => c.availability === "available").length);
  el("fleet-stat-rented", fleet.filter(c => c.availability === "rented").length);
  el("fleet-stat-maint", fleet.filter(c => c.availability === "maintenance").length);
  el("fleet-stat-value", fleet.reduce((s, c) => s + c.pricePerDay * 365, 0).toLocaleString() + " MAD");

  fleet.forEach(car => {
    const tr = document.createElement("tr");
    tr.id = `fleet-row-${car.id}`;

    let actions = "";
    if (car.availability === "available") {
      actions = `<button class="btn-erp btn-erp-warning btn-erp-sm" onclick="toggleMaintenance(${car.id}, true)">Maintenance</button>`;
    } else if (car.availability === "maintenance") {
      actions = `<button class="btn-erp btn-erp-success btn-erp-sm" onclick="toggleMaintenance(${car.id}, false)">Rétablir</button>`;
    } else {
      actions = `<span style="color:var(--text-muted);font-size:11px;">En contrat</span>`;
    }

    tr.innerHTML = `
      <td>${car.id}</td>
      <td><div style="display:flex;align-items:center;gap:10px;"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${car.imageColor};border:1px solid #777;"></span><strong>${car.name}</strong></div></td>
      <td style="font-family:var(--font-display);letter-spacing:1px;">${car.plate || '—'}</td>
      <td><span style="text-transform:uppercase;">${car.category}</span></td>
      <td>${car.transmission} / ${car.fuel}</td>
      <td>${(car.km || 0).toLocaleString()} km</td>
      <td><strong>${car.pricePerDay} MAD</strong></td>
      <td><span class="badge status-${car.availability}">${car.availability}</span></td>
      <td><div style="display:flex;gap:4px;">${actions}</div></td>`;
    tbody.appendChild(tr);
  });
}

function filterFleetTable() {
  const query = (document.getElementById("search-fleet").value || "").toLowerCase();
  document.querySelectorAll("#fleet-table-body tr").forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
  });
}

function toggleMaintenance(carId, putInMaint) {
  const car = fleet.find(c => c.id === carId); if (!car) return;
  car.availability = putInMaint ? "maintenance" : "available";
  saveAllData(); updateDashboard(); renderFleetTable();
  pushAlertToUI(`Véhicule #${carId} → ${car.availability}.`, putInMaint ? "warning" : "success");
}

function openAddCarModal() {
  document.getElementById("add-car-modal").classList.add("open");
}

function submitAddCar() {
  const name = document.getElementById("new-car-name").value;
  const plate = document.getElementById("new-car-plate").value;
  const category = document.getElementById("new-car-category").value;
  const rate = parseInt(document.getElementById("new-car-rate").value);
  const km = parseInt(document.getElementById("new-car-km").value) || 0;
  const transmission = document.getElementById("new-car-trans").value;
  const fuel = document.getElementById("new-car-fuel").value;
  const seats = parseInt(document.getElementById("new-car-seats").value);
  const year = parseInt(document.getElementById("new-car-year").value) || 2024;
  const color = document.getElementById("new-car-color").value;

  const newId = fleet.length > 0 ? Math.max(...fleet.map(c => c.id)) + 1 : 1;
  fleet.push({ id: newId, name, category, seats, bags: category === 'economy' ? 1 : 2, transmission, fuel, pricePerDay: rate, availability: "available", imageColor: color, plate, km, year });
  saveAllData(); updateDashboard(); renderFleetTable();
  closeModal("add-car-modal");
  document.getElementById("add-car-form").reset();
  pushAlertToUI(`Véhicule ${name} ajouté à la flotte.`, "success");
}

function exportFleetCSV() {
  let csv = "ID,Modèle,Plaque,Catégorie,Transmission,Carburant,Tarif,Statut,KM\n";
  fleet.forEach(c => { csv += `${c.id},${c.name},${c.plate},${c.category},${c.transmission},${c.fuel},${c.pricePerDay},${c.availability},${c.km}\n`; });
  downloadCSV(csv, "gt_flotte.csv");
}

// =============================================================
// CLIENTS / CRM MODULE
// =============================================================
function renderClientsTable() {
  const tbody = document.getElementById("clients-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("clients-stat-total", clients.length);
  el("clients-stat-vip", clients.filter(c => c.type === "vip").length);
  el("clients-stat-new", clients.filter(c => { const d = new Date(c.createdAt); const now = new Date(); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); }).length);
  el("clients-stat-ca", clients.reduce((s, c) => s + c.totalSpent, 0).toLocaleString() + " MAD");

  clients.forEach(cl => {
    const tr = document.createElement("tr");
    const typeClass = cl.type === "vip" ? "status-active" : cl.type === "entreprise" ? "status-completed" : "status-pending";
    tr.innerHTML = `
      <td>${cl.id}</td>
      <td><strong>${cl.firstName} ${cl.lastName}</strong></td>
      <td><div style="font-size:12px;">${cl.email}</div><div style="font-size:11px;color:var(--text-muted);">${cl.phone}</div></td>
      <td><div style="font-size:12px;">${cl.license}</div><div style="font-size:11px;color:var(--text-muted);">${cl.cin}</div></td>
      <td><strong>${cl.totalRentals}</strong></td>
      <td><strong>${cl.totalSpent.toLocaleString()} MAD</strong></td>
      <td><span class="badge ${typeClass}">${cl.type}</span></td>
      <td><button class="btn-erp btn-erp-outline btn-erp-sm" onclick="viewClientDetails(${cl.id})">Détails</button></td>`;
    tbody.appendChild(tr);
  });
}

function filterClientsTable() {
  const query = (document.getElementById("search-clients").value || "").toLowerCase();
  document.querySelectorAll("#clients-table-body tr").forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
  });
}

function openClientModal() {
  document.getElementById("add-client-modal").classList.add("open");
}

function submitAddClient() {
  const newId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
  clients.push({
    id: newId,
    firstName: document.getElementById("cl-fname").value,
    lastName: document.getElementById("cl-lname").value,
    email: document.getElementById("cl-email").value,
    phone: document.getElementById("cl-phone").value,
    license: document.getElementById("cl-license").value,
    cin: document.getElementById("cl-cin").value,
    address: document.getElementById("cl-address").value,
    type: document.getElementById("cl-type").value,
    notes: document.getElementById("cl-notes").value,
    totalRentals: 0, totalSpent: 0,
    createdAt: new Date().toISOString().split("T")[0]
  });
  saveAllData(); renderClientsTable(); updateDashboard();
  closeModal("add-client-modal");
  document.getElementById("add-client-form").reset();
  pushAlertToUI(`Nouveau client ajouté au CRM.`, "success");
}

function viewClientDetails(clientId) {
  const cl = clients.find(c => c.id === clientId);
  if (!cl) return;
  const clientRes = reservations.filter(r => r.clientId === clientId);
  alert(`CLIENT: ${cl.firstName} ${cl.lastName}\nEmail: ${cl.email}\nTéléphone: ${cl.phone}\nPermis: ${cl.license}\nType: ${cl.type}\nLocations: ${cl.totalRentals}\nCA Total: ${cl.totalSpent.toLocaleString()} MAD\nNotes: ${cl.notes || "Aucune"}\nRéservations liées: ${clientRes.length}`);
}

function exportClientsCSV() {
  let csv = "ID,Prénom,Nom,Email,Téléphone,Permis,CIN,Type,Locations,CA\n";
  clients.forEach(c => { csv += `${c.id},${c.firstName},${c.lastName},${c.email},${c.phone},${c.license},${c.cin},${c.type},${c.totalRentals},${c.totalSpent}\n`; });
  downloadCSV(csv, "gt_clients.csv");
}

// =============================================================
// CONTRATS MODULE
// =============================================================
function renderContratsPanel() {
  const list = document.getElementById("contrats-list");
  if (!list) return;
  list.innerHTML = "";

  const activeRes = reservations.filter(r => r.status === "active" || r.status === "approved");
  const completedRes = reservations.filter(r => r.status === "completed");
  const allContrats = [...activeRes, ...completedRes];

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("contrats-stat-total", allContrats.length);
  el("contrats-stat-active", activeRes.length);
  el("contrats-stat-expired", completedRes.length);

  if (allContrats.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">📄</div><p>Aucun contrat enregistré</p></div>`;
    return;
  }

  allContrats.forEach(res => {
    const card = document.createElement("div");
    card.className = "contract-card";
    card.innerHTML = `
      <div class="contract-info">
        <h4>Contrat ${res.resId}</h4>
        <div style="font-size:13px;color:rgba(255,255,255,0.7);">${res.driver.firstName} ${res.driver.lastName} — ${res.carName}</div>
        <div class="contract-meta">
          <span>📅 ${res.pickupDate} → ${res.returnDate}</span>
          <span>⏱ ${res.duration} jours</span>
          <span>📍 ${res.pickupLocation}</span>
          <span>💰 ${res.totalCost.toLocaleString()} MAD</span>
        </div>
      </div>
      <div class="contract-actions">
        <span class="badge status-${res.status}">${res.status}</span>
        <button class="btn-erp btn-erp-outline btn-erp-sm" onclick="printContract('${res.resId}')">🖨 Imprimer</button>
      </div>`;
    list.appendChild(card);
  });
}

function openContratModal() {
  alert("Pour créer un nouveau contrat, veuillez d'abord créer une réservation depuis le module Réservations, puis l'approuver et la livrer.");
}

function printContract(resId) {
  alert(`Impression du contrat ${resId} en cours... (simulation)`);
}

// =============================================================
// FACTURATION / INVOICES MODULE
// =============================================================
function renderInvoicesTable() {
  const tbody = document.getElementById("invoices-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("inv-stat-total", invoices.length);
  el("inv-stat-paid", invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.totalTTC, 0).toLocaleString() + " MAD");
  el("inv-stat-unpaid", invoices.filter(i => i.status !== "paid").reduce((s, i) => s + i.totalTTC, 0).toLocaleString() + " MAD");

  const totalInv = invoices.reduce((s, i) => s + i.totalTTC, 0);
  const paidInv = invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.totalTTC, 0);
  el("inv-stat-recovery", totalInv > 0 ? Math.round((paidInv / totalInv) * 100) + "%" : "0%");

  invoices.forEach(inv => {
    const tr = document.createElement("tr");
    let actions = "";
    if (inv.status === "pending" || inv.status === "overdue") {
      actions = `<button class="btn-erp btn-erp-success btn-erp-sm" onclick="markInvoicePaid('${inv.id}')">💳 Encaisser</button>`;
    }
    actions += `<button class="btn-erp btn-erp-outline btn-erp-sm" onclick="previewInvoice('${inv.id}')">👁 Voir</button>`;

    tr.innerHTML = `
      <td><strong>${inv.id}</strong></td>
      <td>${inv.clientName}</td>
      <td style="font-size:12px;">${inv.resId}</td>
      <td>${inv.date}</td>
      <td><strong>${inv.totalTTC.toLocaleString()} MAD</strong><br><span style="font-size:10px;color:var(--text-muted);">HT: ${inv.amount.toLocaleString()} + TVA: ${inv.tax.toLocaleString()}</span></td>
      <td><span class="badge status-${inv.status}">${inv.status}</span></td>
      <td><div style="display:flex;gap:4px;flex-wrap:wrap;">${actions}</div></td>`;
    tbody.appendChild(tr);
  });
}

function filterInvoicesTable() {
  const query = (document.getElementById("search-invoices").value || "").toLowerCase();
  document.querySelectorAll("#invoices-table-body tr").forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(query) ? "" : "none";
  });
}

function markInvoicePaid(invId) {
  const inv = invoices.find(i => i.id === invId); if (!inv) return;
  inv.status = "paid";
  inv.paidDate = new Date().toISOString().split("T")[0];
  saveAllData(); renderInvoicesTable(); updateComptabilite();
  pushAlertToUI(`Facture ${invId} encaissée.`, "success");
}

function previewInvoice(invId) {
  const inv = invoices.find(i => i.id === invId); if (!inv) return;
  const zone = document.getElementById("invoice-preview-zone");
  zone.style.display = "block";
  zone.innerHTML = `
    <div class="invoice-preview">
      <div class="invoice-header-bar">
        <div>
          <div style="font-size:20px;font-weight:700;color:var(--primary-blue);font-family:var(--font-display);">GT-LOCATION</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:4px;">Agadir, Maroc — N° ICE: 002345678000012</div>
        </div>
        <div class="invoice-meta">
          <div class="invoice-number">${inv.id}</div>
          <div class="invoice-date">Émise le ${inv.date}</div>
          <div class="invoice-date">Échéance: ${inv.dueDate}</div>
        </div>
      </div>
      <div style="margin-bottom:20px;">
        <div style="font-size:12px;color:rgba(255,255,255,0.4);text-transform:uppercase;letter-spacing:1px;">Facturé à</div>
        <div style="font-size:15px;font-weight:600;color:var(--white);margin-top:6px;">${inv.clientName}</div>
        <div style="font-size:12px;color:rgba(255,255,255,0.5);">Réf. contrat: ${inv.resId}</div>
      </div>
      <table class="invoice-table">
        <thead><tr><th>Description</th><th>Qté</th><th>Prix unitaire</th><th>Total</th></tr></thead>
        <tbody>
          <tr><td>Location véhicule</td><td>1</td><td>${inv.amount.toLocaleString()} MAD</td><td>${inv.amount.toLocaleString()} MAD</td></tr>
          <tr><td>TVA (20%)</td><td>—</td><td>—</td><td>${inv.tax.toLocaleString()} MAD</td></tr>
        </tbody>
      </table>
      <div class="invoice-total-row">
        <div><span class="total-label">Total TTC</span></div>
        <div><span class="total-value">${inv.totalTTC.toLocaleString()} MAD</span></div>
      </div>
      <div style="text-align:center;margin-top:20px;">
        <span class="badge status-${inv.status}" style="font-size:14px;padding:8px 20px;">${inv.status === "paid" ? "PAYÉE" : inv.status === "overdue" ? "EN RETARD" : "EN ATTENTE"}</span>
      </div>
      <div style="text-align:center;margin-top:16px;">
        <button class="btn-erp btn-erp-outline" onclick="document.getElementById('invoice-preview-zone').style.display='none'">Fermer</button>
        <button class="btn-erp btn-erp-primary" onclick="window.print()">🖨 Imprimer</button>
      </div>
    </div>`;
}

function generateAllInvoices() {
  const resWithoutInv = reservations.filter(r => (r.status === "active" || r.status === "completed") && !invoices.find(i => i.resId === r.resId));
  if (resWithoutInv.length === 0) { pushAlertToUI("Toutes les factures sont déjà générées.", "warning"); return; }
  resWithoutInv.forEach(res => {
    const cl = clients.find(c => c.id === res.clientId);
    const newId = `FAC-2026-${String(invoices.length + 1).padStart(3, "0")}`;
    const tax = Math.round(res.totalCost * 0.2);
    invoices.push({ id: newId, resId: res.resId, clientId: res.clientId, clientName: cl ? `${cl.firstName} ${cl.lastName}` : `${res.driver.firstName} ${res.driver.lastName}`, date: new Date().toISOString().split("T")[0], dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0], amount: res.totalCost, tax, totalTTC: res.totalCost + tax, status: "pending", paidDate: null });
  });
  saveAllData(); renderInvoicesTable();
  pushAlertToUI(`${resWithoutInv.length} nouvelles factures générées.`, "success");
}

function exportInvoicesCSV() {
  let csv = "N°Facture,Client,Réf,Date,HT,TVA,TTC,Statut\n";
  invoices.forEach(i => { csv += `${i.id},${i.clientName},${i.resId},${i.date},${i.amount},${i.tax},${i.totalTTC},${i.status}\n`; });
  downloadCSV(csv, "gt_factures.csv");
}

// =============================================================
// COMPTABILITÉ MODULE
// =============================================================
function updateComptabilite() {
  loadAllData();
  const ca = invoices.filter(i => i.status === "paid").reduce((s, i) => s + i.totalTTC, 0);
  const charges = expenses.reduce((s, e) => s + e.amount, 0);
  const result = ca - charges;
  const margin = ca > 0 ? Math.round((result / ca) * 100) : 0;

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("compta-ca", ca.toLocaleString() + " MAD");
  el("compta-charges", charges.toLocaleString() + " MAD");
  el("compta-result", (result >= 0 ? "+" : "") + result.toLocaleString() + " MAD");
  el("compta-margin-text", `Marge : ${margin}%`);

  const resultEl = document.getElementById("compta-result");
  if (resultEl) resultEl.className = `fin-card-amount ${result >= 0 ? "positive" : "negative"}`;

  const bar = document.getElementById("compta-margin-bar");
  if (bar) { bar.style.width = `${Math.abs(margin)}%`; bar.className = `progress-bar-fill ${result >= 0 ? "green" : "red"}`; }

  // Mini charts
  renderMiniChart("ca-mini-chart", [35, 42, 55, 60, 75, 100]);
  renderMiniChart("charges-mini-chart", [80, 75, 85, 70, 90, 82]);

  // Journal entries
  renderComptaJournal();
  renderChargesBreakdown();
}

function renderMiniChart(containerId, data) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  const max = Math.max(...data);
  data.forEach(val => {
    const bar = document.createElement("div");
    bar.className = "mini-chart-bar";
    bar.style.height = `${(val / max) * 100}%`;
    container.appendChild(bar);
  });
}

function renderComptaJournal() {
  const list = document.getElementById("compta-journal-list");
  if (!list) return;
  list.innerHTML = "";

  // Mix income and expenses
  const entries = [];
  invoices.filter(i => i.status === "paid").forEach(inv => {
    entries.push({ name: `Paiement ${inv.id}`, cat: inv.clientName, amount: inv.totalTTC, type: "income", icon: "💳", date: inv.paidDate || inv.date });
  });
  expenses.forEach(exp => {
    entries.push({ name: exp.name, cat: exp.category, amount: exp.amount, type: "expense", icon: exp.icon, date: exp.date });
  });
  entries.sort((a, b) => new Date(b.date) - new Date(a.date));

  entries.forEach(entry => {
    list.innerHTML += `
      <div class="expense-item">
        <div class="expense-info">
          <div class="expense-icon">${entry.icon}</div>
          <div class="expense-detail">
            <div class="expense-name">${entry.name}</div>
            <div class="expense-cat">${entry.cat} — ${entry.date}</div>
          </div>
        </div>
        <div class="expense-amount ${entry.type === "income" ? "income" : ""}">${entry.type === "income" ? "+" : "-"}${entry.amount.toLocaleString()} MAD</div>
      </div>`;
  });
}

function renderChargesBreakdown() {
  const list = document.getElementById("charges-breakdown-list");
  if (!list) return;
  list.innerHTML = "";

  const categories = {};
  expenses.forEach(e => { categories[e.category] = (categories[e.category] || 0) + e.amount; });
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  Object.entries(categories).sort((a, b) => b[1] - a[1]).forEach(([cat, amount]) => {
    const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
    list.innerHTML += `
      <div style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
          <span style="color:var(--white);font-weight:600;">${cat}</span>
          <span style="color:rgba(255,255,255,0.5);">${amount.toLocaleString()} MAD (${pct}%)</span>
        </div>
        <div class="progress-bar-wrapper"><div class="progress-bar-fill" style="width:${pct}%;"></div></div>
      </div>`;
  });
}

function exportComptaCSV() {
  let csv = "Date,Description,Catégorie,Montant,Type\n";
  invoices.filter(i => i.status === "paid").forEach(inv => { csv += `${inv.paidDate || inv.date},Paiement ${inv.id},Revenue,+${inv.totalTTC},Recette\n`; });
  expenses.forEach(e => { csv += `${e.date},${e.name},${e.category},-${e.amount},Charge\n`; });
  downloadCSV(csv, "gt_grand_livre.csv");
}

// =============================================================
// MAINTENANCE MODULE
// =============================================================
function renderMaintenanceModule() {
  renderMaintenanceTable();
  renderMaintenanceTimeline();
  updateMaintenanceStats();
}

function updateMaintenanceStats() {
  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("maint-stat-planned", maintenanceRecords.filter(m => m.status === "planned").length);
  el("maint-stat-ongoing", maintenanceRecords.filter(m => m.status === "in-progress").length);
  el("maint-stat-done", maintenanceRecords.filter(m => m.status === "completed").length);
  el("maint-stat-cost", maintenanceRecords.reduce((s, m) => s + m.cost, 0).toLocaleString() + " MAD");
}

function renderMaintenanceTable() {
  const tbody = document.getElementById("maintenance-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  const planned = maintenanceRecords.filter(m => m.status !== "completed");
  planned.forEach(m => {
    const tr = document.createElement("tr");
    const priorityClass = m.priority === "urgent" ? "status-cancelled" : m.priority === "high" ? "status-rented" : "status-pending";
    let actions = "";
    if (m.status === "planned") {
      actions = `<button class="btn-erp btn-erp-primary btn-erp-sm" onclick="startMaintenance(${m.id})">Démarrer</button>`;
    } else if (m.status === "in-progress") {
      actions = `<button class="btn-erp btn-erp-success btn-erp-sm" onclick="completeMaintenance(${m.id})">Terminer</button>`;
    }

    tr.innerHTML = `
      <td><strong>${m.carName}</strong></td>
      <td>${m.type}</td>
      <td>${m.date}</td>
      <td>${m.cost.toLocaleString()} MAD</td>
      <td><span class="badge ${priorityClass}">${m.priority}</span></td>
      <td><div style="display:flex;gap:4px;">${actions}</div></td>`;
    tbody.appendChild(tr);
  });
}

function renderMaintenanceTimeline() {
  const timeline = document.getElementById("maintenance-timeline");
  if (!timeline) return;
  timeline.innerHTML = "";

  const completed = maintenanceRecords.filter(m => m.status === "completed").sort((a, b) => new Date(b.date) - new Date(a.date));
  completed.forEach(m => {
    timeline.innerHTML += `
      <div class="maint-event completed">
        <div class="maint-event-header">
          <span class="maint-event-title">${m.type} — ${m.carName}</span>
          <span class="maint-event-date">${m.date}</span>
        </div>
        <div class="maint-event-desc">${m.notes} — Coût: ${m.cost.toLocaleString()} MAD</div>
      </div>`;
  });
}

function openMaintenanceModal() {
  const select = document.getElementById("maint-vehicle");
  select.innerHTML = "";
  fleet.forEach(c => { select.innerHTML += `<option value="${c.id}">${c.name} (${c.plate})</option>`; });
  document.getElementById("add-maintenance-modal").classList.add("open");
}

function submitMaintenance() {
  const carId = parseInt(document.getElementById("maint-vehicle").value);
  const car = fleet.find(c => c.id === carId);
  const newId = maintenanceRecords.length > 0 ? Math.max(...maintenanceRecords.map(m => m.id)) + 1 : 1;

  maintenanceRecords.push({
    id: newId, carId, carName: car ? car.name : "Véhicule #" + carId,
    type: document.getElementById("maint-type").value,
    date: document.getElementById("maint-date").value,
    cost: parseInt(document.getElementById("maint-cost").value) || 0,
    priority: document.getElementById("maint-priority").value,
    status: "planned",
    notes: document.getElementById("maint-notes").value
  });

  saveAllData(); renderMaintenanceModule(); updateSidebarBadges();
  closeModal("add-maintenance-modal");
  document.getElementById("add-maintenance-form").reset();
  pushAlertToUI(`Intervention planifiée pour ${car ? car.name : "véhicule"}.`, "success");
}

function startMaintenance(id) {
  const m = maintenanceRecords.find(r => r.id === id); if (!m) return;
  m.status = "in-progress";
  const car = fleet.find(c => c.id === m.carId);
  if (car) car.availability = "maintenance";
  saveAllData(); renderMaintenanceModule(); renderFleetTable(); updateDashboard();
  pushAlertToUI(`Intervention démarrée pour ${m.carName}.`, "warning");
}

function completeMaintenance(id) {
  const m = maintenanceRecords.find(r => r.id === id); if (!m) return;
  m.status = "completed";
  const car = fleet.find(c => c.id === m.carId);
  if (car) car.availability = "available";
  saveAllData(); renderMaintenanceModule(); renderFleetTable(); updateDashboard(); updateSidebarBadges();
  pushAlertToUI(`Maintenance terminée pour ${m.carName}.`, "success");
}

function exportMaintenanceCSV() {
  let csv = "ID,Véhicule,Type,Date,Coût,Priorité,Statut\n";
  maintenanceRecords.forEach(m => { csv += `${m.id},${m.carName},${m.type},${m.date},${m.cost},${m.priority},${m.status}\n`; });
  downloadCSV(csv, "gt_maintenance.csv");
}

// =============================================================
// HR / STAFF MODULE
// =============================================================
function renderStaffGrid() {
  const grid = document.getElementById("staff-grid-container");
  if (!grid) return;
  grid.innerHTML = "";

  const el = (id, val) => { const e = document.getElementById(id); if (e) e.innerText = val; };
  el("rh-stat-total", staff.length);
  el("rh-stat-salary", staff.reduce((s, e) => s + e.salary, 0).toLocaleString() + " MAD");
  el("rh-stat-active", staff.filter(e => e.status === "active").length);
  el("rh-stat-leave", staff.filter(e => e.status === "leave").length);

  staff.forEach(emp => {
    const initials = emp.firstName[0] + emp.lastName[0];
    const card = document.createElement("div");
    card.className = "staff-card";
    card.innerHTML = `
      <div class="staff-avatar">${initials}</div>
      <div class="staff-info">
        <h4>${emp.firstName} ${emp.lastName}</h4>
        <div class="staff-role">${emp.role}</div>
        <div class="staff-contact">📱 ${emp.phone} · Depuis ${emp.hireDate}</div>
      </div>
      <div class="staff-stats">
        <div class="stat-label">Salaire</div>
        <div class="stat-value">${emp.salary.toLocaleString()}</div>
        <span class="badge status-${emp.status === "active" ? "active" : "rented"}" style="margin-top:6px;">${emp.status === "active" ? "En service" : "Congé"}</span>
      </div>`;
    grid.appendChild(card);
  });
}

function openStaffModal() {
  document.getElementById("add-staff-modal").classList.add("open");
}

function submitAddStaff() {
  const newId = staff.length > 0 ? Math.max(...staff.map(e => e.id)) + 1 : 1;
  staff.push({
    id: newId,
    firstName: document.getElementById("staff-fname").value,
    lastName: document.getElementById("staff-lname").value,
    role: document.getElementById("staff-role").value,
    salary: parseInt(document.getElementById("staff-salary").value),
    phone: document.getElementById("staff-phone").value,
    status: document.getElementById("staff-status").value,
    hireDate: document.getElementById("staff-hire-date").value
  });
  saveAllData(); renderStaffGrid();
  closeModal("add-staff-modal");
  document.getElementById("add-staff-form").reset();
  pushAlertToUI(`Nouvel employé ajouté à l'équipe.`, "success");
}

// =============================================================
// GPS SIMULATION ENGINE (from original)
// =============================================================
function syncTrackedVehicles() {
  loadAllData();
  const activeRentals = reservations.filter(r => r.status === "active");
  const activeIds = activeRentals.map(r => r.carId);

  for (const carId in trackedVehicles) {
    if (!activeIds.includes(parseInt(carId))) {
      delete trackedVehicles[carId];
      if (activeHUDVehicleId === parseInt(carId)) {
        activeHUDVehicleId = null;
        const hud = document.getElementById("gps-details-hud");
        if (hud) hud.style.display = "none";
      }
    }
  }

  activeRentals.forEach(res => {
    const carId = res.carId;
    if (!trackedVehicles[carId]) {
      const car = fleet.find(c => c.id === carId);
      const pathIdx = carId % VEHICLE_PATHS.length;
      const path = VEHICLE_PATHS[pathIdx];
      trackedVehicles[carId] = {
        id: carId, name: res.carName, plate: car ? car.plate : `12345-${carId}-8`,
        driverName: `${res.driver.firstName} ${res.driver.lastName}`,
        phone: res.driver.phone, color: car ? car.imageColor : "#2196F3",
        path, currentNodeIdx: 0, x: path[0].x, y: path[0].y,
        speed: 60, fuel: 100, locked: false, flashing: 0, geofenced: true, direction: 1
      };
    }
  });

  updateTrackersIndicator();
  renderGPSVehicleList();
}

function updateTrackersIndicator() {
  const count = Object.keys(trackedVehicles).length;
  const el = document.getElementById("active-trackers-count");
  if (el) el.innerText = count;
}

function renderGPSVehicleList() {
  const list = document.getElementById("gps-vehicle-list");
  if (!list) return;
  list.innerHTML = "";
  const arr = Object.values(trackedVehicles);
  if (arr.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:30px 10px;color:var(--text-muted);font-size:13px;">Aucun véhicule en contrat actif avec traceur GPS.</div>`;
    return;
  }
  arr.forEach(v => {
    const div = document.createElement("div");
    div.className = `v-item ${activeHUDVehicleId === v.id ? 'active' : ''}`;
    div.id = `gps-v-item-${v.id}`;
    div.onclick = () => selectGPSVehicle(v.id);
    div.innerHTML = `<div class="v-header"><span class="v-name">${v.name}</span><span class="v-plate">${v.plate}</span></div><div class="v-stats-row"><div class="v-stat">⚡ <span id="v-list-speed-${v.id}">${v.speed} km/h</span></div><div class="v-stat">🔋 <span id="v-list-fuel-${v.id}">${Math.round(v.fuel)}%</span></div><div class="v-stat" id="v-list-lock-${v.id}">${v.locked ? '🔒 Bloqué' : '🔑 Actif'}</div></div>`;
    list.appendChild(div);
  });
}

function selectGPSVehicle(vehicleId) {
  activeHUDVehicleId = vehicleId;
  document.querySelectorAll(".v-item").forEach(i => i.classList.remove("active"));
  const item = document.getElementById(`gps-v-item-${vehicleId}`);
  if (item) item.classList.add("active");
  const hud = document.getElementById("gps-details-hud");
  if (hud) hud.style.display = "block";
  updateGPSDetailsHUD();
}

function updateGPSDetailsHUD() {
  if (!activeHUDVehicleId || !trackedVehicles[activeHUDVehicleId]) return;
  const v = trackedVehicles[activeHUDVehicleId];
  document.getElementById("hud-car-name").innerText = v.name;
  document.getElementById("hud-car-speed").innerText = `${v.speed} km/h`;
  document.getElementById("hud-car-fuel").innerText = `${Math.round(v.fuel)}%`;

  const speedEl = document.getElementById("hud-car-speed");
  speedEl.className = v.speed > 120 ? "tel-card-value speeding" : "tel-card-value";

  const gfEl = document.getElementById("hud-car-geofence");
  if (!v.geofenced) { gfEl.innerText = "ALERTE HORS GEOFENCE"; gfEl.style.color = "var(--accent-orange)"; }
  else { gfEl.innerText = "Zone autorisée Agadir — OK"; gfEl.style.color = "var(--accent-green)"; }

  const lockBtn = document.getElementById("btn-remote-lock");
  if (v.locked) {
    lockBtn.innerText = "🔓 Déverrouiller Moteur"; lockBtn.className = "remote-btn btn-unlock";
    document.getElementById("hud-car-status").innerText = "LOCKED"; document.getElementById("hud-car-status").className = "badge status-cancelled";
  } else {
    lockBtn.innerText = "🔒 Verrouiller Moteur"; lockBtn.className = "remote-btn btn-lock";
    document.getElementById("hud-car-status").innerText = "EN ROUTE"; document.getElementById("hud-car-status").className = "badge status-active";
  }
}

function toggleRemoteEngineLock() {
  if (!activeHUDVehicleId || !trackedVehicles[activeHUDVehicleId]) return;
  const v = trackedVehicles[activeHUDVehicleId];
  v.locked = !v.locked;
  if (v.locked) { v.speed = 0; pushAlertToUI(`Blocage moteur à distance: ${v.name}. Vitesse → 0.`, "danger"); }
  else { pushAlertToUI(`Moteur déverrouillé: ${v.name}.`, "success"); }
  updateGPSDetailsHUD(); renderGPSVehicleList();
}

function triggerRemoteFlash() {
  if (!activeHUDVehicleId || !trackedVehicles[activeHUDVehicleId]) return;
  trackedVehicles[activeHUDVehicleId].flashing = 10;
  pushAlertToUI(`Signal lumineux envoyé: ${trackedVehicles[activeHUDVehicleId].name}.`, "success");
}

// Simulation tick
function simulationTick() {
  Object.values(trackedVehicles).forEach(v => {
    if (!v.locked) {
      const target = v.path[v.currentNodeIdx];
      const dx = target.x - v.x, dy = target.y - v.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (Math.random() > 0.8) {
        v.speed = Math.floor(Math.random() * 81 + 50);
        if (v.speed > 120) pushAlertToUI(`EXCÈS: ${v.name} à ${v.speed} km/h`, "danger");
      }
      const sf = v.speed / 40;
      if (dist < sf + 2) {
        v.currentNodeIdx += v.direction;
        if (v.currentNodeIdx >= v.path.length || v.currentNodeIdx < 0) { v.direction *= -1; v.currentNodeIdx += v.direction * 2; }
      } else { v.x += (dx / dist) * sf; v.y += (dy / dist) * sf; }
      v.fuel -= 0.05;
      if (v.fuel < 20 && v.fuel + 0.05 >= 20) pushAlertToUI(`CARBURANT BAS: ${v.name} à ${Math.round(v.fuel)}%`, "warning");
      if (v.fuel <= 0) v.fuel = 100;
    } else { v.speed = 0; }

    const inside = v.x >= GEOFENCE.minX && v.x <= GEOFENCE.maxX && v.y >= GEOFENCE.minY && v.y <= GEOFENCE.maxY;
    if (v.geofenced && !inside) { v.geofenced = false; pushAlertToUI(`GEOFENCE: ${v.name} hors périmètre!`, "danger"); }
    else if (!v.geofenced && inside) { v.geofenced = true; pushAlertToUI(`GEOFENCE: ${v.name} de retour.`, "success"); }

    const ls = document.getElementById(`v-list-speed-${v.id}`);
    const lf = document.getElementById(`v-list-fuel-${v.id}`);
    if (ls) ls.innerText = `${v.speed} km/h`;
    if (lf) lf.innerText = `${Math.round(v.fuel)}%`;
  });

  if (currentModule === "gps" && activeHUDVehicleId) updateGPSDetailsHUD();
}

// GPS Canvas
function startGPSSimulation() {
  if (gpsAnimationId) return;
  const canvas = document.getElementById("gpsCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function drawMap() {
    ctx.fillStyle = "#0A131A";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0D253A";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(100, 100, 80, 250, 0, 400); ctx.lineTo(0, 400); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = "rgba(255, 109, 0, 0.25)"; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]);
    ctx.strokeRect(GEOFENCE.minX, GEOFENCE.minY, GEOFENCE.maxX - GEOFENCE.minX, GEOFENCE.maxY - GEOFENCE.minY);
    ctx.setLineDash([]); ctx.fillStyle = "rgba(255, 109, 0, 0.03)";
    ctx.fillRect(GEOFENCE.minX, GEOFENCE.minY, GEOFENCE.maxX - GEOFENCE.minX, GEOFENCE.maxY - GEOFENCE.minY);
    ctx.fillStyle = "rgba(255, 109, 0, 0.4)"; ctx.font = "9px 'Inter', sans-serif";
    ctx.fillText("LIMITE GEOFENCE AGADIR", GEOFENCE.minX + 10, GEOFENCE.minY + 15);

    ctx.strokeStyle = "#1A2E3B"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(MAP_NODES.taghazout.x, MAP_NODES.taghazout.y);
    ctx.lineTo(MAP_NODES.marina.x, MAP_NODES.marina.y);
    ctx.lineTo(MAP_NODES.cityCenter.x, MAP_NODES.cityCenter.y);
    ctx.lineTo(MAP_NODES.inezgane.x, MAP_NODES.inezgane.y);
    ctx.lineTo(MAP_NODES.airport.x, MAP_NODES.airport.y);
    ctx.stroke();

    for (const key in MAP_NODES) {
      const node = MAP_NODES[key];
      ctx.fillStyle = "#1E3A4F"; ctx.beginPath(); ctx.arc(node.x, node.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)"; ctx.font = "10px 'Barlow Condensed', sans-serif";
      ctx.fillText(node.name, node.x + 8, node.y + 3);
    }

    Object.values(trackedVehicles).forEach(v => {
      let ringColor = "rgba(33, 150, 243, 0.3)";
      if (v.speed > 120) ringColor = "rgba(255, 23, 68, 0.4)";
      else if (!v.geofenced) ringColor = "rgba(255, 109, 0, 0.4)";
      else if (activeHUDVehicleId === v.id) ringColor = "rgba(0, 230, 118, 0.4)";

      ctx.fillStyle = ringColor; ctx.beginPath(); ctx.arc(v.x, v.y, 12, 0, Math.PI * 2); ctx.fill();

      let pointColor = "#2196F3";
      if (v.speed > 120) pointColor = "#FF1744";
      else if (!v.geofenced) pointColor = "#FF6D00";
      else if (v.locked) pointColor = "#FFD600";

      ctx.fillStyle = pointColor; ctx.beginPath(); ctx.arc(v.x, v.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();

      if (v.flashing > 0) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(v.x, v.y, 16 + (10 - v.flashing) * 2, 0, Math.PI * 2); ctx.stroke();
        v.flashing--;
      }

      ctx.fillStyle = "#fff"; ctx.font = "bold 9px 'Inter', sans-serif";
      ctx.fillText(v.name.split(" ")[0], v.x - 15, v.y - 14);
    });

    if (currentModule === "gps") gpsAnimationId = requestAnimationFrame(drawMap);
  }
  drawMap();
}

function stopGPSSimulation() {
  if (gpsAnimationId) { cancelAnimationFrame(gpsAnimationId); gpsAnimationId = null; }
}

// =============================================================
// UTILITY FUNCTIONS
// =============================================================
function downloadCSV(csvContent, filename) {
  const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  pushAlertToUI(`Export CSV "${filename}" téléchargé.`, "success");
}

// =============================================================
// RECLAMATIONS MODULE
// =============================================================
function renderComplaintsTable() {
  const tbody = document.getElementById("complaints-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  complaints.forEach(c => {
    const tr = document.createElement("tr");
    
    let badgeClass = "badge status-pending";
    if (c.status === "resolved") badgeClass = "badge status-completed";

    const dateStr = new Date(c.timestamp).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

    let actionBtn = "";
    if (c.status === "pending") {
      actionBtn = `<button class="action-btn btn-approve" onclick="resolveComplaint('${c.id}')">Résoudre</button>`;
    } else {
      actionBtn = `<span style="font-size:12px; color:var(--text-muted);">Résolu</span>`;
    }

    tr.innerHTML = `
      <td style="font-family:var(--font-display); font-weight:700;">${c.id}</td>
      <td>${c.email}</td>
      <td style="font-family:var(--font-display);">${c.resId}</td>
      <td style="max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${c.message}">${c.message}</td>
      <td>${dateStr}</td>
      <td><span class="${badgeClass}">${c.status === "pending" ? "En cours" : "Résolu"}</span></td>
      <td>${actionBtn}</td>
    `;
    tbody.appendChild(tr);
  });
  
  updateSidebarBadges();
}

function resolveComplaint(id) {
  const complaint = complaints.find(c => c.id === id);
  if (complaint) {
    complaint.status = "resolved";
    saveAllData();
    renderComplaintsTable();
    pushAlertToUI(`Réclamation ${id} marquée comme résolue.`, "success");
  }
}

function filterComplaintsTable() {
  const query = document.getElementById("search-complaints").value.toLowerCase();
  const tbody = document.getElementById("complaints-table-body");
  if (!tbody) return;
  
  tbody.innerHTML = "";
  complaints.forEach(c => {
    if (c.email.toLowerCase().includes(query) || c.resId.toLowerCase().includes(query) || c.message.toLowerCase().includes(query)) {
      const tr = document.createElement("tr");
      let badgeClass = "badge status-pending";
      if (c.status === "resolved") badgeClass = "badge status-completed";

      const dateStr = new Date(c.timestamp).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

      let actionBtn = "";
      if (c.status === "pending") {
        actionBtn = `<button class="action-btn btn-approve" onclick="resolveComplaint('${c.id}')">Résoudre</button>`;
      } else {
        actionBtn = `<span style="font-size:12px; color:var(--text-muted);">Résolu</span>`;
      }

      tr.innerHTML = `
        <td style="font-family:var(--font-display); font-weight:700;">${c.id}</td>
        <td>${c.email}</td>
        <td style="font-family:var(--font-display);">${c.resId}</td>
        <td style="max-width:300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${c.message}">${c.message}</td>
        <td>${dateStr}</td>
        <td><span class="${badgeClass}">${c.status === "pending" ? "En cours" : "Résolu"}</span></td>
        <td>${actionBtn}</td>
      `;
      tbody.appendChild(tr);
    }
  });
}

// FLOATING ERP CHATBOT INTERACTIVITY
function toggleHubWindow(windowId) {
  const target = document.getElementById(windowId);
  if (target) {
    target.classList.toggle("active");
  }
}

function closeHubWindow(windowId) {
  const target = document.getElementById(windowId);
  if (target) {
    target.classList.remove("active");
  }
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
    let reply = "Je ne reconnais pas cette commande. Entrez une commande valide (Ex: bloquer, gps, flotte, chiffre, pannes, accidents).";
    const query = text.toLowerCase();
    
    if (query.includes("bloquer") || query.includes("verrouiller") || query.includes("stop")) {
      reply = "Pour verrouiller un moteur à distance, allez sur l'onglet 'Télématique GPS', sélectionnez le véhicule, puis cliquez sur 'Verrouiller Moteur'.";
    } else if (query.includes("gps") || query.includes("map") || query.includes("suivi")) {
      reply = `Actuellement, nous avons ${Object.keys(trackedVehicles).length} traceurs GPS actifs qui transmettent en temps réel sur la région d'Agadir.`;
    } else if (query.includes("flotte") || query.includes("voiture")) {
      reply = `La flotte contient ${fleet.length} véhicules au total. ${fleet.filter(v => v.availability === "available").length} sont disponibles à la location.`;
    } else if (query.includes("chiffre") || query.includes("argent") || query.includes("ca")) {
      const revenue = invoices.reduce((acc, curr) => curr.status === "paid" ? acc + curr.amount : acc, 0);
      reply = `Le chiffre d'affaires payé ce mois s'élève à ${revenue.toLocaleString('fr-FR')} MAD (Taux de recouvrement : ${invoices.length ? Math.round((invoices.filter(i=>i.status==="paid").length/invoices.length)*100) : 0}%).`;
    } else if (query.includes("panne") || query.includes("accident") || query.includes("sinistre")) {
      reply = `Nous avons ${incidents.filter(i=>i.status==="pending").length} sinistres/pannes non résolus en attente d'action. Ouvrez le module 'Sinistres & Pannes' pour voir nos recommandations.`;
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

// =============================================================
// INCIDENTS MODULE
// =============================================================
function renderIncidentsTable() {
  const tbody = document.getElementById("incidents-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  incidents.forEach(inc => {
    const tr = document.createElement("tr");
    
    let badgeClass = "badge status-pending";
    if (inc.status === "resolved") badgeClass = "badge status-completed";

    const dateStr = new Date(inc.timestamp).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

    // Recommendation logic based on type
    let recommendation = "";
    if (inc.type === "Accident") {
      recommendation = `<div class="rec-box accident"><strong>Recommandation :</strong> Contacter AXA Agadir (0528-842248) · Préparer remorquage Marina.</div>`;
    } else if (inc.type === "Panne") {
      recommendation = `<div class="rec-box panne"><strong>Recommandation :</strong> Dépêcher mécanicien de garde · Préparer voiture relais Peugeot 208.</div>`;
    } else {
      recommendation = `<div class="rec-box"><strong>Recommandation :</strong> Appeler client pour assistance.</div>`;
    }

    let actionBtn = "";
    if (inc.status === "pending") {
      actionBtn = `<button class="action-btn btn-checkout" onclick="resolveIncident('${inc.id}')" style="background-color: var(--accent-orange);">Résoudre</button>`;
    } else {
      actionBtn = `<span style="font-size:12px; color:var(--text-muted);">Dépanné</span>`;
    }

    tr.innerHTML = `
      <td style="font-family:var(--font-display); font-weight:700;">${inc.id}</td>
      <td><span class="badge ${inc.type === 'Accident' ? 'status-cancelled' : 'status-rented'}" style="background-color: ${inc.type === 'Accident' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${inc.type === 'Accident' ? 'var(--danger)' : 'var(--warning)'}">${inc.type}</span></td>
      <td>${inc.email}</td>
      <td style="font-family:var(--font-display);">${inc.resId}</td>
      <td style="max-width:260px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${inc.message}">${inc.message}</td>
      <td>${dateStr}</td>
      <td>${recommendation}</td>
      <td><span class="${badgeClass}">${inc.status === "pending" ? "Urgent" : "Résolu"}</span></td>
      <td>${actionBtn}</td>
    `;
    tbody.appendChild(tr);
  });
  
  updateSidebarBadges();
}

function resolveIncident(id) {
  const inc = incidents.find(i => i.id === id);
  if (inc) {
    inc.status = "resolved";
    saveAllData();
    renderIncidentsTable();
    pushAlertToUI(`Sinistre ${id} résolu.`, "success");
  }
}

function filterIncidentsTable() {
  const query = document.getElementById("search-incidents").value.toLowerCase();
  const tbody = document.getElementById("incidents-table-body");
  if (!tbody) return;
  
  tbody.innerHTML = "";
  incidents.forEach(inc => {
    if (inc.email.toLowerCase().includes(query) || inc.type.toLowerCase().includes(query) || inc.message.toLowerCase().includes(query) || inc.resId.toLowerCase().includes(query)) {
      const tr = document.createElement("tr");
      let badgeClass = "badge status-pending";
      if (inc.status === "resolved") badgeClass = "badge status-completed";

      const dateStr = new Date(inc.timestamp).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

      let recommendation = "";
      if (inc.type === "Accident") {
        recommendation = `<div class="rec-box accident"><strong>Recommandation :</strong> Contacter AXA Agadir (0528-842248) · Préparer remorquage Marina.</div>`;
      } else if (inc.type === "Panne") {
        recommendation = `<div class="rec-box panne"><strong>Recommandation :</strong> Dépêcher mécanicien de garde · Préparer voiture relais Peugeot 208.</div>`;
      } else {
        recommendation = `<div class="rec-box"><strong>Recommandation :</strong> Appeler client pour assistance.</div>`;
      }

      let actionBtn = "";
      if (inc.status === "pending") {
        actionBtn = `<button class="action-btn btn-checkout" onclick="resolveIncident('${inc.id}')" style="background-color: var(--accent-orange);">Résoudre</button>`;
      } else {
        actionBtn = `<span style="font-size:12px; color:var(--text-muted);">Dépanné</span>`;
      }

      tr.innerHTML = `
        <td style="font-family:var(--font-display); font-weight:700;">${inc.id}</td>
        <td><span class="badge ${inc.type === 'Accident' ? 'status-cancelled' : 'status-rented'}" style="background-color: ${inc.type === 'Accident' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${inc.type === 'Accident' ? 'var(--danger)' : 'var(--warning)'}">${inc.type}</span></td>
        <td>${inc.email}</td>
        <td style="font-family:var(--font-display);">${inc.resId}</td>
        <td style="max-width:260px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${inc.message}">${inc.message}</td>
        <td>${dateStr}</td>
        <td>${recommendation}</td>
        <td><span class="${badgeClass}">${inc.status === "pending" ? "Urgent" : "Résolu"}</span></td>
        <td>${actionBtn}</td>
      `;
      tbody.appendChild(tr);
    }
  });
}
