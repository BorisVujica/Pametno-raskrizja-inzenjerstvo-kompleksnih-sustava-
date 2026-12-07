// Modul za simulaciju kvara senzora.
export function createFaultState() {
  return { sensorFault: false };
}

export function setSensorFault(faultState, isFaulty) {
  faultState.sensorFault = Boolean(isFaulty);
}

export function isSensorFaultActive(faultState) {
  return faultState.sensorFault;
}
