import type { DatabaseSync as BaseDeDatos } from "node:sqlite";

export type Transporte = {
  modo: "aPie" | "bicicleta" | "coche";
  identificadorVehiculo: string | null;
};

export class ServicioPreferencias {
  constructor(_baseDeDatos: BaseDeDatos) {}

  // Guarda un modo admitido y, si se indica, un vehículo propio.
  fijarTransporte(_token: string, _transporte: Transporte): void {
    throw new Error("Transporte predeterminado sin implementar");
  }

  // Aplica el predeterminado o una selección puntual sin modificarlo.
  prepararPlanificacion(_token: string, _seleccionPuntual?: Transporte): Transporte {
    throw new Error("Preparación de planificación sin implementar");
  }
}
