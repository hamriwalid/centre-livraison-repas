
(function () {
  renderTopbar("Commandes", "Administration · Suivi des commandes");

  const tableEl = document.getElementById("cmdTable");
  const footerEl = document.getElementById("cmdFooter");
  const searchEl = document.getElementById("searchInput");
  const filterStatut = document.getElementById("filterStatut");
  const filterPrepa = document.getElementById("filterPrepa");
  let pendingDelete = null;

  function populatePrepaSelects() {
    const db = getDB();
    const options = db.preparateurs.map(p => `<option value="${p.id}">${escapeHtml(p.prenom + " " + p.nom)} (${p.id})</option>`).join("");
    document.getElementById("cmdPreparateur").innerHTML = `<option value="" disabled selected>Choisir un préparateur...</option>${options}`;
    filterPrepa.innerHTML = `<option value="">Tous les préparateurs</option>` + options;
  }

  function render() {
    const db = getDB();
    const q = (searchEl.value || "").toLowerCase().trim();
    const st = filterStatut.value;
    const pr = filterPrepa.value;

    const filtered = db.commandes.filter(c =>
      (!q || c.idCommande.toLowerCase().includes(q) || c.preparateurId.toLowerCase().includes(q))
      && (!st || c.statut === st)
      && (!pr || c.preparateurId === pr)
    );

    if (filtered.length === 0) {
      tableEl.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="bi bi-inbox"></i><h5>Aucune commande</h5><p>Modifiez vos filtres ou ajoutez une commande.</p></div></td></tr>`;
    } else {
      tableEl.innerHTML = filtered.slice(0, 50).map(c => {
        const p = db.preparateurs.find(x => x.id === c.preparateurId);
        const initials = p ? (p.prenom[0] + p.nom[0]).toUpperCase() : "?";
        const badgeClass = c.statut === "En attente" ? "badge-status-attente"
                          : c.statut === "En préparation" ? "badge-status-preparation"
                          : "badge-status-terminee";
        return `
          <tr>
            <td><strong>${c.idCommande}</strong></td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <span class="avatar-sm">${initials}</span>
                <div>
                  <div class="fw-semibold">${escapeHtml(p ? p.prenom + " " + p.nom : "—")}</div>
                  <div class="small text-muted">${c.preparateurId}</div>
                </div>
              </div>
            </td>
            <td>${c.nbArticles}</td>
            <td>${formatDate(c.date)}</td>
            <td><span class="badge ${badgeClass}">${c.statut}</span></td>
            <td class="text-end">
              <button class="icon-btn" title="Modifier" onclick="openEditCmd('${c.idCommande}')"><i class="bi bi-pencil-fill"></i></button>
              <button class="icon-btn" title="Supprimer" onclick="askDeleteCmd('${c.idCommande}')" style="color:var(--danger);"><i class="bi bi-trash-fill"></i></button>
            </td>
          </tr>
        `;
      }).join("");
    }

    footerEl.innerHTML = `<span>Affichage : <strong>${filtered.length}</strong> commande(s)</span><span>Base : ${db.commandes.length} commandes</span>`;
  }

  window.openAddCmd = function () {
    document.getElementById("cmdModalTitle").textContent = "Nouvelle commande";
    document.getElementById("cmdForm").reset();
    document.getElementById("cmdForm").classList.remove("was-validated");
    document.getElementById("cmdId").value = "";
    document.getElementById("cmdDate").value = new Date().toISOString().slice(0, 10);
  };
  window.openEditCmd = function (id) {
    const db = getDB();
    const c = db.commandes.find(x => x.idCommande === id);
    if (!c) return;
    document.getElementById("cmdModalTitle").textContent = "Modifier la commande " + id;
    document.getElementById("cmdId").value = c.idCommande;
    document.getElementById("cmdPreparateur").value = c.preparateurId;
    document.getElementById("cmdArticles").value = c.nbArticles;
    document.getElementById("cmdDate").value = c.date;
    document.getElementById("cmdStatut").value = c.statut;
    document.getElementById("cmdForm").classList.remove("was-validated");
    new bootstrap.Modal(document.getElementById("cmdModal")).show();
  };
  window.askDeleteCmd = function (id) {
    pendingDelete = id;
    new bootstrap.Modal(document.getElementById("confirmModal")).show();
  };

  document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    if (!pendingDelete) return;
    const db = getDB();
    db.commandes = db.commandes.filter(c => c.idCommande !== pendingDelete);
    saveDB(db);
    pendingDelete = null;
    bootstrap.Modal.getInstance(document.getElementById("confirmModal")).hide();
    toast("Commande supprimée", "success");
    render();
  });

  document.getElementById("cmdForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }

    const id = document.getElementById("cmdId").value;
    const data = {
      preparateurId: document.getElementById("cmdPreparateur").value,
      nbArticles: parseInt(document.getElementById("cmdArticles").value),
      date: document.getElementById("cmdDate").value,
      statut: document.getElementById("cmdStatut").value
    };

    const db = getDB();
    if (id) {
      const idx = db.commandes.findIndex(c => c.idCommande === id);
      if (idx >= 0) db.commandes[idx] = { ...db.commandes[idx], ...data };
      toast("Commande modifiée", "success");
    } else {
      const newId = "C" + String(db.commandes.length + 1).padStart(4, "0");
      db.commandes.unshift({ idCommande: newId, ...data });
      toast("Commande ajoutée", "success");
    }
    saveDB(db);
    bootstrap.Modal.getInstance(document.getElementById("cmdModal")).hide();
    render();
  });

  searchEl.addEventListener("input", render);
  filterStatut.addEventListener("change", render);
  filterPrepa.addEventListener("change", render);

  populatePrepaSelects();
  render();
})();
