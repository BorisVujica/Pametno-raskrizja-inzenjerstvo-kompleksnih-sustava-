// Prometni model: simulirani broj vozila u četiri smjera.
export const DIRECTIONS = ["north", "south", "east", "west"];

export const DIRECTION_NAMES = {
  north: "Sjever",
  south: "Jug",
  east: "Istok",
  west: "Zapad"
};

export function createInitialTraffic() {
  return { north: 12, south: 8, east: 20, west: 10 };
}

export function getTotalVehicles(traffic) {
  return DIRECTIONS.reduce((total, direction) => total + traffic[direction], 0);
}

export function getPhaseDemand(traffic, phase) {
  const directions = phase === "north-south"
    ? ["north", "south"]
    : ["east", "west"];
  return directions.reduce((total, direction) => total + traffic[direction], 0);
}

export function setVehicleCount(traffic, direction, value) {
  traffic[direction] = Math.max(0, Math.min(50, Number(value)));
}

export function simulateVehicleFlow(traffic, phase) {
  const activeDirections = phase === "north-south"
    ? ["north", "south"]
    : ["east", "west"];

  activeDirections.forEach(direction => {
    if (traffic[direction] > 0) traffic[direction] -= 1;
  });

  // Mali nasumični priljev vozila radi prikaza promjene prometa.
  if (Math.random() < 0.45) {
    const directions = DIRECTIONS;
    const direction = directions[Math.floor(Math.random() * directions.length)];
    traffic[direction] = Math.min(50, traffic[direction] + 1);
  }
}
