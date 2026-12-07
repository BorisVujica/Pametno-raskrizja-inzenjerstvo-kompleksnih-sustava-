import { createInitialTraffic, setVehicleCount, simulateVehicleFlow, DIRECTIONS, getTotalVehicles } from "./models/trafficModel.js";
import { createInitialSignalState, getSignalColors, hasConflictingGreenLights, PHASES } from "./models/signalModel.js";
import { createFaultState, setSensorFault } from "./modules/faultSimulator.js";
import { calculateGreenDuration } from "./modules/trafficController.js";
import { renderDashboard } from "./components/dashboard.js";
import { renderIntersection, renderPhaseInfo } from "./components/intersection.js";
import { renderControls } from "./components/controls.js";

const elements = {
  dashboard: document.querySelector("#dashboard"),
  intersection: document.querySelector("#intersection"),
  phaseInfo: document.querySelector("#phase-info"),
  controls: document.querySelector("#controls")
};

const state = {
  traffic: createInitialTraffic(),
  signal: createInitialSignalState(),
  fault: createFaultState(),
  running: false,
  hasStarted: false,
  timerId: null,
  logs: ["Simulacija je spremna."]
};

function addLog(message) {
  const time = new Date().toLocaleTimeString("hr-HR");
  state.logs.unshift(`${time} – ${message}`);
  state.logs = state.logs.slice(0, 5);
}

function render() {
  renderDashboard(elements.dashboard, state);
  renderIntersection(elements.intersection, state);
  renderPhaseInfo(elements.phaseInfo, state);
  renderControls(elements.controls, state);

  // Kontrolna provjera sigurnosnog pravila nakon svakog prikaza.
  const colors = getSignalColors(state.signal);
  if (hasConflictingGreenLights(colors)) {
    console.error("Sigurnosna pogreška: konfliktna zelena svjetla.");
  }
}

function updateGreenDuration() {
  const elapsed = Math.max(0, state.signal.stageDuration - state.signal.remainingSeconds);
  const duration = calculateGreenDuration(
    state.traffic,
    state.signal.phase,
    state.fault.sensorFault
  );
  state.signal.stageDuration = duration;
  state.signal.remainingSeconds = Math.max(0, duration - elapsed);
}

function beginGreenPhase() {
  state.signal.stage = "green";
  state.signal.stageDuration = calculateGreenDuration(
    state.traffic,
    state.signal.phase,
    state.fault.sensorFault
  );
  state.signal.remainingSeconds = state.signal.stageDuration;
}

function changePhase() {
  if (state.signal.stage === "green") {
    state.signal.stage = "yellow";
    state.signal.stageDuration = 3;
    state.signal.remainingSeconds = 3;
    addLog(`Žuto svjetlo – završetak faze ${state.signal.phase === PHASES.NORTH_SOUTH ? "Sjever–Jug" : "Istok–Zapad"}.`);
  } else {
    state.signal.phase = state.signal.phase === PHASES.NORTH_SOUTH
      ? PHASES.EAST_WEST
      : PHASES.NORTH_SOUTH;
    beginGreenPhase();
    addLog(`Aktivirana faza ${state.signal.phase === PHASES.NORTH_SOUTH ? "Sjever–Jug" : "Istok–Zapad"} (${state.signal.stageDuration} s zelenog).`);
  }
}

function tick() {
  if (!state.running) return;

  state.signal.remainingSeconds -= 1;

  if (state.signal.stage === "green" && state.signal.remainingSeconds % 2 === 0) {
    simulateVehicleFlow(state.traffic, state.signal.phase);
  }

  if (state.signal.remainingSeconds <= 0) changePhase();
  render();
}

function startSimulation() {
  if (state.running) return;
  state.running = true;
  state.hasStarted = true;
  state.timerId = window.setInterval(tick, 1000);
  addLog("Simulacija je pokrenuta.");
  render();
}

function pauseSimulation() {
  if (!state.running) return;
  state.running = false;
  window.clearInterval(state.timerId);
  state.timerId = null;
  addLog("Simulacija je pauzirana.");
  render();
}

function resetSimulation() {
  pauseSimulation();
  state.traffic = createInitialTraffic();
  state.signal = createInitialSignalState();
  setSensorFault(state.fault, false);
  state.hasStarted = false;
  addLog("Simulacija je vraćena na početne vrijednosti.");
  render();
}

function handleControlChange(event) {
  const direction = event.target.dataset.direction;
  if (direction) {
    setVehicleCount(state.traffic, direction, event.target.value);
    updateGreenDuration();
    render();
    return;
  }

  if (event.target.id === "fault-toggle") {
    setSensorFault(state.fault, event.target.checked);
    if (state.fault.sensorFault) {
      addLog("Otkriven kvar senzora. Aktiviran rezervni ciklus.");
    } else {
      addLog("Senzor je ponovno ispravan. Vraćen adaptivni način rada.");
    }
    updateGreenDuration();
    render();
  }
}

elements.controls.addEventListener("input", event => {
  if (event.target.matches('input[type="range"]')) handleControlChange(event);
});
elements.controls.addEventListener("change", event => {
  if (event.target.id === "fault-toggle") handleControlChange(event);
});
elements.controls.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "start-button") startSimulation();
  if (button.id === "pause-button") pauseSimulation();
  if (button.id === "reset-button") resetSimulation();
});

// Početni prikaz 
render();
