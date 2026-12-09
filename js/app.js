const STORAGE_KEY = "orion_studio_state_v1";

const defaultState = {
  selectedService: { id: 1, name: "Corte de Autor & Ritual de Barba", price: 85000, duration: "75 MIN" },
  selectedBarber: "Kevin Fuya",
  selectedDate: "2026-08-24",
  selectedTime: "02:30 PM",
  lastConfirmed: null,
  services: [
    { id: 1, category: "CORTES", name: "Corte de Autor", price: 50000, duration: "45 MIN", desc: "Arquitectura capilar personalizada con asesoramiento de visagismo." },
    { id: 2, category: "BARBA", name: "Esculpido de Barba", price: 40000, duration: "35 MIN", desc: "Diseño y perfilado preciso con navaja artesanal y ritual de toallas." },
    { id: 3, category: "BARBA", name: "Afeitado Imperial", price: 45000, duration: "45 MIN", desc: "La máxima expresión del afeitado clásico. Doble pasada y bálsamo." },
    { id: 4, category: "TRATAMIENTOS", name: "Estilismo & Detox Capilar", price: 35000, duration: "30 MIN", desc: "Purificación profunda y acabado con productos exclusivos." }
  ],
  barbers: [
    { name: "Kevin Fuya", specialty: "CORTES VANGUARDISTAS & FADES", exp: "7 AÑOS EXP." },
    { name: "Santiago Torres", specialty: "ESCULPIDO DE BARBA & RITUAL IMPERIAL", exp: "6 AÑOS EXP." },
    { name: "Mateo Orion", specialty: "CLASSIC TAPER & ESTILISMO SENIOR", exp: "12 AÑOS EXP." },
    { name: "Julian Delgado", specialty: "LIMPIEZA FACIAL & DETOX CAPILAR", exp: "5 AÑOS EXP." }
  ],
  morningSlots: ["09:00 AM", "09:45 AM", "10:30 AM", "11:15 AM"],
  afternoonSlots: ["01:00 PM", "01:45 PM", "02:30 PM", "03:15 PM", "04:45 PM", "05:30 PM", "06:15 PM"],
  portfolio: [
    { tag: "STYLING • OCT 2023", title: "Corte Vanguardista & Textura", author: "M. ORION", desc: "Un estudio profundo sobre la simetría y el contraste." },
    { tag: "LUXURY CUT • SEP 2023", title: "Escultura de Barba Imperial", author: "J. DELGADO", desc: "Redefiniendo el perfil facial mediante líneas arquitectónicas." },
    { tag: "ARTISTRY • AGO 2023", title: "Classic Gentleman Taper", author: "M. ORION", desc: "La elegancia atemporal del corte clásico refinada." },
    { tag: "SPECIALTY • JUL 2023", title: "Ritual de Afeitado Oro", author: "L. KROSS", desc: "Experiencia sensorial completa con navaja artesanal." }
  ],
  appointments: [
    { id: 101, service: "Corte de Cabello", barber: "Kevin Fuya", date: "2026-05-02", time: "02:00 PM", duration: "45 MIN", price: 45000 },
    { id: 102, service: "Corte de Cabello y Barba", barber: "Kevin Fuya", date: "2026-05-09", time: "10:00 AM", duration: "60 MIN", price: 65000 }
  ],
  payments: [
    { client: "Mario Castañeda", service: "Corte de Cabello", amount: 45000, method: "EFECTIVO", date: "15 MAYO 2026" },
    { client: "Andrés Castillo", service: "Corte & Ritual de Barba", amount: 85000, method: "TARJETA", date: "15 MAYO 2026" },
    { client: "Roberto Gómez", service: "Esculpido de Barba", amount: 40000, method: "TRANSFERENCIA", date: "14 MAYO 2026" },
    { client: "Carlos Ruiz", service: "Detox Capilar", amount: 55000, method: "EFECTIVO", date: "14 MAYO 2026" }
  ]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...defaultState, ...JSON.parse(saved) };
  } catch (e) {}
  return { ...defaultState };
}

function saveState(st) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
  } catch (e) {}
}

let state = loadState();
const formatCOP = (val) => "$" + Number(val).toLocaleString("es-CO");

