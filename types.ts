
export interface PhysicsParams {
  mass: number;
  engineForce: number;
  angleDegrees: number;
  frictionCoefficient: number;
  dragCoefficient: number;
  frontalArea: number;
}

export interface SimulationOutput {
  time: number;
  distance: number;
  velocity: number;
  acceleration: number;
  totalForce: number;
  kineticEnergy: number;
  potentialEnergy: number;
  power: number;
}

export enum SimulationStatus {
    Stopped,
    Running,
    Paused,
}
