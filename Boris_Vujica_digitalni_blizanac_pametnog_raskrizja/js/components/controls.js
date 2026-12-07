import { DIRECTIONS, DIRECTION_NAMES } from "../models/trafficModel.js";
import { calculateGreenDuration, getWaitingEstimate } from "../modules/trafficController.js";

export function renderControls(container, state) {
  const sliders = DIRECTIONS.map(direction => `
    <div class="slider-card">
      <div class="slider-heading">
        <label for="traffic-${direction}">${DIRECTION_NAMES[direction]}</label>
        <span class="slider-value">${state.traffic[direction]} vozila</span>
      </div>
      <input id="traffic-${direction}" data-direction="${direction}" type="range" min="0" max="50" value="${state.traffic[direction]}" aria-label="Broj vozila: ${DIRECTION_NAMES[direction]}">
      <p class="helper-text">Simulirano prometno opterećenje</p>
    </div>`).join("");

  const duration = calculateGreenDuration(state.traffic, state.signal.phase, state.fault.sensorFault);
  const waiting = getWaitingEstimate(DIRECTIONS.reduce((sum, direction) => sum + state.traffic[direction], 0));

  container.innerHTML = `
    <div class="control-section button-row">
      <button class="btn btn-primary" id="start-button">${state.running ? "▶ U tijeku" : (state.hasStarted ? "▶ Nastavi" : "▶ Pokreni")}</button>
      <button class="btn btn-secondary" id="pause-button">Ⅱ Pauziraj</button>
      <button class="btn btn-secondary" id="reset-button">↻ Resetiraj</button>
    </div>
    <div class="control-section">${sliders}</div>
    <label class="fault-card">
      <input id="fault-toggle" type="checkbox" ${state.fault.sensorFault ? "checked" : ""}>
      <span><span class="fault-title">Simuliraj kvar senzora</span><span class="helper-text">Aktivira unaprijed definirani rezervni ciklus</span></span>
    </label>
    <div class="warning ${state.fault.sensorFault ? "visible" : ""}" role="alert">⚠ UPOZORENJE: Otkriven je kvar senzora. Aktiviran je rezervni ciklus.</div>
    <div class="mode-card ${state.fault.sensorFault ? "fault" : ""}">
      <div class="mode-title">${state.fault.sensorFault ? "⚠ Rezervni način rada" : "● Sustav radi normalno"}</div>
      <p class="mode-description">${state.fault.sensorFault
        ? "Koristi se fiksno trajanje zelenog svjetla od 15 sekundi."
        : "Trajanje zelenog svjetla prilagođava se broju vozila."}</p>
    </div>
    <div class="mini-stats">
      <div class="mini-stat"><span>Procijenjeno čekanje</span><strong>${waiting} s</strong></div>
      <div class="mini-stat"><span>Trajanje zelene faze</span><strong>${duration} s</strong></div>
    </div>
    <div class="log-card"><div class="log-title">Posljednje aktivnosti</div><ul class="activity-log" id="activity-log">
      ${state.logs.map(item => `<li>${item}</li>`).join("")}
    </ul></div>`;
}
