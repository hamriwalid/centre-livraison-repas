<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Statistiques — Centre de Livraison</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>

<div id="topbarTarget"></div>

<div class="page-content">
  <div class="row g-4 mb-4">
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Commandes par préparateur</h5>
        <p class="sub">Volume de production individuel</p>
        <div class="chart-canvas-wrap"><canvas id="chartCmdPrepa"></canvas></div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Erreurs par préparateur</h5>
        <p class="sub">Nombre d'erreurs détectées en contrôle qualité</p>
        <div class="chart-canvas-wrap"><canvas id="chartErrPrepa"></canvas></div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Répartition des statuts</h5>
        <p class="sub">Vue circulaire des commandes</p>
        <div class="chart-canvas-wrap"><canvas id="chartPieStatut"></canvas></div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="chart-box">
        <h5>Productivité mensuelle</h5>
        <p class="sub">Évolution du nombre de commandes traitées</p>
        <div class="chart-canvas-wrap"><canvas id="chartLineProd"></canvas></div>
      </div>
    </div>
    <div class="col-12">
      <div class="chart-box">
        <h5>Taux d'erreur par préparateur (%)</h5>
        <p class="sub">Performance qualité — plus la barre est basse, mieux c'est</p>
        <div class="chart-canvas-wrap" style="height:340px;"><canvas id="chartTauxErreur"></canvas></div>
      </div>
    </div>
  </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<script src="../scripts/storage.js"></script>
<script src="../scripts/connectedUser.js"></script>
<script src="../scripts/statistiques.js"></script>
</body>
</html>
