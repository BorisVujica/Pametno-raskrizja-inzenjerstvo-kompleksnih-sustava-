import { getSignalColors } from "../models/signalModel.js";
import { DIRECTION_NAMES } from "../models/trafficModel.js";

const DIRECTIONS = ["north", "south", "east", "west"];

function renderTrafficLight(direction, color) {
  const vertical = direction === "north" || direction === "south" ? "vertical" : "";
  return `
    <div class="traffic-light ${direction} ${vertical}" aria-label="Semafor ${DIRECTION_NAMES[direction]}">
      <span class="lamp red ${color === "red" ? "active" : ""}"></span>
      <span class="lamp yellow ${color === "yellow" ? "active" : ""}"></span>
      <span class="lamp green ${color === "green" ? "active" : ""}"></span>
    </div>`;
}

export function renderIntersection(container, state) {
  const colors = getSignalColors(state.signal);
  const lights = DIRECTIONS.map(direction => renderTrafficLight(direction, colors[direction])).join("");
  const vehicles = DIRECTIONS.map(direction => `
    <div class="vehicle-count ${direction}">🚗 ${state.traffic[direction]}</div>
  `).join("");

  container.innerHTML = `
    <div class="intersection-stage">
      <div class="intersection" role="img" aria-label="Shematski prikaz četverokrakog raskrižja">
        <div class="road-markings"></div>
        <span class="direction-label north">SJEVER</span>
        <span class="direction-label south">JUG</span>
        <span class="direction-label east">ISTOK</span>
        <span class="direction-label west">ZAPAD</span>
        <div class="intersection-center">PAMETNO<br>RASKRIŽJE</div>
        ${lights}
        ${vehicles}
      </div>
    </div>`;
}

export function renderPhaseInfo(container, state) {
  const phaseName = state.signal.phase === "north-south" ? "Sjever – Jug" : "Istok – Zapad";
  const stageName = state.signal.stage === "green" ? "ZELENO" : "ŽUTO";
  const description = state.signal.stage === "green"
    ? `Promet prolazi u smjerovima ${state.signal.phase === "north-south" ? "sjever–jug." : "istok–zapad."}`
    : "Prijelazna žuta faza prije promjene smjera.";
  const progress = Math.max(0, Math.min(100,
    100 * (1 - state.signal.remainingSeconds / Math.max(1, state.signal.stageDuration))
  ));

  container.innerHTML = `
    <div class="phase-card">
      <div class="phase-row">
        <div><div class="phase-kicker">TRENUTAČNA FAZA</div><div class="phase-name">${phaseName}: ${stageName}</div></div>
        <div class="countdown">${state.signal.remainingSeconds}</div>
      </div>
      <p class="phase-description">${description}</p>
      <div class="progress-track"><div class="progress-bar" style="width:${progress}%"></div></div>
    </div>`;
}
