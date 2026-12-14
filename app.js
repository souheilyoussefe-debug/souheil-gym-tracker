// =========================================================================
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx9_3X-TAqDJstEwcbnTuLuvh0Ym6OY6TnQVAeq4-h1x0T6-aCNTJPXh4ozHo-E68jA/exec";
// =========================================================================

// --- CRYPTO HELPER (SHA-256 PASSWORD HASHING) ---
async function hashPassword(password) {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error("Secure password hashing is unavailable. Open this site on localhost or HTTPS.");
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// --- EXERCISE LIBRARY ---
const exerciseLibrary = {
  "Bench Press": {
    category: "Chest & Push",
    purpose: "Primary compound movement for building overall chest thickness, front deltoid strength, and triceps lockout power.",
    image: "",
    video: "https://youtu.be/rT7DgCr-3pg?si=qUI6EoMYEJsR8XzX"
  },
  "Incline Dumbbell Press": {
    category: "Chest & Push",
    purpose: "Targets the upper clavicular head of the pectorals while improving shoulder stability and unilateral balance.",
    image: "",
    video: "https://www.youtube.com/watch?v=8iPEnn-ltC8"
  },
  "Dumbbell Flyes": {
    category: "Chest & Push",
    purpose: "Isolates the pectoral muscles through a deep horizontal adduction stretch.",
    image: "",
    video: "https://www.youtube.com/watch?v=eozdVDA78K0"
  },
  "Push-ups": {
    category: "Chest & Push",
    purpose: "Bodyweight compound push building chest endurance, triceps strength, and anterior core stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=IODxDxX7oi4"
  },
  "Dips": {
    category: "Chest & Push",
    purpose: "Heavy compound push targeting lower chest fibers, front delts, and triceps.",
    image: "",
    video: "https://www.youtube.com/watch?v=2z8JmcrW-As"
  },
  "Pull-ups": {
    category: "Back & Pull",
    purpose: "Builds upper-body pulling strength and widens the latissimus dorsi (lats) for a strong back.",
    image: "",
    video: "https://www.youtube.com/watch?v=eGo4IYlbE5g"
  },
  "Barbell Row": {
    category: "Back & Pull",
    purpose: "Develops mid-back thickness, rhomboids, traps, and posterior chain stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=FWJR5Ve8bnQ"
  },
  "Lat Pulldowns": {
    category: "Back & Pull",
    purpose: "Targets the latissimus dorsi with controlled vertical pulling resistance.",
    image: "",
    video: "https://www.youtube.com/watch?v=CAwf7n6Luuc"
  },
  "Seated Cable Row": {
    category: "Back & Pull",
    purpose: "Builds mid-back density, rear deltoids, and scapular retraction control.",
    image: "",
    video: "https://www.youtube.com/watch?v=GZbfZ033f74"
  },
  "Single-Arm Dumbbell Row": {
    category: "Back & Pull",
    purpose: "Unilateral pulling exercise to isolate each lat and fix left-to-right strength imbalances.",
    image: "",
    video: "https://www.youtube.com/watch?v=pYcpY20QaE8"
  },
  "Squat": {
    category: "Legs & Lower Body",
    purpose: "Full lower-body compound lift targeting quadriceps, glutes, hamstrings, and core bracing.",
    image: "",
    video: "https://www.youtube.com/watch?v=ultWZbUMPL8"
  },
  "Leg Press": {
    category: "Legs & Lower Body",
    purpose: "Allows heavy quad and glute loading with back support to maximize leg hypertrophy.",
    image: "",
    video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ"
  },
  "Romanian Deadlift (RDL)": {
    category: "Legs & Lower Body",
    purpose: "Hip-hinge movement focusing on hamstring stretch, glute power, and lower-back strength.",
    image: "",
    video: "https://www.youtube.com/watch?v=JCXUYuzwNrM"
  },
  "Bulgarian Split Squats": {
    category: "Legs & Lower Body",
    purpose: "Unilateral lower-body exercise building single-leg quad/glute strength, hip mobility, and balance.",
    image: "",
    video: "https://www.youtube.com/watch?v=2C-uNgKwPLE"
  },
  "Calf Raises": {
    category: "Legs & Lower Body",
    purpose: "Isolates the gastrocnemius and soleus muscles for ankle stability and calf development.",
    image: "",
    video: "https://www.youtube.com/watch?v=-M4-G8p8fmc"
  },
  "Overhead Press": {
    category: "Shoulders & Arms",
    purpose: "Compound vertical press building anterior/lateral deltoid strength, triceps, and core stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=2yjwXTZQDDI"
  },
  "Lateral Raises": {
    category: "Shoulders & Arms",
    purpose: "Isolates the side (lateral) deltoids to build broader shoulder width.",
    image: "",
    video: "https://www.youtube.com/watch?v=3VcKaXpzqRo"
  },
  "Dumbbell Bicep Curls": {
    category: "Shoulders & Arms",
    purpose: "Isolates the biceps brachii and brachialis to build arm size and elbow flexion strength.",
    image: "",
    video: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo"
  },
  "Triceps Pushdowns": {
    category: "Shoulders & Arms",
    purpose: "Isolates the lateral and medial heads of the triceps with constant cable tension.",
    image: "",
    video: "https://www.youtube.com/watch?v=2-LAMcpzODU"
  }
};

const defaultProgram = [
  {
    id: "day-1",
    day: "MON",
    title: "Chest & Triceps",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "8-10", weight: 60, ...exerciseLibrary["Bench Press"] },
      { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", weight: 20, ...exerciseLibrary["Incline Dumbbell Press"] },
      { name: "Triceps Pushdowns", sets: 3, reps: "12-15", weight: 25, ...exerciseLibrary["Triceps Pushdowns"] }
    ]
  },
  {
    id: "day-2",
    day: "WED",
    title: "Back & Biceps",
    exercises: [
      { name: "Pull-ups", sets: 4, reps: "8-10", weight: 0, ...exerciseLibrary["Pull-ups"] },
      { name: "Barbell Row", sets: 3, reps: "10-12", weight: 50, ...exerciseLibrary["Barbell Row"] },
      { name: "Dumbbell Bicep Curls", sets: 3, reps: "12", weight: 14, ...exerciseLibrary["Dumbbell Bicep Curls"] }
    ]
  },
  {
    id: "day-3",
    day: "FRI",
    title: "Legs & Shoulders",
    exercises: [
      { name: "Squat", sets: 4, reps: "8-10", weight: 80, ...exerciseLibrary["Squat"] },
      { name: "Leg Press", sets: 3, reps: "12", weight: 120, ...exerciseLibrary["Leg Press"] },
      { name: "Lateral Raises", sets: 4, reps: "15", weight: 10, ...exerciseLibrary["Lateral Raises"] }
    ]
  }
];

// --- SESSION & STATE MANAGEMENT ---
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function readStoredJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`Ignoring invalid saved data for ${key}.`, error);
    return fallback;
  }
}

let currentUser = readStoredJSON("forge_current_user", null);
let state = { program: defaultProgram, history: [], streak: 0, lastWorkoutDate: null, bodyMetrics: null };

function getUserStorageKey() {
  return currentUser ? `forge_state_${currentUser.email}` : "forge_state_guest";
}

function loadUserState() {
  const saved = readStoredJSON(getUserStorageKey(), null);
  const fallback = {
    program: JSON.parse(JSON.stringify(defaultProgram)),
    history: [],
    streak: 0,
    lastWorkoutDate: null,
    bodyMetrics: null
  };
  state = saved && typeof saved === "object" ? {
    ...fallback,
    ...saved,
    program: Array.isArray(saved.program) ? saved.program : fallback.program,
    history: Array.isArray(saved.history) ? saved.history : [],
    streak: Number.isFinite(Number(saved.streak)) ? Number(saved.streak) : 0
  } : fallback;
  restoreCalculatorInputs();
}

// --- CLOUD SYNC (Google Sheet) ---
let syncTimer = null;

function syncToCloud() {
  const hash = localStorage.getItem("forge_auth_hash");
  if (!currentUser || !hash || hash === "guest") return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "save", email: currentUser.email, passwordHash: hash, state: JSON.stringify(state) })
    }).catch(() => {});
  }, 800);
}

async function loadFromCloud() {
  const hash = localStorage.getItem("forge_auth_hash");
  if (!currentUser || !hash || hash === "guest") return;
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "load", email: currentUser.email, passwordHash: hash })
    });
    const result = await response.json();
    if (result.status === "success" && result.state) {
      state = JSON.parse(result.state);
      localStorage.setItem(getUserStorageKey(), JSON.stringify(state));
      restoreCalculatorInputs();
      renderAll();
    } else {
      syncToCloud();
    }
  } catch (err) {}
}

