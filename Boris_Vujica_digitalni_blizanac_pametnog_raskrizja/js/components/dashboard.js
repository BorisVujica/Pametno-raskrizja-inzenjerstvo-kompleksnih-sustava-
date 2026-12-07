import { getTotalVehicles } from "../models/trafficModel.js";

export function renderDashboard(container, state) {
  const total = getTotalVehicles(state.traffic);
  const phaseName = state.signal.phase === "north-south" ? "Sjever – Jug" : "Istok – Zapad";
  const mode = state.fault.sensorFault ? "Rezervni ciklus" : "Adaptivni rad";

  container.innerHTML = `
    <div class="stats-grid">
      <article class="stat-card"><span class="stat-label">Ukupno vozila</span><strong class="stat-value">${total}</strong><span class="stat-detail">U sva četiri smjera</span></article>
      <article class="stat-card"><span class="stat-label">Aktivna faza</span><strong class="stat-value">${phaseName}</strong><span class="stat-detail">Trenutačni prioritet</span></article>
      <article class="stat-card"><span class="stat-label">Preostalo vrijeme</span><strong class="stat-value">${state.signal.remainingSeconds} s</strong><span class="stat-detail">Do promjene faze</span></article>
      <article class="stat-card"><span class="stat-label">Način rada</span><strong class="stat-value">${mode}</strong><span class="stat-detail">${state.fault.sensorFault ? "Senzor u kvaru" : "Prema prometnom opterećenju"}</span></article>
    </div>`;
}