// 1 & 2. Servicios
function renderServices(cat = "TODOS") {
  const list = cat === "TODOS" ? state.services : state.services.filter(s => s.category === cat);
  const grid = document.getElementById("services-grid");
  if (grid) {
    grid.innerHTML = list.map(s => `
      <article class="card">
        <div class="image-placeholder"><span>🖼️ ACÁ VA LA IMAGEN</span><small>${s.name}</small></div>
        <span class="eyebrow">${s.category} • ${s.duration}</span>
        <h3>${s.name}</h3>
        <p class="muted-p">${s.desc}</p>
        <div class="price-tag">${formatCOP(s.price)}</div>
        <button type="button" class="btn-gold full" onclick="chooseService(${s.id})">AGENDAR</button>
      </article>
    `).join("");
  }

  const featured = document.getElementById("featured-services");
  if (featured) {
    featured.innerHTML = state.services.slice(0, 3).map(s => `
      <article class="card">
        <div class="image-placeholder"><span>🖼️ ACÁ VA LA IMAGEN</span><small>${s.name}</small></div>
        <span class="eyebrow">${s.duration} • ELITE</span>
        <h3>${s.name}</h3>
        <p class="muted-p">${s.desc}</p>
        <div class="price-tag">${formatCOP(s.price)}</div>
        <button type="button" class="btn-outline full" onclick="chooseService(${s.id})">SELECCIONAR</button>
      </article>
    `).join("");
  }

  const paySelect = document.getElementById("pay-service");
  if (paySelect) {
    paySelect.innerHTML = state.services.map(s => `<option value="${s.name}">${s.name} (${formatCOP(s.price)})</option>`).join("");
  }
}

window.chooseService = (id) => {
  const found = state.services.find(s => s.id === id);
  if (found) {
    state.selectedService = found;
    saveState(state);
    window.location.href = "barberos.html";
  }
};

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderServices(btn.dataset.cat);
  });
});

// 3. Portafolio
function renderPortfolio() {
  const html = state.portfolio.map(p => `
    <article class="card">
      <div class="image-placeholder ratio-4-5" style="min-height:230px;margin-bottom:1rem;">
        <span>🖼️ ACÁ VA LA IMAGEN</span>
        <small>${p.title}</small>
      </div>
      <span class="eyebrow">${p.tag}</span>
      <h3>${p.title}</h3>
      <p class="muted-p">${p.desc}</p>
      <small class="gold-txt" style="display:block;margin-top:0.6rem;">ARTESANO: ${p.author}</small>
    </article>
  `).join("");
  const pGrid = document.getElementById("portfolio-grid");
  const hGal = document.getElementById("home-gallery");
  if (pGrid) pGrid.innerHTML = html;
  if (hGal) hGal.innerHTML = html;
}

// 4. Barberos
function renderBarbers() {
  const grid = document.getElementById("barbers-grid");
  if (!grid) return;
  grid.innerHTML = state.barbers.map(b => `
    <article class="card">
      <div class="image-placeholder"><span>🖼️ ACÁ VA LA IMAGEN</span><small>${b.name}</small></div>
      <span class="eyebrow">ELITE ARTISAN • ${b.exp}</span>
      <h3>${b.name}</h3>
      <p class="muted-p">${b.specialty}</p>
      <button type="button" class="btn-gold full" onclick="chooseBarber('${b.name}')">CONFIRMAR BARBERO</button>
    </article>
  `).join("");
}

window.chooseBarber = (name) => {
  state.selectedBarber = name;
  saveState(state);
  window.location.href = "agenda.html";
};

// 5 & 6 & 7. Agenda, Confirmación y Reserva Exitosa
function renderSlots() {
  const mBox = document.getElementById("slots-morning");
  const aBox = document.getElementById("slots-afternoon");
  const renderBtn = (slot) => `<button type="button" class="slot-btn ${slot === state.selectedTime ? "selected" : ""}" onclick="chooseSlot('${slot}')">${slot}</button>`;
  if (mBox) mBox.innerHTML = state.morningSlots.map(renderBtn).join("");
  if (aBox) aBox.innerHTML = state.afternoonSlots.map(renderBtn).join("");
}

window.chooseSlot = (slot) => {
  state.selectedTime = slot;
  saveState(state);
  renderSlots();
  syncBookingPages();
};

function syncBookingPages() {
  const s = state.selectedService;
  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  const dateInput = document.getElementById("booking-date");
  if (dateInput && !dateInput.value) dateInput.value = state.selectedDate;

  setText("ag-service", s.name);
  setText("ag-barber", state.selectedBarber.toUpperCase());
  setText("ag-duration", s.duration);
  setText("ag-date", state.selectedDate);
  setText("ag-time", state.selectedTime);
  setText("ag-price", formatCOP(s.price));

  setText("conf-service", s.name);
  setText("conf-barber", state.selectedBarber);
  setText("conf-date", state.selectedDate);
  setText("conf-time", state.selectedTime);
  setText("conf-duration", s.duration);
  setText("conf-price", `${formatCOP(s.price)} COP`);

  const ok = state.lastConfirmed || {
    service: s.name,
    barber: state.selectedBarber,
    date: state.selectedDate,
    time: state.selectedTime,
    duration: s.duration,
    price: s.price
  };
  setText("ok-service", ok.service);
  setText("ok-barber", ok.barber);
  setText("ok-datetime", `${ok.date} • ${ok.time}`);
  setText("ok-duration", ok.duration);
  setText("ok-price", `${formatCOP(ok.price)} COP`);
}

