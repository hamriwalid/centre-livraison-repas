<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Préparateurs — Centre de Livraison</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div id="topbarTarget"></div>

<div class="page-content">
  <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
    <div>
      <h3 class="mb-1">Gestion des préparateurs</h3>
      <p class="text-muted mb-0">Ajoutez, modifiez ou supprimez les préparateurs de commandes.</p>
    </div>
    <div class="d-flex gap-2">
      <div class="search-bar">
        <i class="bi bi-search"></i>
        <input type="text" class="form-control" id="searchInput" placeholder="Rechercher un préparateur...">
      </div>
      <button class="btn btn-dark rounded-pill px-4" data-bs-toggle="modal" data-bs-target="#prepaModal" onclick="openAdd()">
        <i class="bi bi-plus-lg me-1"></i> Nouveau préparateur
      </button>
    </div>
  </div>

  <div class="card">
    <div class="table-wrap">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>ID</th>
            <th>Préparateur</th>
            <th>Téléphone</th>
            <th>Email</th>
            <th>Embauche</th>
            <th>Taux horaire</th>
            <th>Commandes</th>
            <th>Statut</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody id="prepaTable"></tbody>
      </table>
    </div>
    <div class="card-footer text-muted small d-flex justify-content-between" id="prepaFooter"></div>
  </div>
</div>

<!-- MODAL AJOUT / EDITION -->
<div class="modal fade" id="prepaModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-lg">
    <div class="modal-content">
      <form id="prepaForm" novalidate>
        <div class="modal-header">
          <h5 class="modal-title" id="prepaModalTitle">Nouveau préparateur</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <input type="hidden" id="prepaId">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Nom *</label>
              <input type="text" class="form-control" id="nom" required minlength="2">
              <div class="invalid-feedback">Le nom est requis (2 caractères min).</div>
            </div>
            <div class="col-md-6">
              <label class="form-label">Prénom *</label>
              <input type="text" class="form-control" id="prenom" required minlength="2">
              <div class="invalid-feedback">Le prénom est requis.</div>
            </div>
            <div class="col-md-6">
              <label class="form-label">Téléphone *</label>
              <input type="tel" class="form-control" id="telephone" required pattern="0[5-9][0-9]{8}">
              <div class="invalid-feedback">Format attendu : 0600000000</div>
            </div>
            <div class="col-md-6">
              <label class="form-label">Email *</label>
              <input type="email" class="form-control" id="email" required>
              <div class="invalid-feedback">Email invalide.</div>
            </div>
            <div class="col-md-6">
              <label class="form-label">Date d'embauche *</label>
              <input type="date" class="form-control" id="dateEmbauche" required>
              <div class="invalid-feedback">Date requise.</div>
            </div>
            <div class="col-md-6">
              <label class="form-label">Taux horaire initial (DH) *</label>
              <input type="number" step="0.01" min="1" class="form-control" id="tauxHoraireInitial" required>
              <div class="invalid-feedback">Valeur positive requise.</div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline-secondary rounded-pill" data-bs-dismiss="modal">Annuler</button>
          <button type="submit" class="btn btn-dark rounded-pill px-4">Enregistrer</button>
        </div>
      </form>
    </div>
  </div>
</div>

<!-- MODAL CONFIRM SUPPRESSION -->
<div class="modal fade" id="confirmModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-sm modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-body text-center py-4">
        <div style="font-size:2.5rem;color:var(--danger);"><i class="bi bi-exclamation-triangle-fill"></i></div>
        <h5 class="mt-3">Confirmer la suppression ?</h5>
        <p class="text-muted small">Cette action est irréversible.</p>
        <div class="d-flex gap-2 justify-content-center mt-3">
          <button class="btn btn-outline-secondary rounded-pill" data-bs-dismiss="modal">Annuler</button>
          <button class="btn btn-danger rounded-pill" id="confirmDeleteBtn">Supprimer</button>
        </div>
      </div>
    </div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="../scripts/storage.js"></script>
<script src="../scripts/connectedUser.js"></script>
<script src="../scripts/preparateurs.js"></script>
</body>
</html>
