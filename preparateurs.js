
(function () {
  renderTopbar("Bonus & Pénalités", "Administration · Rémunération & performance");

  const db = getDB();
  const tableEl = document.getElementById("bonusTable");

  const rows = db.preparateurs.map(p => ({ ...p, stats: getStatsPreparateur(p.id, db) }));

  let totalBonus = 0, totalPen = 0, eligibleCount = 0, sumTaux = 0, countTaux = 0;
  rows.forEach(r => {
    totalBonus += r.stats.bonus;
    totalPen += r.stats.penalite;
    if (r.stats.eligibleBonus) eligibleCount++;
    if (r.stats.controles > 0 || r.stats.commandes > 0) { sumTaux += r.stats.tauxErreur; countTaux++; }
  });
  const avgTaux = countTaux ? +(sumTaux / countTaux).toFixed(2) : 0;

  document.getElementById("sumEligible").textContent = eligibleCount;
  document.getElementById("sumBonus").textContent = totalBonus.toFixed(2) + " DH";
  document.getElementById("sumPen").textContent = totalPen + " DH";
  document.getElementById("sumTaux").textContent = avgTaux + "%";

  if (rows.length === 0) {
    tableEl.innerHTML = `<tr><td colspan="10"><div class="empty-state"><i class="bi bi-inbox"></i><h5>Aucun préparateur</h5></div></td></tr>`;
    return;
  }

  tableEl.innerHTML = rows.map(r => {
    const s = r.stats;
    const initials = (r.prenom[0] + r.nom[0]).toUpperCase();
    const badgeClass = s.eligibleBonus ? "badge-conforme" : (s.tauxErreur > 0 ? "badge-non-conforme" : "badge-gold");
    const statutLabel = s.eligibleBonus ? "Bonus +15% attribué"
                      : s.tauxErreur === 0 && s.commandes > 0 ? "Zéro erreur"
                      : "En cours";
    return `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-2">
            <span class="avatar-sm">${initials}</span>
            <div>
              <div class="fw-semibold">${escapeHtml(r.prenom + " " + r.nom)}</div>
              <div class="small text-muted">${r.id}</div>
            </div>
          </div>
        </td>
        <td class="text-center"><strong>${s.commandes}</strong></td>
        <td class="text-center">${s.controles}</td>
        <td class="text-center">${s.erreurs}</td>
        <td class="text-center"><strong class="${s.tauxErreur > 0 ? "text-danger" : "text-success"}">${s.tauxErreur}%</strong></td>
        <td class="text-end text-danger fw-semibold">${s.penalite ? "- " + s.penalite + " DH" : "—"}</td>
        <td class="text-end">${formatMoney(s.tauxHoraire)}</td>
        <td class="text-end text-success fw-semibold">${s.bonus ? "+ " + formatMoney(s.bonus) : "—"}</td>
        <td class="text-end"><strong>${formatMoney(s.salaireHoraireFinal)}</strong></td>
        <td class="text-center"><span class="badge ${badgeClass}">${statutLabel}</span></td>
      </tr>
    `;
  }).join("");
})();
