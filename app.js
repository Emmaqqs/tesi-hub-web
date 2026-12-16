const demoResources = [
  {
    id: "r-01",
    title: "Guía de pruebas de software",
    type: "documento",
    fileType: "PDF",
    subject: "Ingeniería de software",
    description: "Conceptos esenciales, tipos de prueba y ejemplos para comenzar a validar un proyecto.",
    author: "Autor de ejemplo 1",
    initials: "ML",
    avatar: "avatar-purple",
    date: "2026-09-10",
    relative: "Hace 18 min",
    saves: 24,
    views: 86,
  },
  {
    id: "r-02",
    title: "Metodologías ágiles: resumen visual",
    type: "presentacion",
    fileType: "PPT",
    subject: "Ingeniería de software",
    description: "Diferencias entre Scrum, Kanban y enfoques híbridos explicadas en una presentación breve.",
    author: "Autor de ejemplo 2",
    initials: "DT",
    avatar: "avatar-teal",
    date: "2026-09-09",
    relative: "Ayer",
    saves: 31,
    views: 112,
  },
  {
    id: "r-03",
    title: "Investigación: hábitos de estudio",
    type: "investigacion",
    fileType: "PDF",
    subject: "Investigación",
    description: "Resultados y conclusiones de una encuesta aplicada a estudiantes de nivel superior.",
    author: "Autor de ejemplo 3",
    initials: "SM",
    avatar: "avatar-pink",
    date: "2026-09-08",
    relative: "Hace 2 días",
    saves: 17,
    views: 54,
  },
  {
    id: "r-04",
    title: "Fundamentos de bases de datos",
    type: "documento",
    fileType: "DOC",
    subject: "Programación",
    description: "Apuntes sobre modelos relacional y entidad-relación, con ejercicios para repasar.",
    author: "Autor de ejemplo 4",
    initials: "JD",
    avatar: "avatar-teal",
    date: "2026-09-07",
    relative: "Hace 3 días",
    saves: 12,
    views: 48,
    own: true,
  },
  {
    id: "r-05",
    title: "Material de lectoescritura inicial",
    type: "documento",
    fileType: "PDF",
    subject: "Material didáctico",
    description: "Fichas imprimibles y actividades para reforzar lectura y escritura en primeros grados.",
    author: "Autor de ejemplo 5",
    initials: "AS",
    avatar: "avatar-pink",
    date: "2026-09-06",
    relative: "Hace 4 días",
    saves: 42,
    views: 138,
  },
  {
    id: "r-06",
    title: "Álgebra: problemas resueltos",
    type: "documento",
    fileType: "DOC",
    subject: "Matemáticas",
    description: "Colección de problemas resueltos paso a paso para practicar antes del examen.",
    author: "Autor de ejemplo 6",
    initials: "LH",
    avatar: "avatar-orange",
    date: "2026-09-04",
    relative: "Hace 6 días",
    saves: 27,
    views: 98,
  },
  {
    id: "r-07",
    title: "Presentación: cómo investigar mejor",
    type: "presentacion",
    fileType: "PPT",
    subject: "Investigación",
    description: "Pasos para formular preguntas, encontrar fuentes confiables y presentar resultados.",
    author: "Autor de ejemplo 7",
    initials: "CR",
    avatar: "avatar-orange",
    date: "2026-09-03",
    relative: "Hace 1 semana",
    saves: 21,
    views: 72,
  },
  {
    id: "r-08",
    title: "Diseño de actividades colaborativas",
    type: "investigacion",
    fileType: "PDF",
    subject: "Material didáctico",
    description: "Ideas para convertir una clase tradicional en una experiencia participativa.",
    author: "Autor de ejemplo 8",
    initials: "EG",
    avatar: "avatar-purple",
    date: "2026-09-01",
    relative: "Hace 1 semana",
    saves: 36,
    views: 119,
  },
];

const typeLabels = { documento: "Documento", presentacion: "Presentación", investigacion: "Investigación" };
const fileClass = { PDF: "file-pdf", PPT: "file-ppt", DOC: "file-doc" };
const fileIcon = { PDF: "▧", PPT: "▥", DOC: "▤" };
const avatarClasses = ["avatar-teal", "avatar-purple", "avatar-orange", "avatar-pink"];

let currentFilter = "todos";
let currentView = "todos";
let query = "";
let sortMode = "recent";
let toastTimer;

function getSavedResources() {
  try {
    return JSON.parse(localStorage.getItem("tesi-hub-resources") || "[]");
  } catch {
    return [];
  }
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("tesi-hub-favorites") || "[]");
  } catch {
    return [];
  }
}

function setFavorites(favorites) {
  localStorage.setItem("tesi-hub-favorites", JSON.stringify(favorites));
}

function getResources() {
  return [...demoResources, ...getSavedResources()];
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" })[character]);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${date}T12:00:00`));
}

