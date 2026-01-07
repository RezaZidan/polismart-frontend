// assets/js/auth.js

const AUTH_KEY = "poli_auth";

function setAuth(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function getAuth() {
  const raw = localStorage.getItem(AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
}

function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}

// redirect helper
function go(path) {
  window.location.href = path;
}

// guard untuk halaman role tertentu
function requireRole(role) {
  const user = getAuth();
  if (!user) return go("../index.html");
  if (user.role !== role) return go("../index.html");
}

// set active nav (by data-route)
function setActiveNav(currentRoute) {
  document.querySelectorAll("[data-route]").forEach((el) => {
    const r = el.getAttribute("data-route");
    if (r === currentRoute) el.classList.add("active");
  });
}

// kecil: inisial avatar
function initials(name) {
  if (!name) return "P";
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? "P";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}
