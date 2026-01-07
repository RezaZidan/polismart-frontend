// assets/js/patient.js

const QUEUE_KEY = "poli_patient_queue";

function getQueue() {
  const raw = localStorage.getItem(QUEUE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function setQueue(data) {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(data));
}

function clearQueue() {
  localStorage.removeItem(QUEUE_KEY);
}

// hitung umur dari tanggal lahir (YYYY-MM-DD)
function calcAge(dob) {
  if (!dob) return 0;
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// auto status: Umum/Lansia/Prioritas (aturan sederhana dulu)
function determinePatientType({ dob, tujuan, keluhan }) {
  const age = calcAge(dob);
  const t = (tujuan || "").toLowerCase();
  const k = (keluhan || "").toLowerCase();

  if (age >= 60) return "Lansia";
  if (t.includes("darurat") || t.includes("igd") || k.includes("darurat"))
    return "Prioritas";
  return "Umum";
}

// generate nomor antrian dummy
function generateQueueNo() {
  const n = Math.floor(100 + Math.random() * 900); // 100-999
  return "A-" + n;
}

/* ===============================
   MEDICAL RECORD (GLOBAL DATA)
   =============================== */

const MEDICAL_KEY = "poli_medical_records";

function getMedical() {
  return JSON.parse(localStorage.getItem(MEDICAL_KEY) || "[]");
}

function addMedical(record) {
  const data = getMedical();
  data.unshift(record); // terbaru di atas
  localStorage.setItem(MEDICAL_KEY, JSON.stringify(data));
}

function clearMedical() {
  localStorage.removeItem(MEDICAL_KEY);
}

/* ===============================
   DARK MODE HANDLER
   =============================== */

function applyDarkMode() {
  if (localStorage.getItem("dark") === "true") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}

function toggleDarkMode(checked) {
  localStorage.setItem("dark", checked);
  applyDarkMode();
}