document.getElementById("booking-date")?.addEventListener("change", (e) => {
  state.selectedDate = e.target.value;
  saveState(state);
  syncBookingPages();
});

document.getElementById("btn-finalize-booking")?.addEventListener("click", () => {
  const newAppt = {
    id: Date.now(),
    service: state.selectedService.name,
    barber: state.selectedBarber,
    date: state.selectedDate,
    time: state.selectedTime,
    duration: state.selectedService.duration,
    price: state.selectedService.price
  };
  state.appointments.unshift(newAppt);
  state.lastConfirmed = newAppt;
  saveState(state);
  window.location.href = "reserva-confirmada.html";
});

// 8. Mis Citas
function renderAppointments() {
  const list = document.getElementById("appointments-list");
  if (!list) return;
  if (state.appointments.length === 0) {
    list.innerHTML = `<div class="panel"><p class="muted-p">No tienes citas programadas actualmente.</p></div>`;
    return;
  }
  list.innerHTML = state.appointments.map(a => `
    <div class="row-item">
      <div>
        <span class="eyebrow">${a.date} • ${a.time} • ${a.duration}</span>
        <h3>${a.service} <span class="muted-p" style="font-family:var(--font-sans);font-size:0.9rem;">con ${a.barber}</span></h3>
        <div class="price-tag">${formatCOP(a.price)}</div>
      </div>
      <div style="display:flex;gap:0.6rem;">
        <button type="button" class="btn-outline" onclick="rescheduleAppt(${a.id})">REAGENDAR</button>
        <button type="button" class="btn-outline" onclick="cancelAppt(${a.id})">CANCELAR</button>
      </div>
    </div>
  `).join("");
}

window.cancelAppt = (id) => {
  state.appointments = state.appointments.filter(a => a.id !== id);
  saveState(state);
  renderAppointments();
};

window.rescheduleAppt = (id) => {
  const appt = state.appointments.find(a => a.id === id);
  if (appt) {
    state.selectedService = { name: appt.service, price: appt.price, duration: appt.duration };
    state.selectedBarber = appt.barber;
    state.appointments = state.appointments.filter(a => a.id !== id);
    saveState(state);
    window.location.href = "agenda.html";
  }
};

// 9 & 10. Pagos y Reportes
function renderPayments(filter = "") {
  const q = filter.toLowerCase();
  const filtered = state.payments.filter(p => p.client.toLowerCase().includes(q) || p.method.toLowerCase().includes(q));
  const total = state.payments.reduce((sum, p) => sum + Number(p.amount), 0);

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setText("kpi-count", state.payments.length);
  setText("kpi-total", formatCOP(total));
  setText("rep-ingresos", formatCOP(total));
  setText("rep-transacciones", state.payments.length);

  const list = document.getElementById("payments-list");
  if (list) {
    list.innerHTML = filtered.map(p => `
      <div class="row-item">
        <div>
          <strong>${p.client}</strong>
          <div class="muted-p" style="font-size:0.8rem;">${p.date} • ${p.service}</div>
        </div>
        <div style="text-align:right;">
          <div class="price-tag" style="margin:0;">${formatCOP(p.amount)}</div>
          <span class="eyebrow" style="font-size:0.68rem;">${p.method}</span>
        </div>
      </div>
    `).join("");
  }
}

document.getElementById("payment-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  state.payments.unshift({
    client: document.getElementById("pay-client").value,
    service: document.getElementById("pay-service").value,
    amount: Number(document.getElementById("pay-amount").value),
    method: document.getElementById("pay-method").value,
    date: document.getElementById("pay-date").value
  });
  saveState(state);
  e.target.reset();
  renderPayments();
  alert("Pago registrado correctamente en Orion Studio.");
});

document.getElementById("search-payments")?.addEventListener("input", (e) => {
  renderPayments(e.target.value);
});

// 11, 12, 13, 14. Formularios
document.getElementById("barber-register-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  state.barbers.push({
    name: document.getElementById("new-barber-name").value,
    specialty: document.getElementById("new-barber-spec").value.toUpperCase(),
    exp: document.getElementById("new-barber-exp").value.toUpperCase()
  });
  saveState(state);
  alert("Barbero agregado al equipo de Orion Studio.");
  window.location.href = "barberos.html";
});

document.getElementById("login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Bienvenido a Orion Studio.");
  window.location.href = "index.html";
});

document.getElementById("register-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Cuenta creada con éxito.");
  window.location.href = "login.html";
});

document.getElementById("contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensaje enviado. Nos pondremos en contacto contigo pronto.");
  e.target.reset();
});

// Inicializar según los elementos presentes en cada página HTML
renderServices();
renderPortfolio();
renderBarbers();
renderSlots();
renderAppointments();
renderPayments();
syncBookingPages();