function saveState() {
  localStorage.setItem(getUserStorageKey(), JSON.stringify(state));
  syncToCloud();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// --- AUTHENTICATION LOGIC (CLOUD + LOCAL FALLBACK) ---
const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authError = document.getElementById("auth-error");

function getLocalAccounts() {
  const accounts = readStoredJSON("forge_local_accounts", {});
  return accounts && typeof accounts === "object" && !Array.isArray(accounts) ? accounts : {};
}

function saveLocalAccount(email, name, passwordHash) {
  const accounts = getLocalAccounts();
  accounts[email] = { name, email, passwordHash };
  localStorage.setItem("forge_local_accounts", JSON.stringify(accounts));
}

function updateAuthUI() {
  if (currentUser) {
    authScreen.style.display = "none";
    appShell.style.display = "flex";
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-email").textContent = currentUser.email;
    document.getElementById("user-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
    loadUserState();
    renderAll();
    loadFromCloud();
  } else {
    authScreen.style.display = "flex";
    appShell.style.display = "none";
  }
}

tabLogin.addEventListener("click", () => {
  tabLogin.classList.add("active");
  tabSignup.classList.remove("active");
  loginForm.style.display = "block";
  signupForm.style.display = "none";
  authError.textContent = "";
});

tabSignup.addEventListener("click", () => {
  tabSignup.classList.add("active");
  tabLogin.classList.remove("active");
  signupForm.style.display = "block";
  loginForm.style.display = "none";
  authError.textContent = "";
});

const guestLoginBtn = document.getElementById("guest-login-btn");
if (guestLoginBtn) {
  guestLoginBtn.addEventListener("click", () => {
    currentUser = { name: "Aziz", email: "local@forge.app" };
    localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
    localStorage.setItem("forge_auth_hash", "guest");
    updateAuthUI();
    showToast("Entered Local Mode!");
  });
}

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authError.textContent = "";

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;
  const submitBtn = document.getElementById("signup-submit");

  submitBtn.disabled = true;
  submitBtn.textContent = "Creating account...";

  let passwordHash;
  try {
    passwordHash = await hashPassword(password);
  } catch (err) {
    authError.textContent = err.message || "Unable to secure your password in this browser.";
    submitBtn.disabled = false;
    submitBtn.textContent = "Create Account";
    return;
  }
  saveLocalAccount(email, name, passwordHash);

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "signup", name, email, passwordHash })
    });
    const result = await response.json();

    if (result.status === "success") {
      currentUser = { name: result.name, email: result.email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome to FORGE, ${result.name}!`);
    } else {
      authError.textContent = result.message || "Sign up failed.";
    }
  } catch (err) {
    currentUser = { name, email };
    localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
    localStorage.setItem("forge_auth_hash", passwordHash);
    updateAuthUI();
    showToast(`Account created offline, ${name}!`);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Create Account";
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authError.textContent = "";

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const submitBtn = document.getElementById("login-submit");

  submitBtn.disabled = true;
  submitBtn.textContent = "Logging in...";

  let passwordHash;
  try {
    passwordHash = await hashPassword(password);
  } catch (err) {
    authError.textContent = err.message || "Unable to secure your password in this browser.";
    submitBtn.disabled = false;
    submitBtn.textContent = "Log In";
    return;
  }
  const localAccounts = getLocalAccounts();

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "login", email, passwordHash })
    });
    const result = await response.json();

    if (result.status === "success") {
      saveLocalAccount(result.email, result.name, passwordHash);
      currentUser = { name: result.name, email: result.email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome back, ${result.name}!`);
    } else if (localAccounts[email] && localAccounts[email].passwordHash === passwordHash) {
      currentUser = { name: localAccounts[email].name, email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome back, ${currentUser.name}!`);
    } else {
      authError.textContent = result.message || "Invalid email or password.";
    }
  } catch (err) {
    if (localAccounts[email] && localAccounts[email].passwordHash === passwordHash) {
      currentUser = { name: localAccounts[email].name, email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Logged in offline, ${currentUser.name}!`);
    } else {
      authError.textContent = "Cannot reach server. Try 'Continue in Local Mode' or check your password.";
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Log In";
  }
});

function handleLogout() {
  localStorage.removeItem("forge_current_user");
  localStorage.removeItem("forge_auth_hash");
  currentUser = null;
  updateAuthUI();
  showToast("Logged out safely.");
}

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", handleLogout);

// --- POPULATE PRESET EXERCISE DROPDOWN ---
function populateExerciseSelect() {
  const select = document.getElementById("exercise-preset");
  if (!select) return;

  const categories = {};
  Object.entries(exerciseLibrary).forEach(([name, data]) => {
    const cat = data.category || "Other";
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(name);
  });

  Object.entries(categories).forEach(([cat, names]) => {
    const group = document.createElement("optgroup");
    group.label = cat;
    names.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      group.appendChild(option);
    });
    select.appendChild(group);
  });

  select.addEventListener("change", () => {
    const selectedName = select.value;
    const nameInput = document.getElementById("exercise-name");
    const purposeInput = document.getElementById("exercise-purpose");
    const imageInput = document.getElementById("exercise-image");
    const videoInput = document.getElementById("exercise-video");

    if (selectedName && exerciseLibrary[selectedName]) {
      const preset = exerciseLibrary[selectedName];
      nameInput.value = selectedName;
      purposeInput.value = preset.purpose || "";
      imageInput.value = preset.image || "";
      videoInput.value = preset.video || "";
    } else {
      nameInput.value = "";
      purposeInput.value = "";
      imageInput.value = "";
      videoInput.value = "";
    }
  });
}

// --- NAVIGATION ---
const viewTitles = {
  dashboard: "Dashboard",
  workout: "My Program",
  history: "History",
  warmup: "Warm-Up Library"
};

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(btn => btn.classList.remove("active"));

  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) targetView.classList.add("active");

  const activeBtn = document.querySelector(`.nav-link[data-view="${viewName}"]`);
  if (activeBtn) activeBtn.classList.add("active");

  const pageTitle = document.getElementById("page-title");
  if (pageTitle) pageTitle.textContent = viewTitles[viewName];
}

document.querySelectorAll(".nav-link").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.goto));
});

// --- EXERCISE GUIDE MODAL ---
function formatYouTubeEmbed(url) {
  if (!url) return "";
  if (url.includes("embed/")) return url;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^&?]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

window.openExerciseGuide = function(dayIndex, exIndex) {
  const ex = state.program[dayIndex].exercises[exIndex];
  document.getElementById("guide-title").textContent = ex.name;
  document.getElementById("guide-purpose-label").textContent = "PURPOSE & TARGET MUSCLES";
  document.getElementById("guide-purpose").textContent = ex.purpose || "Builds strength, control, and muscular endurance.";
  document.getElementById("guide-steps-wrapper").style.display = "none";
  document.getElementById("guide-video-search-wrapper").style.display = "none";

  const imgEl = document.getElementById("guide-img");
  if (ex.image) {
    imgEl.style.display = "block";
    imgEl.src = ex.image;
  } else {
    imgEl.style.display = "none";
    imgEl.src = "";
  }

  const videoWrapper = document.getElementById("guide-video-wrapper");
  const videoEl = document.getElementById("guide-video");
  if (ex.video) {
    videoWrapper.style.display = "block";
    videoEl.src = formatYouTubeEmbed(ex.video);
  } else {
    videoWrapper.style.display = "none";
    videoEl.src = "";
  }

  document.getElementById("guide-modal").classList.add("show");
};

window.openWarmupGuide = function(dayIndex, warmIndex) {
  const day = state.program[dayIndex];
  const ex = day && Array.isArray(day.warmup) ? day.warmup[warmIndex] : null;
  if (!ex) return;

  const name = ex.name || "Warm-up movement";
  const description = ex.description || ex.purpose || `A gentle preparation movement for ${name.toLowerCase()}.`;
  document.getElementById("guide-title").textContent = name;
  document.getElementById("guide-purpose-label").textContent = "PURPOSE & SUGGESTED DURATION";
  document.getElementById("guide-purpose").textContent = `${description} Suggested duration: ${ex.duration || "As comfortable"}.${ex.muscles ? ` Focus: ${ex.muscles}.` : ""}`;

  const steps = Array.isArray(ex.steps) && ex.steps.length ? ex.steps : [
    `Start in a stable, comfortable position.`,
    description,
    `Move slowly and with control. Keep the movement comfortable and do not force your range of motion.`,
    `Stop if you feel pain, dizziness, or unusual discomfort.`
  ];
  const stepsList = document.getElementById("guide-steps");
  stepsList.innerHTML = steps.map(step => `<li>${escapeHTML(step)}</li>`).join("");
  document.getElementById("guide-steps-wrapper").style.display = "block";

  const imgEl = document.getElementById("guide-img");
  imgEl.style.display = "none";
  imgEl.src = "";
  document.getElementById("guide-video-wrapper").style.display = "none";
  document.getElementById("guide-video").src = "";

  const searchLink = document.getElementById("guide-video-search");
  searchLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} warm up exercise demonstration`)}`;
  document.getElementById("guide-video-search-wrapper").style.display = "block";
  document.getElementById("guide-modal").classList.add("show");
};

function closeGuideModal() {
  document.getElementById("guide-modal").classList.remove("show");
  document.getElementById("guide-video").src = "";
}