function getFilteredResources() {
  let result = getResources().filter((resource) => {
    const matchesQuery = !query || [resource.title, resource.subject, resource.author, resource.description].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesType = currentFilter === "todos" || resource.type === currentFilter;
    const matchesView = currentView === "todos" || (currentView === "mis-recursos" && resource.own) || (currentView === "favoritos" && getFavorites().includes(resource.id));
    return matchesQuery && matchesType && matchesView;
  });

  if (sortMode === "popular") result.sort((a, b) => b.saves - a.saves);
  if (sortMode === "title") result.sort((a, b) => a.title.localeCompare(b.title, "es"));
  if (sortMode === "recent") result.sort((a, b) => b.date.localeCompare(a.date));
  return result;
}

function resourceCard(resource) {
  const favorites = getFavorites();
  const isSaved = favorites.includes(resource.id);
  const safeType = typeLabels[resource.type] || "Recurso";
  const safeFileType = resource.fileType || "PDF";
  return `
    <article class="resource-card" data-open-id="${escapeHtml(resource.id)}" tabindex="0" aria-label="Abrir ${escapeHtml(resource.title)}">
      <div class="resource-card-top">
        <span class="file-type"><span class="file-type-icon ${fileClass[safeFileType] || "file-doc"}" aria-hidden="true">${fileIcon[safeFileType] || "▤"}</span>${safeType}</span>
        <button class="save-button ${isSaved ? "is-saved" : ""}" type="button" data-save-id="${escapeHtml(resource.id)}" aria-label="${isSaved ? "Quitar de favoritos" : "Guardar en favoritos"}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
      </div>
      <h3>${escapeHtml(resource.title)}</h3>
      <p class="resource-card-description">${escapeHtml(resource.description)}</p>
      <span class="card-subject">${escapeHtml(resource.subject)}</span>
      <div class="resource-card-footer">
        <div class="avatar ${resource.avatar || avatarClasses[0]}" aria-hidden="true">${escapeHtml(resource.initials || "TH")}</div>
        <div class="resource-author"><strong>${escapeHtml(resource.author)}</strong><span>${escapeHtml(resource.relative || formatDate(resource.date))}</span></div>
        <div class="resource-stats"><span aria-label="guardados">♥ ${resource.saves}</span><span aria-label="vistas">◉ ${resource.views}</span></div>
      </div>
    </article>`;
}

function renderResources() {
  const grid = document.getElementById("resourceGrid");
  const emptyState = document.getElementById("emptyState");
  const resources = getFilteredResources();
  grid.innerHTML = resources.map(resourceCard).join("");
  emptyState.hidden = resources.length > 0;
  grid.hidden = resources.length === 0;
  updateMetrics();
}

function updateMetrics() {
  const resources = getResources();
  const favorites = getFavorites();
  const userCreated = resources.filter((resource) => resource.own).length;
  document.getElementById("resourceCount").textContent = String(16 + resources.length);
  document.getElementById("myResourceCount").textContent = String(3 + userCreated - 1);
  document.getElementById("favoriteCount").textContent = String(6 + favorites.length);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function setActiveView(view) {
  currentView = view;
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("is-active", item.dataset.view === view));
  renderResources();
}

function setActiveFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab.dataset.filter === filter;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderResources();
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const focusTarget = modal.querySelector("input, button, select, textarea");
  if (focusTarget) window.setTimeout(() => focusTarget.focus(), 10);
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
  if (document.querySelectorAll(".modal-backdrop:not([hidden])").length === 0) document.body.style.overflow = "";
}

function openDetails(id) {
  const resource = getResources().find((item) => item.id === id);
  if (!resource) return;
  const favorites = getFavorites();
  const isSaved = favorites.includes(resource.id);
  const content = document.getElementById("detailContent");
  content.innerHTML = `
    <div class="detail-header">
      <span class="file-type-icon ${fileClass[resource.fileType] || "file-doc"}" aria-hidden="true">${fileIcon[resource.fileType] || "▤"}</span>
      <div><p class="eyebrow">${escapeHtml(typeLabels[resource.type] || "RECURSO")}</p><h2 id="detailTitle">${escapeHtml(resource.title)}</h2><p>${escapeHtml(resource.subject)} · ${escapeHtml(resource.author)}</p></div>
    </div>
    <p class="detail-description">${escapeHtml(resource.description)}</p>
    <div class="detail-meta"><div class="detail-meta-item"><span>Publicado</span><strong>${escapeHtml(resource.relative || formatDate(resource.date))}</strong></div><div class="detail-meta-item"><span>Formato</span><strong>${escapeHtml(resource.fileType || "PDF")}</strong></div><div class="detail-meta-item"><span>Guardados</span><strong>♥ ${resource.saves} personas</strong></div><div class="detail-meta-item"><span>Visitas</span><strong>◉ ${resource.views} consultas</strong></div></div>
    <div class="detail-actions"><button class="secondary-button" type="button" data-detail-save="${escapeHtml(resource.id)}">${isSaved ? "♥ Guardado" : "♡ Guardar en favoritos"}</button><button class="primary-button" type="button" data-detail-download="${escapeHtml(resource.id)}">Abrir recurso <span aria-hidden="true">↗</span></button></div>`;
  openModal("detailModal");
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
  setFavorites(next);
  renderResources();
  showToast(next.includes(id) ? "Recurso guardado en tus favoritos." : "Recurso retirado de tus favoritos.");
}

