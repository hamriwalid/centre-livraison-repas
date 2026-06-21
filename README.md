<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Tableau de bord — Centre de Livraison</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div id="topbarTarget"></div>

<div class="page-content">
  <div class="row g-4 mb-4" id="statCards"></div>

  <div class="row g-4 mb-4">
    <div class="col-lg-8">
      <div class="chart-box">
        <h5>Productivité mensuelle</h5>
        <p class="sub">Commandes préparées et erreurs détectées</p>
        <div class="chart-canvas-wrap"><canvas id="chartProductivite"></canvas></div>
      </div>
    </div>
    <div class="col-lg-4">
      <div class="chart-box">
        <h5>Répartition des statuts</h5>
        <p class="sub">Vue d'ensemble des commandes</p>
        <div class="chart-canvas-wrap"><canvas id="chartStatuts"></canvas></div>
      </div>
    </div>
  </div>

  <div class="row g-4 mb-4">
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Top 5 préparateurs (commandes)</h5>
        <p class="sub">Les plus productifs du mois</p>
        <div class="chart-canvas-wrap"><canvas id="chartTopPrepa"></canvas></div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Taux d'erreur par préparateur</h5>
        <p class="sub">Contrôles qualité analysés</p>
        <div class="chart-canvas-wrap"><canvas id="chartErreurs"></canvas></div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5><i class="bi bi-clock-history me-2 text-gold"></i> Dernières commandes</h5>
      <a href="commandes.html" class="btn btn-sm btn-outline-dark rounded-pill">Voir tout <i class="bi bi-arrow-right ms-1"></i></a>
    </div>
    <div class="table-wrap">
      <table class="table table-hover align-middle">
        <thead>
          <tr>
            <th>Commande</th>
            <th>Préparateur</th>
            <th>Articles</th>
            <th>Date</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody id="lastOrders"></tbody>
      </table>
    </div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<script src="../scripts/storage.js"></script>
<script src="../scripts/connectedUser.js"></script>
<script src="../scripts/dashboard.js"></script>
</body>
</html>
