function openModal(html){
  const modal = document.getElementById("modal");

  modal.innerHTML = `
    <div class="modal-box">
      <span class="modal-close" onclick="closeModal(event)">×</span>
      ${html}
    </div>
  `;

  modal.style.display = "flex";
}

function closeModal(event){
  document.getElementById("modal").style.display = "none";
}


/* ===========================================================
   HMS - app.js
   Global JavaScript for entire project (Admin/Doctor/Patient)
   Place: frontend/assets/js/app.js
   =========================================================== */

/* -----------------------------------------
   BASE API URL
-------------------------------------------- */
const API = "http://localhost:5000/api";

/* -----------------------------------------
   MODAL SYSTEM
-------------------------------------------- */
function openModal(html) {
  const modal = document.getElementById("modal");

  modal.innerHTML = `
    <div class="modal-box">
      <span class="modal-close" onclick="closeModal(event)">×</span>
      ${html}
    </div>
  `;

  modal.style.display = "flex";
}

function closeModal(event) {
  document.getElementById("modal").style.display = "none";
}


/* -----------------------------------------
   FETCH FUNCTION WITH TOKEN
-------------------------------------------- */
async function api(endpoint, method = "GET", body = null) {
  let options = {
    method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + (localStorage.getItem("token") || "")
    }
  };

  if (body) options.body = JSON.stringify(body);

  const res = await fetch(API + endpoint, options);
  return res.json();
}


/* -----------------------------------------
   LOGIN FUNCTION
-------------------------------------------- */
async function login(email, password) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!data.token) return { error: data.error };

  // Save token
  localStorage.setItem("token", data.token);
  localStorage.setItem("usertype", data.usertype);

  return data;
}


/* -----------------------------------------
   LOGOUT
-------------------------------------------- */
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("usertype");
  window.location.href = "../login.html";
}


/* -----------------------------------------
   ADMIN DASHBOARD COUNTS
-------------------------------------------- */
async function loadDashboardCounts() {
  let data = await api("/admin/counts");

  document.getElementById("doctorCount").innerText = data.doctors;
  document.getElementById("patientCount").innerText = data.patients;
  document.getElementById("sessionCount").innerText = data.sessions;
  document.getElementById("appointmentCount").innerText = data.appointments;
}


/* -----------------------------------------
   LOAD ALL DOCTORS
-------------------------------------------- */
async function loadAllDoctors(renderFn) {
  let doctors = await api("/doctor/all");
  renderFn(doctors);
}


/* -----------------------------------------
   ADD DOCTOR
-------------------------------------------- */
async function addDoctor(d) {
  return api("/doctor/add", "POST", d);
}

/* EDIT DOCTOR */
async function updateDoctorData(id, d) {
  return api(`/doctor/update/${id}`, "PUT", d);
}

/* DELETE DOCTOR */
async function deleteDoctorById(id) {
  return api(`/doctor/delete/${id}`, "DELETE");
}


/* -----------------------------------------
   LOAD ALL PATIENTS
-------------------------------------------- */
async function loadAllPatients(renderFn) {
  let patients = await api("/patient/all");
  renderFn(patients);
}

/* ADD PATIENT */
async function addPatient(p) {
  return api("/patient/add", "POST", p);
}

/* UPDATE PATIENT */
async function updatePatientData(id, p) {
  return api(`/patient/update/${id}`, "PUT", p);
}

/* DELETE PATIENT */
async function deletePatientById(id) {
  return api(`/patient/delete/${id}`, "DELETE");
}


/* -----------------------------------------
   LOAD SESSIONS
-------------------------------------------- */
async function loadAllSessions(renderFn) {
  let sessions = await api("/sessions/all");
  renderFn(sessions);
}

/* ADD SESSION */
async function addSession(s) {
  return api("/sessions/add", "POST", s);
}

/* UPDATE SESSION */
async function updateSessionData(id, s) {
  return api(`/sessions/update/${id}`, "PUT", s);
}

/* DELETE SESSION */
async function deleteSessionById(id) {
  return api(`/sessions/delete/${id}`, "DELETE");
}


/* -----------------------------------------
   APPOINTMENTS (Booking)
-------------------------------------------- */
async function bookAppointment(pid, scheduleid) {
  return api("/appointments/book", "POST", { pid, scheduleid });
}

/* LOAD PATIENT APPOINTMENTS */
async function loadMyAppointments(renderFn) {
  let appts = await api("/appointments/mine");
  renderFn(appts);
}


/* -----------------------------------------
   DATE SETTER
-------------------------------------------- */
function setTodayDate() {
  let e = document.getElementById("todayDate");
  if (e) e.innerText = new Date().toISOString().slice(0, 10);
}

setTodayDate();

/* -----------------------------------------
   AUTO-ATTACH LOGOUT BUTTON
-------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  let btn = document.getElementById("logoutBtn");
  if (btn) btn.onclick = logout;
});