function handleUpload(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const title = String(formData.get("title") || "").trim();
  const subject = String(formData.get("subject") || "");
  const type = String(formData.get("type") || "documento");
  const description = String(formData.get("description") || "").trim();
  const file = formData.get("file");
  const fileType = file && file.name ? (file.name.split(".").pop() || "PDF").toUpperCase() : "PDF";
  const saved = getSavedResources();
  saved.push({ id: `local-${Date.now()}`, title, type, fileType, subject, description, author: "Autor de ejemplo 4", initials: "JD", avatar: "avatar-teal", date: new Date().toISOString().slice(0, 10), relative: "Justo ahora", saves: 0, views: 0, own: true });
  localStorage.setItem("tesi-hub-resources", JSON.stringify(saved));
  event.target.reset();
  document.getElementById("fileName").textContent = "Ningún archivo seleccionado";
  closeModal("uploadModal");
  setActiveView("todos");
  showToast("Tu recurso quedó guardado en el prototipo de TESI Hub.");
}

document.addEventListener("DOMContentLoaded", () => {
  renderResources();

  document.querySelectorAll(".nav-item").forEach((item) => item.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveView(item.dataset.view || "todos");
    document.getElementById("recursos").scrollIntoView({ behavior: "smooth" });
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("mobileMenuButton").setAttribute("aria-expanded", "false");
  }));

  document.querySelectorAll(".filter-tab").forEach((tab) => tab.addEventListener("click", () => setActiveFilter(tab.dataset.filter)));
  document.getElementById("searchInput").addEventListener("input", (event) => { query = event.target.value.trim(); renderResources(); });
  document.getElementById("sortSelect").addEventListener("change", (event) => { sortMode = event.target.value; renderResources(); });
  document.getElementById("clearSearchButton").addEventListener("click", () => { query = ""; document.getElementById("searchInput").value = ""; setActiveFilter("todos"); setActiveView("todos"); });

  document.getElementById("resourceGrid").addEventListener("click", (event) => {
    const saveButton = event.target.closest("[data-save-id]");
    if (saveButton) { event.stopPropagation(); toggleFavorite(saveButton.dataset.saveId); return; }
    const card = event.target.closest("[data-open-id]");
    if (card) openDetails(card.dataset.openId);
  });
  document.getElementById("resourceGrid").addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && event.target.closest("[data-open-id]")) { event.preventDefault(); openDetails(event.target.closest("[data-open-id]").dataset.openId); } });

  ["openUploadButton", "stepUploadButton"].forEach((id) => document.getElementById(id).addEventListener("click", () => openModal("uploadModal")));
  document.getElementById("closeUploadButton").addEventListener("click", () => closeModal("uploadModal"));
  document.getElementById("cancelUploadButton").addEventListener("click", () => closeModal("uploadModal"));
  document.getElementById("closeDetailButton").addEventListener("click", () => closeModal("detailModal"));
  document.getElementById("uploadForm").addEventListener("submit", handleUpload);
  document.querySelector(".file-drop").addEventListener("click", (event) => { if (event.target.tagName !== "INPUT") document.querySelector(".file-drop input").click(); });
  document.querySelector(".file-drop input").addEventListener("change", (event) => { document.getElementById("fileName").textContent = event.target.files[0]?.name || "Ningún archivo seleccionado"; });
  document.getElementById("detailContent").addEventListener("click", (event) => {
    const saveButton = event.target.closest("[data-detail-save]");
    if (saveButton) { toggleFavorite(saveButton.dataset.detailSave); openDetails(saveButton.dataset.detailSave); return; }
    if (event.target.closest("[data-detail-download]")) showToast("En la siguiente versión este botón abrirá el archivo almacenado.");
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(backdrop.id); }));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((modal) => closeModal(modal.id)); });

  document.getElementById("mobileMenuButton").addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    const isOpen = sidebar.classList.toggle("is-open");
    document.getElementById("mobileMenuButton").setAttribute("aria-expanded", String(isOpen));
  });
  document.getElementById("newCollectionButton").addEventListener("click", () => showToast("Las colecciones personalizadas estarán disponibles en la siguiente versión."));
  document.querySelectorAll(".collection-item").forEach((item) => item.addEventListener("click", () => { query = item.dataset.collection; document.getElementById("searchInput").value = query; currentView = "todos"; renderResources(); document.getElementById("recursos").scrollIntoView({ behavior: "smooth" }); showToast(`Mostrando recursos de ${item.dataset.collection}.`); }));
  document.getElementById("showAllActivityButton").addEventListener("click", () => showToast("La actividad completa estará disponible en la siguiente versión."));
});