document.querySelectorAll("[data-close-guide]").forEach(btn => {
  btn.addEventListener("click", closeGuideModal);
});

// --- INACTIVITY REMINDER ---
function renderReminder() {
  const box = document.getElementById("inactivity-reminder");
  if (!box) return;
  let days = 0;
  if (state.history.length > 0 && state.lastWorkoutDate) {
    days = Math.round((new Date(new Date().toDateString()) - new Date(state.lastWorkoutDate)) / 86400000);
  }
  if (days >= 3) {
    box.style.display = "block";
    box.textContent = `You haven't trained for ${days} days. Time to get back to it!`;
  } else {
    box.style.display = "none";
  }
}

// --- THEME TOGGLE (Sidebar & Mobile Header) ---
function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f4f4f1" : "#101114");

  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = isLight ? "Dark mode" : "Light mode";

  const mobileBtn = document.getElementById("theme-toggle-mobile");
  if (mobileBtn) mobileBtn.textContent = isLight ? "🌙" : "☀️";
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
  localStorage.setItem("forge_theme", nextTheme);
  applyTheme(nextTheme);
}

const themeToggleBtn = document.getElementById("theme-toggle");
if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);

const mobileThemeToggleBtn = document.getElementById("theme-toggle-mobile");
if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener("click", toggleTheme);

applyTheme(localStorage.getItem("forge_theme") || "dark");

// --- RENDERING UI ---
function renderAll() {
  renderReminder();
  renderStats();
  renderWeekPreview();
  renderProgram();
  renderHistory();
  renderProgressChart();
}

function renderStats() {
  document.getElementById("stat-sessions").textContent = state.history.length;
  const totalVolume = state.history.reduce((sum, session) => sum + session.volume, 0);
  document.getElementById("stat-volume").innerHTML = `${totalVolume.toLocaleString("en-US")} <em>kg</em>`;
  document.getElementById("stat-streak").innerHTML = `${state.streak} <em>days</em>`;

  const heroNum = document.querySelector(".hero-number");
  if (heroNum) {
    const nextNum = String(state.history.length + 1).padStart(2, "0");
    heroNum.innerHTML = `${nextNum}<span> / WORKOUT</span>`;
  }
}

function renderWeekPreview() {
  const container = document.getElementById("week-preview");
  if (!container) return;
  if (state.program.length === 0) {
    container.innerHTML = `<div class="empty-state">No days scheduled.</div>`;
    return;
  }
  container.innerHTML = state.program.map((day, index) => `
    <div class="week-item" style="cursor:pointer" onclick="openSessionModal(${index})">
      <div class="day-chip">${escapeHTML(day.day)}</div>
      <div class="week-info">
        <strong>${escapeHTML(day.title)}</strong>
        <small>${escapeHTML(day.exercises.length)} exercise(s)</small>
      </div>
      <span class="week-tag">Start ↗</span>
    </div>
  `).join("");
}

function renderProgram() {
  const container = document.getElementById("program-days");
  if (!container) return;
  if (state.program.length === 0) {
    container.innerHTML = `<div class="empty-state">Click "+ Add a Day" to create your program.</div>`;
    return;
  }
  container.innerHTML = state.program.map((day, dayIndex) => `
    <div class="day-card">
      <div class="day-card-head">
        <div>
          <span class="eyebrow">${escapeHTML(day.day)}</span>
          <h4>${escapeHTML(day.title)}</h4>
        </div>
        <button class="delete-ex" title="Delete this day" onclick="deleteDay(${dayIndex})">×</button>
      </div>
      <section class="program-warmup">
        <div class="program-warmup-head"><div><span class="eyebrow">PRE-WORKOUT</span><strong>Warm-up</strong></div><span class="program-warmup-count">${(Array.isArray(day.warmup) ? day.warmup.length : 0)} movements</span></div>
        ${(Array.isArray(day.warmup) && day.warmup.length) ? `<div class="program-warmup-list">${day.warmup.map((item, warmIndex) => `<div class="program-warmup-item"><span>↗</span><div><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.duration || 'As comfortable')}</small></div><button type="button" class="info-btn warmup-guide-btn" onclick="openWarmupGuide(${dayIndex}, ${warmIndex})">Guide</button><button type="button" class="delete-ex" title="Remove warm-up" onclick="removeWarmupFromDay(${dayIndex}, ${warmIndex})">×</button></div>`).join('')}</div>` : `<p class="muted program-warmup-empty">No warm-up movements added yet.</p>`}
        <div class="program-warmup-actions"><button type="button" class="outline-btn" onclick="addWarmupFromLibrary(${dayIndex})">＋ Choose from warm-up library</button><button type="button" class="text-btn" onclick="addCustomWarmup(${dayIndex})">＋ Custom</button></div>
      </section>
      <div>
        ${day.exercises.map((ex, exIndex) => `
          <div class="exercise-row">
            <div class="exercise-symbol">◈</div>
            <div class="exercise-info" onclick="openExerciseGuide(${dayIndex}, ${exIndex})">
              <strong>${escapeHTML(ex.name)}</strong>
              <small>${escapeHTML(ex.sets)} sets × ${escapeHTML(ex.reps)} reps • ${escapeHTML(ex.weight)} kg</small>
            </div>
            <button type="button" class="info-btn" onclick="openExerciseGuide(${dayIndex}, ${exIndex})">Guide</button>
            <button type="button" class="info-btn" onclick="openExerciseEditor(${dayIndex}, ${exIndex})">Edit</button>
            <button type="button" class="delete-ex" onclick="deleteExercise(${dayIndex}, ${exIndex})">×</button>
          </div>
        `).join("")}
      </div>
      <button type="button" class="add-ex" onclick="openEditModal(${dayIndex})">＋ Add an Exercise</button>
    </div>
  `).join("");
}

function renderHistory() {
  const container = document.getElementById("history-list");
  if (!container) return;
  if (state.history.length === 0) {
    container.innerHTML = `<div class="empty-state">No workouts recorded yet. Start your first workout!</div>`;
    return;
  }
  container.innerHTML = state.history.map((item, index) => `
    <div class="history-entry">
      <div class="history-date">${escapeHTML(item.date)}</div>
      <div>
        <strong>${escapeHTML(item.title)}</strong>
        <small>${escapeHTML(item.completedExercises)} exercise(s) • Volume: ${escapeHTML(item.volume)} kg</small>
      </div>
      <button type="button" class="outline-btn history-del" data-index="${index}" title="Delete this workout">×</button>
    </div>
  `).join("");

  container.querySelectorAll(".history-del").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      if (!confirm("Delete this workout?")) return;
      state.history.splice(index, 1);
      recalculateStreak();
      saveState();
      renderAll();
      showToast("Workout deleted.");
    });
  });
}

// --- PROGRESS CHART (History view): sessions per week ---
function recalculateStreak() {
  const workoutDays = [...new Set(state.history
    .filter(item => Number.isFinite(Number(item.timestamp)))
    .map(item => new Date(Number(item.timestamp)).toDateString()))]
    .map(day => new Date(day).getTime())
    .sort((a, b) => b - a);

  if (workoutDays.length === 0) {
    state.streak = 0;
    state.lastWorkoutDate = null;
    return;
  }

  const dayMs = 86400000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const newest = new Date(workoutDays[0]);
  newest.setHours(0, 0, 0, 0);
  const ageInDays = Math.round((today.getTime() - newest.getTime()) / dayMs);

  if (ageInDays > 1) {
    state.streak = 0;
    state.lastWorkoutDate = new Date(workoutDays[0]).toDateString();
    return;
  }

  let streak = 1;
  for (let i = 1; i < workoutDays.length; i++) {
    const gap = Math.round((workoutDays[i - 1] - workoutDays[i]) / dayMs);
    if (gap !== 1) break;
    streak++;
  }
  state.streak = streak;
  state.lastWorkoutDate = new Date(workoutDays[0]).toDateString();
}

function weekStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  const diff = d.getDate() - d.getDay() + (d.getDay() === 0 ? -6 : 1);
  return new Date(d.setDate(diff)).getTime();
}

function renderProgressChart() {
  const container = document.getElementById("progress-chart");
  if (!container) return;

  const weeks = [];
  const now = new Date();
  for (let i = 7; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i * 7);
    const ws = weekStart(d.getTime());
    const dateObj = new Date(ws);
    const label = `${dateObj.getMonth() + 1}/${dateObj.getDate()}`;
    weeks.push({ start: ws, label, count: 0 });
  }

  state.history.forEach(entry => {
    const ts = Number(entry.timestamp);
    if (!Number.isFinite(ts)) return;
    const ws = weekStart(ts);
    const found = weeks.find(w => w.start === ws);
    if (found) found.count++;
  });

  const maxCount = Math.max(...weeks.map(w => w.count), 1);

  container.innerHTML = `
    <div class="progress-chart-container">
      ${weeks.map(w => {
        const heightPct = w.count > 0 ? Math.max((w.count / maxCount) * 85, 18) : 5;
        return `
          <div class="chart-bar-col">
            <b>${w.count}</b>
            <div class="chart-bar ${w.count > 0 ? 'has-data' : ''}" style="height: ${heightPct}%;"></div>
            <span>${w.label}</span>
          </div>
        `;
      }).join("")}
    </div>
    <p class="muted" style="margin: 12px 0 0; font-size: 11px;">Last 8 weeks, starting Monday. Your current week is the last bar.</p>
  `;
}

