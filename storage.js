
(function () {
  if (!requireAuth()) return;

  const user = getSession();
  const current = (location.pathname.split("/").pop() || "dashboard.html").toLowerCase();

  const menu = [
    { href: "dashboard.html",   icon: "bi-speedometer2",     label: "Tableau de bord" },
    { href: "preparateurs.html", icon: "bi-people-fill",       label: "Préparateurs" },
    { href: "commandes.html",    icon: "bi-bag-check-fill",    label: "Commandes" },
    { href: "controles.html",    icon: "bi-clipboard2-check-fill", label: "Contrôle Qualité" },
    { href: "bonus.html",        icon: "bi-gift-fill",         label: "Bonus & Pénalités" },
    { href: "statistiques.html", icon: "bi-bar-chart-line-fill", label: "Statistiques" },
  ];
  const menu2 = [
    { href: "profil.html",       icon: "bi-person-circle",     label: "Profil" },
    { href: "parametres.html",   icon: "bi-gear-fill",         label: "Paramètres" },
  ];

  const initials = (user.prenom[0] + user.nom[0]).toUpperCase();

  const sidebarHTML = `
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <span class="brand-mark"><i class="bi bi-bag-check-fill"></i></span>
        <span>
          <span class="d-block brand-title">Livraison Repas</span>
          <span class="d-block small" style="color:var(--gold);letter-spacing:.2em;font-size:.65rem;">ESPACE ADMIN</span>
        </span>
      </div>
      <nav class="sidebar-menu scrollbar">
        <div class="menu-title">Gestion</div>
        ${menu.map(m => `
          <a href="${m.href}" class="${current === m.href ? "active" : ""}">
            <i class="bi ${m.icon}"></i><span>${m.label}</span>
          </a>`).join("")}
        <div class="menu-title">Compte</div>
        ${menu2.map(m => `
          <a href="${m.href}" class="${current === m.href ? "active" : ""}">
            <i class="bi ${m.icon}"></i><span>${m.label}</span>
          </a>`).join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="user-chip">
          <div class="avatar">${initials}</div>
          <div class="flex-grow-1">
            <strong>${escapeHtml(user.prenom + " " + user.nom)}</strong>
            <small>${escapeHtml(user.role || "Administrateur")}</small>
          </div>
          <button class="icon-btn" title="Déconnexion" onclick="logout()" style="background:transparent;border:0;color:#ccc;">
            <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>
    </aside>
  `;

  const layout = document.createElement("div");
  layout.className = "app-layout";
  layout.innerHTML = sidebarHTML + '<div class="main-content" id="mainContent"></div>';

  // Déplacer le contenu existant dans #mainContent
  document.body.insertBefore(layout, document.body.firstChild);
  const main = document.getElementById("mainContent");
  // Déplacer TOUS les enfants du body (sauf layout) vers main
  const children = Array.from(document.body.children);
  children.forEach(ch => { if (ch !== layout) main.appendChild(ch); });

  const toggleBtn = document.getElementById("sidebarToggle");
  if (toggleBtn) toggleBtn.addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

  if (localStorage.getItem("clr_theme") === "dark") document.body.classList.add("dark-mode");
})();

function renderTopbar(title, subtitle) {
  const target = document.getElementById("topbarTarget");
  if (!target) return;
  const user = getSession();
  target.innerHTML = `
    <div class="topbar">
      <div>
        <div class="breadcrumb-text">${escapeHtml(subtitle || "Administration")}</div>
        <h2>${escapeHtml(title)}</h2>
      </div>
      <div class="top-actions">
        <button class="icon-btn sidebar-toggle d-lg-none" id="sidebarToggle2" title="Menu"><i class="bi bi-list"></i></button>
        <button class="icon-btn" title="Thème" onclick="toggleTheme()"><i class="bi bi-moon-stars-fill"></i></button>
        <button class="icon-btn" title="Déconnexion" onclick="logout()"><i class="bi bi-box-arrow-right"></i></button>
        <div class="d-none d-md-flex align-items-center gap-2 ps-2 border-start">
          <div class="avatar" style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--gold-soft));color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:600;font-size:.85rem;">${(user.prenom[0]+user.nom[0]).toUpperCase()}</div>
          <div class="small lh-1">
            <div class="fw-semibold">${escapeHtml(user.prenom)}</div>
            <div class="text-muted" style="font-size:.72rem;">${escapeHtml(user.role)}</div>
          </div>
        </div>
      </div>
    </div>
  `;
  const tg = document.getElementById("sidebarToggle2");
  if (tg) tg.addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("clr_theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
}
