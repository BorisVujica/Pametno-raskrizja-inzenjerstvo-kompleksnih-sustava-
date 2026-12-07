// Upravljački modul: jednostavna hardkodirana pravila za trajanje zelenog svjetla.
import { getPhaseDemand } from "../models/trafficModel.js";

const MIN_GREEN_SECONDS = 10;
const MAX_GREEN_SECONDS = 40;
const RESERVE_GREEN_SECONDS = 15;

export function calculateGreenDuration(traffic, phase, sensorFault) {
  // Kod kvara senzora koristi se fiksni rezervni ciklus.
  if (sensorFault) return RESERVE_GREEN_SECONDS;

  const demand = getPhaseDemand(traffic, phase);
  const duration = MIN_GREEN_SECONDS + Math.round(demand * 0.55);

  return Math.max(
    MIN_GREEN_SECONDS,
    Math.min(MAX_GREEN_SECONDS, duration)
  );
}

export function getWaitingEstimate(totalVehicles) {
  // Procjena je pojednostavljena i služi samo za demonstraciju.
  return Math.round((totalVehicles / 4) * 1.8);
}