// --- DAY & EXERCISE EDITOR ---
let editingDayIndex = null;
let editingExerciseIndex = null;

document.getElementById("add-day").addEventListener("click", () => {
  const dayCode = prompt("Day abbreviation (e.g., MON, TUE, SAT):", "SAT");
  if (!dayCode) return;
  const title = prompt("Workout focus (e.g., Full Body, Cardio & Core):", "Full Body");
  if (!title) return;

  state.program.push({
    id: `day-${Date.now()}`,
    day: dayCode.trim().toUpperCase().slice(0, 4),
    title: title.trim(),
    warmup: [],
    exercises: []
  });
  saveState();
  renderAll();
  showToast("New day added!");
});

window.deleteDay = function(dayIndex) {
  if (!confirm("Delete this training day?")) return;
  state.program.splice(dayIndex, 1);
  saveState();
  renderAll();
  showToast("Day deleted.");
};

window.deleteExercise = function(dayIndex, exIndex) {
  state.program[dayIndex].exercises.splice(exIndex, 1);
  saveState();
  renderAll();
  showToast("Exercise removed.");
};

window.openEditModal = function(dayIndex) {
  editingDayIndex = dayIndex;
  editingExerciseIndex = null;
  document.getElementById("edit-title").textContent = "Add an Exercise";
  document.getElementById("exercise-preset").value = "";
  document.getElementById("exercise-name").value = "";
  document.getElementById("exercise-sets").value = 3;
  document.getElementById("exercise-reps").value = "10-12";
  document.getElementById("exercise-weight").value = 0;
  document.getElementById("exercise-purpose").value = "";
  document.getElementById("exercise-image").value = "";
  document.getElementById("exercise-video").value = "";
  document.getElementById("edit-modal").classList.add("show");
};

window.openExerciseEditor = function(dayIndex, exIndex) {
  editingDayIndex = dayIndex;
  editingExerciseIndex = exIndex;
  const ex = state.program[dayIndex].exercises[exIndex];
  document.getElementById("edit-title").textContent = "Edit Exercise";
  document.getElementById("exercise-preset").value = exerciseLibrary[ex.name] ? ex.name : "";
  document.getElementById("exercise-name").value = ex.name;
  document.getElementById("exercise-sets").value = ex.sets;
  document.getElementById("exercise-reps").value = ex.reps;
  document.getElementById("exercise-weight").value = ex.weight;
  document.getElementById("exercise-purpose").value = ex.purpose || "";
  document.getElementById("exercise-image").value = ex.image || "";
  document.getElementById("exercise-video").value = ex.video || "";
  document.getElementById("edit-modal").classList.add("show");
};

document.getElementById("save-exercise").addEventListener("click", () => {
  const name = document.getElementById("exercise-name").value.trim();
  if (!name) return alert("Please enter an exercise name.");

  const exerciseData = {
    name,
    sets: parseInt(document.getElementById("exercise-sets").value, 10) || 3,
    reps: document.getElementById("exercise-reps").value.trim() || "10",
    weight: parseFloat(document.getElementById("exercise-weight").value) || 0,
    purpose: document.getElementById("exercise-purpose").value.trim(),
    image: document.getElementById("exercise-image").value.trim(),
    video: document.getElementById("exercise-video").value.trim()
  };

  if (editingExerciseIndex !== null) {
    state.program[editingDayIndex].exercises[editingExerciseIndex] = exerciseData;
    showToast("Exercise updated!");
  } else {
    state.program[editingDayIndex].exercises.push(exerciseData);
    showToast("Exercise added!");
  }

  saveState();
  renderAll();
  document.getElementById("edit-modal").classList.remove("show");
});

// --- WORKOUT SESSION & DAY CHOOSER ---
let activeSessionDayIndex = null;

function openDayChooser() {
  if (state.program.length === 0) {
    showToast("Add a workout day in 'My Program' first!");
    switchView("workout");
    return;
  }
  const choices = document.getElementById("day-choices");
  choices.innerHTML = state.program.map((day, idx) => `
    <button type="button" class="outline-btn" onclick="openSessionModal(${idx})">
      ${escapeHTML(day.day)} — ${escapeHTML(day.title)} (${escapeHTML(day.exercises.length)} exercises)
    </button>
  `).join("");
  document.getElementById("day-modal").classList.add("show");
}

document.getElementById("start-workout").addEventListener("click", openDayChooser);
document.getElementById("hero-start").addEventListener("click", openDayChooser);

window.openSessionModal = function(dayIndex) {
  document.getElementById("day-modal").classList.remove("show");
  activeSessionDayIndex = dayIndex;
  const day = state.program[dayIndex];

  document.getElementById("session-title").textContent = `${escapeHTML(day.day)}: ${escapeHTML(day.title)}`;
  const container = document.getElementById("session-exercises");
  const warmupMarkup = (Array.isArray(day.warmup) && day.warmup.length) ? `<div class="session-warmup"><span class="eyebrow">FIRST · WARM-UP</span><p class="muted">Complete these easy preparation movements before your main exercises.</p>${day.warmup.map((item, idx) => `<div class="session-exercise session-warmup-item"><input type="checkbox" id="warm-check-${idx}" checked><div><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.duration || 'As comfortable')}</small></div><button type="button" class="info-btn" onclick="openWarmupGuide(${dayIndex}, ${idx})">Guide</button></div>`).join('')}</div>` : '';
  container.innerHTML = warmupMarkup + day.exercises.map((ex, idx) => `
    <div class="session-exercise">
      <input type="checkbox" id="ex-check-${idx}" checked>
      <div>
        <strong>${escapeHTML(ex.name)}</strong>
        <small>${escapeHTML(ex.sets)} sets × ${escapeHTML(ex.reps)} reps • ${escapeHTML(ex.weight)} kg</small>
      </div>
      <button type="button" class="info-btn" onclick="openExerciseGuide(${dayIndex}, ${idx})">Guide</button>
    </div>
  `).join("");

  document.getElementById("session-modal").classList.add("show");
};

document.getElementById("finish-session").addEventListener("click", () => {
  if (activeSessionDayIndex === null) return;
  const day = state.program[activeSessionDayIndex];
  let completedCount = 0;
  let sessionVolume = 0;

  day.exercises.forEach((ex, idx) => {
    const checkbox = document.getElementById(`ex-check-${idx}`);
    if (checkbox && checkbox.checked) {
      completedCount++;
      const repNum = parseInt(ex.reps, 10) || 10;
      sessionVolume += (ex.sets || 1) * repNum * (ex.weight || 0);
    }
  });

  if (completedCount === 0) {
    return alert("Check at least one completed exercise before finishing!");
  }

  const todayStr = new Date().toDateString();
  if (state.lastWorkoutDate !== todayStr) {
    const yesterdayStr = new Date(Date.now() - 86400000).toDateString();
    state.streak = (state.lastWorkoutDate === yesterdayStr) ? state.streak + 1 : 1;
    state.lastWorkoutDate = todayStr;
  }

  const shortDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
  state.history.unshift({
    date: shortDate,
    timestamp: Date.now(),
    title: `${escapeHTML(day.day)}: ${escapeHTML(day.title)}`,
    completedExercises: completedCount,
    volume: sessionVolume
  });

  saveState();
  renderAll();
  document.getElementById("session-modal").classList.remove("show");
  showToast(`Workout complete! +${sessionVolume} kg volume.`);
});

// --- REST TIMER ---
let timerSeconds = 90;
let timerInterval = null;

