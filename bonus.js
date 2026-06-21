<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Paramètres — Centre de Livraison</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div id="topbarTarget"></div>

<div class="page-content">
  <div class="row g-4">
    <div class="col-lg-6">
      <div class="card">
        <div class="card-header"><h5><i class="bi bi-lock-fill me-2"></i> Changer le mot de passe</h5></div>
        <div class="card-body">
          <form id="pwdForm" novalidate>
            <div class="mb-3">
              <label class="form-label">Mot de passe actuel</label>
              <input type="password" class="form-control" id="oldPwd" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Nouveau mot de passe</label>
              <input type="password" class="form-control" id="newPwd" required minlength="4">
              <small class="text-muted">4 caractères minimum.</small>
            </div>
            <div class="mb-3">
              <label class="form-label">Confirmer le nouveau mot de passe</label>
              <input type="password" class="form-control" id="newPwd2" required minlength="4">
            </div>
            <div class="alert alert-danger d-none small" id="pwdError"></div>
            <button type="submit" class="btn btn-dark rounded-pill px-5">Mettre à jour le mot de passe</button>
          </form>
        </div>
      </div>
    </div>

    <div class="col-lg-6">
      <div class="card">
        <div class="card-header"><h5><i class="bi bi-palette-fill me-2"></i> Apparence</h5></div>
        <div class="card-body">
          <p class="text-muted small mb-3">Choisissez le thème d'affichage de l'interface.</p>
          <div class="row g-3">
            <div class="col-6">
              <div class="theme-option p-3 rounded-3 border cursor-pointer text-center" data-theme="light">
                <div class="rounded mb-2" style="height:90px;background:linear-gradient(135deg,#fff,#f8f8f8);border:1px solid #e5e7eb;"></div>
                <div class="d-flex align-items-center justify-content-center gap-2"><i class="bi bi-sun-fill"></i> <strong>Mode clair</strong></div>
              </div>
            </div>
            <div class="col-6">
              <div class="theme-option p-3 rounded-3 border cursor-pointer text-center" data-theme="dark">
                <div class="rounded mb-2" style="height:90px;background:linear-gradient(135deg,#0D0D0D,#222);border:1px solid #333;"></div>
                <div class="d-flex align-items-center justify-content-center gap-2"><i class="bi bi-moon-stars-fill"></i> <strong>Mode sombre</strong></div>
              </div>
            </div>
          </div>
          <hr class="my-4"/>
          <h6 class="mb-2"><i class="bi bi-database-fill me-2"></i> Base de données</h6>
          <p class="text-muted small mb-3">Réinitialiser toutes les données avec un jeu de démonstration.</p>
          <button class="btn btn-outline-danger rounded-pill px-4" id="resetBtn"><i class="bi bi-arrow-counterclockwise me-1"></i> Réinitialiser la base</button>
        </div>
      </div>
    </div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="../scripts/storage.js"></script>
<script src="../scripts/connectedUser.js"></script>
<script>
(function(){
  renderTopbar("Paramètres", "Administration · Préférences & sécurité");

  function applyTheme(t){
    if (t === "dark") document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
    localStorage.setItem("clr_theme", t);
    document.querySelectorAll(".theme-option").forEach(o => {
      o.style.borderColor = o.dataset.theme === t ? "var(--gold)" : "var(--border)";
      o.style.boxShadow = o.dataset.theme === t ? "0 0 0 3px rgba(184,155,114,.15)" : "none";
    });
  }
  const current = localStorage.getItem("clr_theme") || "light";
  applyTheme(current);
  document.querySelectorAll(".theme-option").forEach(o => o.addEventListener("click", () => applyTheme(o.dataset.theme)));

  document.getElementById("pwdForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    const errEl = document.getElementById("pwdError");
    errEl.classList.add("d-none");
    const oldP = document.getElementById("oldPwd").value;
    const newP = document.getElementById("newPwd").value;
    const newP2 = document.getElementById("newPwd2").value;
    const user = getSession();
    const db = getDB();
    const idx = db.users.findIndex(u => u.email === user.email);
    if (idx < 0 || db.users[idx].password !== oldP) {
      errEl.textContent = "Mot de passe actuel incorrect.";
      errEl.classList.remove("d-none"); return;
    }
    if (newP !== newP2) {
      errEl.textContent = "Les deux nouveaux mots de passe ne correspondent pas.";
      errEl.classList.remove("d-none"); return;
    }
    db.users[idx].password = newP;
    saveDB(db);
    form.reset();
    toast("Mot de passe modifié avec succès", "success");
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser TOUTES les données ?")) {
      resetDB();
      toast("Base de données réinitialisée", "success");
      setTimeout(() => location.reload(), 700);
    }
  });
})();
</script>
</body>
</html>
