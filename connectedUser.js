<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Profil — Centre de Livraison</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div id="topbarTarget"></div>

<div class="page-content">
  <div class="row g-4">
    <div class="col-lg-4">
      <div class="card text-center">
        <div class="card-body">
          <div class="avatar mx-auto mb-3" style="width:110px;height:110px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--gold-soft));color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:2.5rem;font-weight:700;" id="bigAvatar">A</div>
          <h4 id="profileName">ADMINISTRATEUR</h4>
          <p class="text-muted mb-0" id="profileRole">ADMINISTRATEUR</p>
          <hr class="my-4"/>
          <div class="d-grid gap-2 text-start small">
            <div class="d-flex justify-content-between"><span class="text-muted">Email</span><strong id="profileEmail">—</strong></div>
            <div class="d-flex justify-content-between"><span class="text-muted">Téléphone</span><strong id="profileTel">—</strong></div>
            <div class="d-flex justify-content-between"><span class="text-muted">Rôle</span><strong>ADMINISTRATEUR</strong></div>
          </div>
        </div>
      </div>
    </div>

    <div class="col-lg-8">
      <div class="card">
        <div class="card-header"><h5><i class="bi bi-pencil-square me-2"></i> Modifier mes informations</h5></div>
        <div class="card-body">
          <form id="profileForm" novalidate>
            <div class="row g-3">
              <div class="col-md-6"><label class="form-label">Nom</label><input type="text" class="form-control" id="pNom" required></div>
              <div class="col-md-6"><label class="form-label">Prénom</label><input type="text" class="form-control" id="pPrenom" required></div>
              <div class="col-md-6"><label class="form-label">Email</label><input type="email" class="form-control" id="pEmail" required></div>
              <div class="col-md-6"><label class="form-label">Téléphone</label><input type="tel" class="form-control" id="pTel"></div>
              <div class="col-md-6"><label class="form-label">Rôle</label><input type="text" class="form-control" id="pRole" readonly></div>
            </div>
            <div class="mt-4">
              <button type="submit" class="btn btn-dark rounded-pill px-5">Enregistrer les modifications</button>
            </div>
          </form>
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
  renderTopbar("Mon profil", "Administration · Gestion du compte");
  const user = getSession();
  const initials = (user.prenom[0] + user.nom[0]).toUpperCase();
  document.getElementById("bigAvatar").textContent = initials;
  document.getElementById("profileName").textContent = user.prenom + " " + user.nom;
  document.getElementById("profileRole").textContent = user.role;
  document.getElementById("profileEmail").textContent = user.email;
  document.getElementById("profileTel").textContent = user.telephone || "—";
  document.getElementById("pNom").value = user.nom;
  document.getElementById("pPrenom").value = user.prenom;
  document.getElementById("pEmail").value = user.email;
  document.getElementById("pTel").value = user.telephone || "";
  document.getElementById("pRole").value = user.role;

  document.getElementById("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    const db = getDB();
    const idx = db.users.findIndex(u => u.email === user.email);
    if (idx >= 0) {
      db.users[idx].nom = document.getElementById("pNom").value.trim().toUpperCase();
      db.users[idx].prenom = document.getElementById("pPrenom").value.trim();
      db.users[idx].email = document.getElementById("pEmail").value.trim();
      db.users[idx].telephone = document.getElementById("pTel").value.trim();
      saveDB(db);
      const updated = { ...db.users[idx] };
      delete updated.password;
      setSession(updated);
      toast("Profil mis à jour", "success");
      setTimeout(() => location.reload(), 700);
    }
  });
})();
</script>
</body>
</html>