function updateTimerDisplay() {
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${mins}:${secs}`;
}

document.getElementById("timer-minus").addEventListener("click", () => {
  timerSeconds = Math.max(10, timerSeconds - 30);
  updateTimerDisplay();
});

document.getElementById("timer-plus").addEventListener("click", () => {
  timerSeconds += 30;
  updateTimerDisplay();
});

document.getElementById("timer-toggle").addEventListener("click", (e) => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    e.target.textContent = "Start";
  } else {
    e.target.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        e.target.textContent = "Start";
        showToast("Rest time is over!");
      }
    }, 1000);
  }
});

document.getElementById("timer-reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 90;
  document.getElementById("timer-toggle").textContent = "Start";
  updateTimerDisplay();
});

// --- CLEAR HISTORY & MODAL CLOSERS ---
document.getElementById("clear-history").addEventListener("click", () => {
  if (!confirm("Are you sure you want to delete all workout history?")) return;
  state.history = [];
  state.streak = 0;
  state.lastWorkoutDate = null;
  saveState();
  renderAll();
  showToast("History cleared.");
});

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal-backdrop").classList.remove("show");
  });
});

// --- PROGRAM CALCULATOR (HEIGHT & WEIGHT) ---
function buildProgramFromProfile(heightCm, weightKg, chosenGoal) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let goal = chosenGoal;
  if (goal === "auto") {
    if (bmi < 18.5) goal = "bulk";
    else if (bmi > 25) goal = "cut";
    else goal = "recomp";
  }

  const loadFactor = Math.max(0.6, Math.min(1.6, weightKg / 70));
  const roundWeight = (kg) => (kg <= 0 ? 0 : Math.round((kg * loadFactor) / 2.5) * 2.5);

  const presetsByGoal = {
    bulk: {
      label: "Muscle Gain",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Push — Chest & Shoulders",
          exercises: [
            { name: "Bench Press", sets: 4, reps: "8-10", weight: roundWeight(60), ...exerciseLibrary["Bench Press"] },
            { name: "Incline Dumbbell Press", sets: 4, reps: "8-10", weight: roundWeight(22), ...exerciseLibrary["Incline Dumbbell Press"] },
            { name: "Overhead Press", sets: 3, reps: "8-10", weight: roundWeight(35), ...exerciseLibrary["Overhead Press"] },
            { name: "Triceps Pushdowns", sets: 3, reps: "10-12", weight: roundWeight(25), ...exerciseLibrary["Triceps Pushdowns"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Pull — Back & Biceps",
          exercises: [
            { name: "Barbell Row", sets: 4, reps: "8-10", weight: roundWeight(55), ...exerciseLibrary["Barbell Row"] },
            { name: "Lat Pulldowns", sets: 3, reps: "10-12", weight: roundWeight(45), ...exerciseLibrary["Lat Pulldowns"] },
            { name: "Seated Cable Row", sets: 3, reps: "10-12", weight: roundWeight(45), ...exerciseLibrary["Seated Cable Row"] },
            { name: "Dumbbell Bicep Curls", sets: 3, reps: "10-12", weight: roundWeight(14), ...exerciseLibrary["Dumbbell Bicep Curls"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Legs — Quads, Glutes & Hamstrings",
          exercises: [
            { name: "Squat", sets: 4, reps: "8-10", weight: roundWeight(75), ...exerciseLibrary["Squat"] },
            { name: "Romanian Deadlift (RDL)", sets: 3, reps: "8-10", weight: roundWeight(65), ...exerciseLibrary["Romanian Deadlift (RDL)"] },
            { name: "Leg Press", sets: 3, reps: "10-12", weight: roundWeight(110), ...exerciseLibrary["Leg Press"] },
            { name: "Calf Raises", sets: 4, reps: "12-15", weight: roundWeight(40), ...exerciseLibrary["Calf Raises"] }
          ]
        }
      ]
    },
    recomp: {
      label: "Lean & Strength",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Upper Body A",
          exercises: [
            { name: "Bench Press", sets: 3, reps: "10-12", weight: roundWeight(55), ...exerciseLibrary["Bench Press"] },
            { name: "Barbell Row", sets: 3, reps: "10-12", weight: roundWeight(50), ...exerciseLibrary["Barbell Row"] },
            { name: "Lateral Raises", sets: 3, reps: "12-15", weight: roundWeight(10), ...exerciseLibrary["Lateral Raises"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Lower Body",
          exercises: [
            { name: "Squat", sets: 3, reps: "10-12", weight: roundWeight(70), ...exerciseLibrary["Squat"] },
            { name: "Bulgarian Split Squats", sets: 3, reps: "10", weight: roundWeight(16), ...exerciseLibrary["Bulgarian Split Squats"] },
            { name: "Calf Raises", sets: 3, reps: "15", weight: roundWeight(35), ...exerciseLibrary["Calf Raises"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Upper Body B",
          exercises: [
            { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", weight: roundWeight(20), ...exerciseLibrary["Incline Dumbbell Press"] },
            { name: "Pull-ups", sets: 3, reps: "8-10", weight: 0, ...exerciseLibrary["Pull-ups"] },
            { name: "Triceps Pushdowns", sets: 3, reps: "12-15", weight: roundWeight(25), ...exerciseLibrary["Triceps Pushdowns"] }
          ]
        }
      ]
    },
    cut: {
      label: "Fat Loss & Conditioning",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Full Body Circuit A",
          exercises: [
            { name: "Push-ups", sets: 3, reps: "15", weight: 0, ...exerciseLibrary["Push-ups"] },
            { name: "Single-Arm Dumbbell Row", sets: 3, reps: "12-15", weight: roundWeight(18), ...exerciseLibrary["Single-Arm Dumbbell Row"] },
            { name: "Leg Press", sets: 3, reps: "15", weight: roundWeight(95), ...exerciseLibrary["Leg Press"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Full Body Circuit B",
          exercises: [
            { name: "Dumbbell Flyes", sets: 3, reps: "12-15", weight: roundWeight(12), ...exerciseLibrary["Dumbbell Flyes"] },
            { name: "Lat Pulldowns", sets: 3, reps: "12-15", weight: roundWeight(40), ...exerciseLibrary["Lat Pulldowns"] },
            { name: "Bulgarian Split Squats", sets: 3, reps: "12", weight: roundWeight(12), ...exerciseLibrary["Bulgarian Split Squats"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Metabolic Conditioning",
          exercises: [
            { name: "Dips", sets: 3, reps: "12", weight: 0, ...exerciseLibrary["Dips"] },
            { name: "Seated Cable Row", sets: 3, reps: "15", weight: roundWeight(35), ...exerciseLibrary["Seated Cable Row"] },
            { name: "Calf Raises", sets: 3, reps: "20", weight: roundWeight(30), ...exerciseLibrary["Calf Raises"] }
          ]
        }
      ]
    }
  };

  const selected = presetsByGoal[goal];
  const estCalories = Math.round(
    weightKg * 24 + (goal === "bulk" ? 300 : goal === "cut" ? -350 : 0)
  );

  return {
    bmi: bmi.toFixed(1),
    goalLabel: selected.label,
    estCalories,
    program: selected.days
  };
}

function restoreCalculatorInputs() {
  const m = state.bodyMetrics;
  const hInput = document.getElementById("calc-height");
  const wInput = document.getElementById("calc-weight");
  const gInput = document.getElementById("calc-goal");
  const resEl = document.getElementById("calc-result");
  if (!m || !hInput || !wInput || !gInput || !resEl) return;

  hInput.value = m.height || "";
  wInput.value = m.weight || "";
  gInput.value = m.goal || "auto";
  if (m.bmi && m.goalLabel && m.estCalories) {
    resEl.innerHTML = `BMI: <strong>${m.bmi}</strong> • Focus: <strong>${m.goalLabel}</strong> • Est. intake: <strong>~${m.estCalories} kcal/day</strong>`;
  }
}

const generateProgramBtn = document.getElementById("generate-program-btn");
if (generateProgramBtn) {
  generateProgramBtn.addEventListener("click", () => {
    const height = parseFloat(document.getElementById("calc-height").value);
    const weight = parseFloat(document.getElementById("calc-weight").value);
    const goal = document.getElementById("calc-goal").value;
    const resultEl = document.getElementById("calc-result");

    if (!height || height < 100 || height > 250 || !weight || weight < 30 || weight > 300) {
      resultEl.innerHTML = `<span style="color: var(--red);">Please enter a valid height (100–250 cm) and weight (30–300 kg).</span>`;
      return;
    }

    const generated = buildProgramFromProfile(height, weight, goal);
    state.bodyMetrics = {
      height,
      weight,
      goal,
      bmi: generated.bmi,
      goalLabel: generated.goalLabel,
      estCalories: generated.estCalories
    };
    state.program = generated.program;
    saveState();
    renderAll();

    resultEl.innerHTML = `
      BMI: <strong>${generated.bmi}</strong> • Focus: <strong>${generated.goalLabel}</strong> • Est. intake: <strong>~${generated.estCalories} kcal/day</strong>
    `;
    showToast(`Generated ${generated.goalLabel} program!`);
  });
}

// --- INIT ---
populateExerciseSelect();
updateAuthUI();/* FORGE ADVANCED WORKOUT SYSTEM — integrated add-on */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const numericReps = (value) => {
    const match = String(value ?? "10").match(/\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : 10;
  };
  const getExerciseLog = (exercise) => {
    const count = Math.max(1, Math.min(20, Number(exercise.sets) || 3));
    const existing = Array.isArray(exercise.setLog) ? exercise.setLog : [];
    return Array.from({ length: count }, (_, i) => {
      const old = existing[i] || {};
      return {
        reps: old.reps ?? numericReps(exercise.reps),
        weight: old.weight ?? (Number(exercise.weight) || 0),
        completed: Boolean(old.completed)
      };
    });
  };

  // Persistent backward-compatible feature storage.
  function normalizeAdvancedState() {
    if (!state || typeof state !== "object") return;
    if (!Array.isArray(state.program)) state.program = [];
    if (!Array.isArray(state.history)) state.history = [];
    if (!Array.isArray(state.templates)) state.templates = [];
    state.program.forEach(day => {
      if (!Array.isArray(day.exercises)) day.exercises = [];
      day.exercises.forEach(ex => {
        if (typeof ex.notes !== "string") ex.notes = "";
        if (typeof ex.supersetGroup !== "string") ex.supersetGroup = "";
      });
    });
  }

  function ensureFeatureStyles() {
    if ($("forge-advanced-styles")) return;
    const style = document.createElement("style");
    style.id = "forge-advanced-styles";
    style.textContent = `
      .set-tracker{display:grid;gap:8px;margin-top:12px}.set-row{display:grid;grid-template-columns:52px minmax(60px,1fr) minmax(60px,1fr) 28px;gap:8px;align-items:center}
      .set-row label{margin:0;font-size:10px}.set-row input{margin:4px 0 0;padding:8px;font-size:12px;min-width:0}
      .set-done{width:18px;height:18px;accent-color:var(--accent)}.set-number{font-size:11px;color:var(--muted)}
      .session-exercise.advanced-exercise{display:block;padding:14px;border:1px solid var(--line)}
      .advanced-ex-head{display:flex;gap:10px;align-items:center;justify-content:space-between}.advanced-ex-title{min-width:0;flex:1}
      .advanced-ex-title strong{white-space:normal;font-size:13px}.superset-pill{font-size:9px;color:var(--accent);border:1px solid var(--accent);padding:3px 7px;border-radius:20px;white-space:nowrap}
      .exercise-note{width:100%;margin-top:10px;padding:9px;font-size:11px}.exercise-note-view{font-size:11px;color:var(--muted);margin-top:8px;white-space:pre-wrap}
      .forge-ex-history{margin-top:8px}.forge-ex-history summary{cursor:pointer;color:var(--accent);font-size:11px}.forge-ex-history p{font-size:11px;color:var(--muted);margin:7px 0}
      .superset-help{font-size:10px;color:var(--muted);margin-top:4px}
      @media(max-width:520px){.set-row{grid-template-columns:42px minmax(55px,1fr) minmax(55px,1fr) 25px}}
    `;
    document.head.appendChild(style);
  }

  // Add Notes and Superset fields without requiring a hand-edited HTML file.
  function ensureEditorFields() {
    const save = $("save-exercise");
    if (!save || $("exercise-notes")) return;
    const fields = document.createElement("div");
    fields.innerHTML = `
      <label>Exercise notes (optional)<textarea id="exercise-notes" rows="2" placeholder="Technique cues, setup reminders, etc."></textarea></label>
      <label>Superset group (optional)<input id="exercise-superset" placeholder="Example: A — leave blank for no superset"></label>
      <p class="superset-help">Exercises with the same group label are displayed together in the workout session.</p>
    `;
    save.parentNode.insertBefore(fields, save);
  }

  const originalOpenEditModal = window.openEditModal;
  window.openEditModal = function (dayIndex) {
    originalOpenEditModal(dayIndex);
    ensureEditorFields();
    $("exercise-notes").value = "";
    $("exercise-superset").value = "";
  };

  const originalOpenExerciseEditor = window.openExerciseEditor;
  window.openExerciseEditor = function (dayIndex, exIndex) {
    originalOpenExerciseEditor(dayIndex, exIndex);
    ensureEditorFields();
    const ex = state.program[dayIndex].exercises[exIndex];
    $("exercise-notes").value = ex.notes || "";
    $("exercise-superset").value = ex.supersetGroup || "";
  };

  // Capture before the legacy Save listener so the advanced fields are saved once.
  $("save-exercise")?.addEventListener("click", function (event) {
    event.stopImmediatePropagation();
    const name = $("exercise-name").value.trim();
    if (!name) return alert("Please enter an exercise name.");
    const exerciseData = {
      name,
      sets: Math.max(1, Math.min(20, parseInt($("exercise-sets").value, 10) || 3)),
      reps: $("exercise-reps").value.trim() || "10",
      weight: Math.max(0, parseFloat($("exercise-weight").value) || 0),
      purpose: $("exercise-purpose").value.trim(),
      image: $("exercise-image").value.trim(),
      video: $("exercise-video").value.trim(),
      notes: $("exercise-notes")?.value.trim() || "",
      supersetGroup: $("exercise-superset")?.value.trim() || ""
    };
    if (editingExerciseIndex !== null) {
      const previous = state.program[editingDayIndex].exercises[editingExerciseIndex];
      exerciseData.setLog = previous.setLog;
      state.program[editingDayIndex].exercises[editingExerciseIndex] = exerciseData;
      showToast("Exercise updated!");
    } else {
      state.program[editingDayIndex].exercises.push(exerciseData);
      showToast("Exercise added!");
    }
    saveState(); renderAll(); $("edit-modal").classList.remove("show");
  }, true);

  // New session renderer: individual set tracking, notes, superset labels and history.
  window.openSessionModal = function (dayIndex) {
    $("day-modal")?.classList.remove("show");
    activeSessionDayIndex = dayIndex;
    const day = state.program[dayIndex];
    if (!day) return;
    $("session-title").textContent = `${day.day}: ${day.title}`;
    const container = $("session-exercises");
    container.innerHTML = day.exercises.map((ex, idx) => {
      const logs = getExerciseLog(ex).map(log => ({ ...log, completed: false }));
      const previous = (state.history || []).flatMap(h => h.exercises || [])
        .filter(item => item.name === ex.name).slice(0, 3);
      const group = ex.supersetGroup ? `<span class="superset-pill">SUPERSET ${safeText(ex.supersetGroup)}</span>` : "";
      const note = ex.notes ? `<div class="exercise-note-view">${safeText(ex.notes)}</div>` : "";
      const history = previous.length ? `<details class="forge-ex-history"><summary>Recent performance</summary>${previous.map(item => `<p>${safeText(item.date || "Workout")}: ${(item.sets || []).map(s => `${safeText(s.reps)} reps × ${safeText(s.weight)} kg`).join(" · ")}</p>`).join("")}</details>` : "";
      return `
        <article class="session-exercise advanced-exercise" data-exercise-index="${idx}">
          <div class="advanced-ex-head"><div class="advanced-ex-title"><strong>${safeText(ex.name)}</strong><small>${Number(ex.sets) || 3} planned sets × ${safeText(ex.reps)} reps · ${Number(ex.weight) || 0} kg</small></div>${group}
          <button type="button" class="info-btn" onclick="openExerciseGuide(${dayIndex}, ${idx})">Guide</button></div>
          ${note}${history}
          <div class="set-tracker">${logs.map((log, setIndex) => `
            <div class="set-row">
              <span class="set-number">Set ${setIndex + 1}</span>
              <label>Reps<input type="number" min="0" step="1" inputmode="numeric" data-ex="${idx}" data-set="${setIndex}" data-field="reps" value="${safeText(log.reps)}"></label>
              <label>Weight kg<input type="number" min="0" step="0.5" inputmode="decimal" data-ex="${idx}" data-set="${setIndex}" data-field="weight" value="${safeText(log.weight)}"></label>
              <input class="set-done" type="checkbox" aria-label="Complete set ${setIndex + 1}" data-ex="${idx}" data-set="${setIndex}" data-field="completed" ${log.completed ? "checked" : ""}>
            </div>`).join("")}</div>
          <label>Session note<textarea class="exercise-note" rows="2" data-note-ex="${idx}" placeholder="How did this exercise feel?">${safeText(ex.sessionNote || "")}</textarea></label>
        </article>`;
    }).join("");
    $("session-modal").classList.add("show");
  };

  function startAutomaticRestTimer() {
    if (typeof timerSeconds !== "undefined") timerSeconds = 90;
    if (typeof updateTimerDisplay === "function") updateTimerDisplay();
    const toggle = $("timer-toggle");
    if (toggle && !timerInterval) toggle.click();
  }

  $("session-exercises")?.addEventListener("change", function (event) {
    const target = event.target;
    if (target.matches('input[data-field="completed"]') && target.checked) startAutomaticRestTimer();
  });

  // Stop the old finish handler and replace it with the set-based workout recorder.
  $("finish-session")?.addEventListener("click", function (event) {
    event.stopImmediatePropagation();
    if (activeSessionDayIndex === null) return;
    const day = state.program[activeSessionDayIndex];
    if (!day) return;
    let completedExercises = 0;
    let volume = 0;
    const exerciseRecords = [];

    day.exercises.forEach((ex, idx) => {
      const card = $("session-exercises").querySelector(`[data-exercise-index="${idx}"]`);
      if (!card) return;
      const sets = getExerciseLog(ex).map((log, setIndex) => {
        const repsInput = card.querySelector(`[data-ex="${idx}"][data-set="${setIndex}"][data-field="reps"]`);
        const weightInput = card.querySelector(`[data-ex="${idx}"][data-set="${setIndex}"][data-field="weight"]`);
        const doneInput = card.querySelector(`[data-ex="${idx}"][data-set="${setIndex}"][data-field="completed"]`);
        const reps = Math.max(0, Number(repsInput?.value) || 0);
        const weight = Math.max(0, Number(weightInput?.value) || 0);
        const completed = Boolean(doneInput?.checked);
        if (completed) volume += reps * weight;
        return { reps, weight, completed };
      });
      const sessionNote = card.querySelector(`[data-note-ex="${idx}"]`)?.value.trim() || "";
      ex.setLog = sets;
      ex.sessionNote = sessionNote;
      if (sets.some(set => set.completed)) completedExercises++;
      exerciseRecords.push({ name: ex.name, supersetGroup: ex.supersetGroup || "", notes: sessionNote, date: new Date().toLocaleDateString(), sets });
    });

    if (!completedExercises) return alert("Mark at least one completed set before finishing!");
    const today = new Date().toDateString();
    if (state.lastWorkoutDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      state.streak = state.lastWorkoutDate === yesterday ? (state.streak || 0) + 1 : 1;
      state.lastWorkoutDate = today;
    }
    state.history.unshift({
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      timestamp: Date.now(), title: `${day.day}: ${day.title}`,
      completedExercises, volume: Math.round(volume * 100) / 100, exercises: exerciseRecords
    });
    saveState(); renderAll();
    $("session-modal").classList.remove("show");
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    timerSeconds = 90; updateTimerDisplay(); $("timer-toggle").textContent = "Start";
    showToast(`Workout saved! ${completedExercises} exercises · ${Math.round(volume * 100) / 100} kg volume.`);
  }, true);

  // Add exercise-specific performance details to the History page.
  const legacyRenderHistory = renderHistory;
  renderHistory = function () {
    legacyRenderHistory();
    const container = $("history-list");
    if (!container) return;
    const entries = container.querySelectorAll(".history-entry");
    entries.forEach((entry, index) => {
      const record = state.history[index];
      if (!record?.exercises?.length) return;
      const details = document.createElement("details");
      details.className = "forge-ex-history";
      details.innerHTML = `<summary>View set details</summary>` + record.exercises.map(ex =>
        `<p><strong>${safeText(ex.name)}</strong>${ex.supersetGroup ? ` · Superset ${safeText(ex.supersetGroup)}` : ""}<br>${(ex.sets || []).map((set, i) => `Set ${i + 1}: ${set.completed ? "Done" : "Skipped"} — ${safeText(set.reps)} reps × ${safeText(set.weight)} kg`).join("<br>")}${ex.notes ? `<br>Note: ${safeText(ex.notes)}` : ""}</p>`
      ).join("");
      entry.appendChild(details);
    });
  };

  // Keep new fields in state after sign-in, cloud restore and older saved programs.
  // --- WARM-UP LIBRARY ---
  const warmupExercises = [
    {n:"Easy walk",c:"General warm-up",t:"low",a:"Walk at a relaxed pace to gently raise your temperature.",d:"1–3 min",m:"Whole body"},
    {n:"Brisk walk",c:"General warm-up",t:"low",a:"Walk a little faster while keeping breathing comfortable.",d:"2–4 min",m:"Whole body"},
    {n:"March in place",c:"General warm-up",t:"low",a:"March gently, alternating feet and swinging your arms naturally.",d:"30–60 sec",m:"Whole body"},
    {n:"Easy stationary cycling",c:"General warm-up",t:"low",a:"Pedal with light resistance and a relaxed rhythm.",d:"2–4 min",m:"Legs, heart and lungs"},
    {n:"Arm circles",c:"Upper body",t:"dynamic",a:"Make small, controlled circles, then gradually make them slightly larger.",d:"20–30 sec",m:"Shoulders"},
    {n:"Forward and backward arm swings",c:"Upper body",t:"dynamic",a:"Swing arms gently across and away from your chest without forcing the range.",d:"20–30 sec",m:"Chest, shoulders"},
    {n:"Shoulder rolls",c:"Upper body",t:"dynamic",a:"Roll shoulders up, back and down, then reverse direction.",d:"8–10 each way",m:"Shoulders, upper back"},
    {n:"Scapular squeezes",c:"Upper body",t:"dynamic",a:"Gently draw shoulder blades toward each other, then relax.",d:"8–12 reps",m:"Upper back"},
    {n:"Wall slides",c:"Upper body",t:"dynamic",a:"With your back near a wall, slide arms upward only as far as comfortable.",d:"6–10 reps",m:"Shoulders, upper back"},
    {n:"Gentle torso rotations",c:"Upper body",t:"dynamic",a:"Stand tall and rotate your upper body a small amount from side to side.",d:"8–10 each side",m:"Torso"},
    {n:"Wrist circles",c:"Joint mobility",t:"dynamic",a:"Circle wrists slowly in both directions.",d:"10 each way",m:"Wrists"},
    {n:"Elbow bends and straightens",c:"Joint mobility",t:"dynamic",a:"Bend and straighten elbows smoothly without locking them forcefully.",d:"10 reps",m:"Elbows"},
    {n:"Gentle neck turns",c:"Joint mobility",t:"dynamic",a:"Turn your head a small comfortable distance left and right. Avoid forceful circles.",d:"5 each side",m:"Neck"},
    {n:"Ankle circles",c:"Joint mobility",t:"dynamic",a:"Lift one foot slightly and make slow circles at the ankle; switch sides.",d:"8 each way",m:"Ankles"},
    {n:"Ankle rocks",c:"Joint mobility",t:"dynamic",a:"With feet planted, gently shift knees forward over toes while heels stay down.",d:"8–10 reps",m:"Ankles"},
    {n:"Hip circles",c:"Lower body",t:"dynamic",a:"Stand tall and make small controlled circles with your hips.",d:"8 each way",m:"Hips"},
    {n:"Supported leg swings — front/back",c:"Lower body",t:"dynamic",a:"Hold a stable support and swing one leg gently forward and back; switch sides.",d:"8–10 each leg",m:"Hips, legs"},
    {n:"Supported leg swings — side/side",c:"Lower body",t:"dynamic",a:"Hold a stable support and move one leg gently across and away from your body.",d:"8–10 each leg",m:"Hips"},
    {n:"Bodyweight squat to comfortable depth",c:"Lower body",t:"dynamic",a:"Sit hips back and bend knees within a comfortable range, then stand smoothly.",d:"6–10 reps",m:"Hips, thighs"},
    {n:"Reverse step-back lunge",c:"Lower body",t:"dynamic",a:"Step one foot back a short distance, bend both knees slightly, then return; alternate.",d:"5–6 each side",m:"Hips, thighs"},
    {n:"Calf raises",c:"Lower body",t:"dynamic",a:"Rise onto the balls of your feet, pause briefly, and lower with control.",d:"10–12 reps",m:"Calves, ankles"},
    {n:"Glute bridges",c:"Lower body",t:"dynamic",a:"Lie on your back with knees bent; lift hips gently, then lower with control.",d:"8–10 reps",m:"Glutes, hips"},
    {n:"Cat-cow",c:"Dynamic mobility",t:"dynamic",a:"On hands and knees, gently round and extend your back with your breathing.",d:"6–8 cycles",m:"Spine"},
    {n:"Open-book rotations",c:"Dynamic mobility",t:"dynamic",a:"Lie on your side with knees comfortably bent; rotate your upper arm open gently.",d:"5–8 each side",m:"Upper back"},
    {n:"Quadruped thoracic rotations",c:"Dynamic mobility",t:"dynamic",a:"On hands and knees, place one hand behind your head and rotate gently.",d:"6 each side",m:"Upper back"},
    {n:"Standing hip opener",c:"Dynamic mobility",t:"dynamic",a:"Lift one knee comfortably and move it outward in a controlled arc; alternate.",d:"6 each side",m:"Hips"},
    {n:"World’s greatest stretch — gentle version",c:"Dynamic mobility",t:"dynamic",a:"Use a comfortable split stance and rotate your chest gently; shorten the range as needed.",d:"3–4 each side",m:"Hips, upper back"},
    {n:"Inchworm walkout",c:"Dynamic mobility",t:"dynamic",a:"Hinge forward, walk hands to a comfortable plank, then walk them back. Skip if uncomfortable.",d:"3–5 reps",m:"Whole body"},
    {n:"Side steps",c:"Cardio warm-up",t:"low",a:"Step side to side with soft knees and relaxed arm movement.",d:"30–60 sec",m:"Whole body"},
    {n:"Low-impact step jacks",c:"Cardio warm-up",t:"low",a:"Step one foot out at a time while raising arms, then alternate sides.",d:"30–45 sec",m:"Whole body"},
    {n:"Easy jog in place",c:"Cardio warm-up",t:"low",a:"Jog softly in place only if comfortable; otherwise use marching.",d:"20–45 sec",m:"Whole body"},
    {n:"Gentle jumping jacks",c:"Cardio warm-up",t:"dynamic",a:"Use a small, relaxed range; choose step jacks for a lower-impact option.",d:"15–30 sec",m:"Whole body"},
    {n:"Running: easy jog",c:"Sport-specific",t:"sport",a:"Start with an easy jog before gradually moving into your planned running pace.",d:"3–5 min",m:"Running preparation"},
    {n:"Running: marching A-steps",c:"Sport-specific",t:"sport",a:"March forward with relaxed posture and coordinated opposite arm movement.",d:"2 × 10 m",m:"Running coordination"},
    {n:"Football: gentle lateral shuffles",c:"Sport-specific",t:"sport",a:"Take short side steps with soft knees, staying balanced and controlled.",d:"2 × 10 m",m:"Hips, legs"},
    {n:"Football: easy forward/backward steps",c:"Sport-specific",t:"sport",a:"Move forward and backward over a short distance at an easy pace.",d:"2 × 10 m",m:"Footwork"},
    {n:"Basketball: defensive slides",c:"Sport-specific",t:"sport",a:"Use short, controlled side steps without crossing your feet.",d:"2 × 10 m",m:"Hips, legs"},
    {n:"Basketball: easy dribble movement",c:"Sport-specific",t:"sport",a:"Dribble while walking slowly, alternating hands if comfortable.",d:"1–2 min",m:"Coordination"},
    {n:"Gym: unloaded movement rehearsal",c:"Sport-specific",t:"sport",a:"Practice the movement pattern of your planned exercise with no load or very light resistance.",d:"5–8 reps",m:"Session-specific"},
    {n:"Cycling: easy spin",c:"Sport-specific",t:"sport",a:"Begin pedaling at an easy cadence and light resistance before your ride.",d:"3–5 min",m:"Cycling preparation"},
    {n:"Swimming: shoulder sweep",c:"Sport-specific",t:"sport",a:"Make gentle arm sweeps and shoulder movements before entering the water.",d:"8–10 reps",m:"Shoulders"},
    {n:"Tennis: gentle split-step practice",c:"Sport-specific",t:"sport",a:"Practice small, relaxed split steps and balanced landings.",d:"6–8 reps",m:"Footwork"},
    {n:"Martial arts: easy stance shifts",c:"Sport-specific",t:"sport",a:"Shift between comfortable stances slowly, keeping movements controlled.",d:"30–45 sec",m:"Coordination"}
  ];

  const warmupState = { category: "all", level: "all", search: "" };
  const warmupKey = "forge_warmup_routine_v1";
  let warmupRoutine = [];
  try { warmupRoutine = JSON.parse(localStorage.getItem(warmupKey) || "[]"); } catch (_) { warmupRoutine = []; }
  if (!Array.isArray(warmupRoutine)) warmupRoutine = [];
  const warmupEscape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  // Expose the exercise catalog even when the standalone library screen is not used.
  window.getForgeWarmupCatalog = () => warmupExercises.map(item => ({ name: item.n, duration: item.d, description: item.a, muscles: item.m, category: item.c }));
  const warmupGrid = $("warmup-exercise-grid");
  const warmupCategory = $("warmup-category");
  if (warmupGrid && warmupCategory) {
    [...new Set(warmupExercises.map(ex => ex.c))].sort().forEach(category => {
      const option = document.createElement("option"); option.value = category; option.textContent = category; warmupCategory.appendChild(option);
    });
    function saveWarmupRoutine() { localStorage.setItem(warmupKey, JSON.stringify(warmupRoutine)); }
    window.getForgeWarmupRoutine = () => warmupRoutine.map(item => ({ name: item.n, duration: item.d }));
    window.getForgeWarmupCatalog = () => warmupExercises.map(item => ({ name: item.n, duration: item.d, description: item.a, muscles: item.m, category: item.c }));
    function renderWarmupRoutine() {
      const list = $("warmup-routine-list");
      $("warmup-routine-count").textContent = warmupRoutine.length;
      if (!warmupRoutine.length) { list.innerHTML = '<div class="empty-state">Your routine is empty. Add a movement to begin.</div>'; return; }
      list.innerHTML = warmupRoutine.map((item, i) => `<div class="warmup-routine-item"><span class="warmup-order">${i+1}</span><div><strong>${warmupEscape(item.n)}</strong><small>${warmupEscape(item.d)}</small></div><button type="button" class="warmup-remove" data-remove-warmup="${i}" aria-label="Remove ${warmupEscape(item.n)}">×</button></div>`).join("");
    }
    function renderWarmupLibrary() {
      const filtered = warmupExercises.filter(ex => {
        const matchesCategory = warmupState.category === "all" || ex.c === warmupState.category;
        const matchesLevel = warmupState.level === "all" || (warmupState.level === "low" ? ex.t === "low" : warmupState.level === "dynamic" ? ex.t === "dynamic" : ex.t === "sport");
        const haystack = `${ex.n} ${ex.c} ${ex.a} ${ex.m}`.toLowerCase();
        return matchesCategory && matchesLevel && haystack.includes(warmupState.search);
      });
      $("warmup-count").textContent = `${filtered.length} exercises`;
      warmupGrid.innerHTML = filtered.length ? filtered.map(ex => {
        const added = warmupRoutine.some(item => item.n === ex.n);
        return `<article class="warmup-card"><div class="warmup-card-top"><span class="warmup-category">${warmupEscape(ex.c)}</span><span class="warmup-duration">${warmupEscape(ex.d)}</span></div><h4>${warmupEscape(ex.n)}</h4><p>${warmupEscape(ex.a)}</p><div class="warmup-muscles">${warmupEscape(ex.m)}</div><button type="button" class="${added ? "outline-btn" : "primary-btn"} warmup-add" data-add-warmup="${warmupEscape(ex.n)}" ${added ? "disabled" : ""}>${added ? "Added ✓" : "+ Add to routine"}</button></article>`;
      }).join("") : '<div class="empty-state">No exercises match your search. Try another word or category.</div>';
    }
    $("warmup-search").addEventListener("input", event => { warmupState.search = event.target.value.trim().toLowerCase(); renderWarmupLibrary(); });
    warmupCategory.addEventListener("change", event => { warmupState.category = event.target.value; renderWarmupLibrary(); });
    $("warmup-level").addEventListener("change", event => { warmupState.level = event.target.value; renderWarmupLibrary(); });
    warmupGrid.addEventListener("click", event => {
      const button = event.target.closest("[data-add-warmup]"); if (!button) return;
      const exercise = warmupExercises.find(ex => ex.n === button.dataset.addWarmup);
      if (!exercise || warmupRoutine.some(item => item.n === exercise.n)) return;
      warmupRoutine.push({n:exercise.n,d:exercise.d}); saveWarmupRoutine(); renderWarmupLibrary(); renderWarmupRoutine();
    });
    $("warmup-routine-list").addEventListener("click", event => {
      const button = event.target.closest("[data-remove-warmup]"); if (!button) return;
      warmupRoutine.splice(Number(button.dataset.removeWarmup), 1); saveWarmupRoutine(); renderWarmupLibrary(); renderWarmupRoutine();
    });
    $("warmup-clear").addEventListener("click", () => { warmupRoutine = []; saveWarmupRoutine(); renderWarmupLibrary(); renderWarmupRoutine(); });
    renderWarmupLibrary(); renderWarmupRoutine();
  }

  window.addWarmupFromLibrary = function(dayIndex) {
    const items = typeof window.getForgeWarmupCatalog === "function" ? window.getForgeWarmupCatalog() : [];
    if (!items.length) return alert("Warm-up exercises are not available. Please reload the page.");
    const choices = items.map(item => item.name).join(", ");
    const answer = prompt(`Type the exact name of a warm-up exercise to add it to this day.\n\nAvailable exercises: ${choices}`);
    if (answer === null || !answer.trim()) return;
    const selected = items.find(item => item.name.toLowerCase() === answer.trim().toLowerCase());
    if (!selected) return alert("I couldn't find that exercise. Copy its exact name from the Warm-Up Library.");
    const day = state.program[dayIndex];
    if (!Array.isArray(day.warmup)) day.warmup = [];
    if (day.warmup.some(item => item.name === selected.name)) return showToast("This warm-up is already in this day.");
    day.warmup.push(selected);
    saveState(); renderProgram(); showToast("Warm-up added to this workout day.");
  };
  window.addCustomWarmup = function(dayIndex) {
    const name = prompt("Warm-up exercise name:");
    if (!name || !name.trim()) return;
    const duration = prompt("Suggested duration or reps (e.g. 30 seconds or 8 reps):", "30 seconds");
    const day = state.program[dayIndex];
    if (!Array.isArray(day.warmup)) day.warmup = [];
    const description = prompt("Short instructions or purpose (optional):", `Perform ${name.trim().toLowerCase()} gently and with control.`);
    day.warmup.push({ name: name.trim(), duration: (duration || "As comfortable").trim(), description: (description || "Move gently and within a comfortable range.").trim() });
    saveState(); renderProgram(); showToast("Custom warm-up added.");
  };
  window.removeWarmupFromDay = function(dayIndex, warmIndex) {
    const day = state.program[dayIndex];
    if (!day || !Array.isArray(day.warmup)) return;
    day.warmup.splice(warmIndex, 1);
    saveState(); renderProgram();
  };

  normalizeAdvancedState();
  ensureFeatureStyles();
  ensureEditorFields();
  const oldRenderAll = renderAll;
  renderAll = function () {
    normalizeAdvancedState();
    oldRenderAll();
      };
})();
