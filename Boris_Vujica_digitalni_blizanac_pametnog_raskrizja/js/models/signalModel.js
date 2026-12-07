// Semaforski model: čuva aktivnu fazu i boju svjetla.
export const PHASES = {
  NORTH_SOUTH: "north-south",
  EAST_WEST: "east-west"
};

export function createInitialSignalState() {
  return {
    phase: PHASES.NORTH_SOUTH,
    stage: "green",
    remainingSeconds: 15,
    stageDuration: 15
  };
}

export function getSignalColors(signalState) {
  const activeColor = signalState.stage === "yellow" ? "yellow" : "green";
  if (signalState.phase === PHASES.NORTH_SOUTH) {
    return { north: activeColor, south: activeColor, east: "red", west: "red" };
  }
  return { north: "red", south: "red", east: activeColor, west: activeColor };
}

// Sigurnosna provjera: konfliktne skupine nikada ne smiju istodobno imati zeleno.
export function hasConflictingGreenLights(colors) {
  const northSouthGreen = colors.north === "green" || colors.south === "green";
  const eastWestGreen = colors.east === "green" || colors.west === "green";
  return northSouthGreen && eastWestGreen;
}
