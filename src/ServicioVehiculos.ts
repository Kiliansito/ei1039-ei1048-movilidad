import type { DatabaseSync as BaseDeDatos } from "node:sqlite";

export type DatosVehiculo = {
  nombre: string;
  tipo: "gasolina" | "diesel" | "electrico";
  consumo: number;
  unidad: "l/100 km" | "kWh/100 km";
};
export type Vehiculo = DatosVehiculo & { identificador: string; favorito: boolean };

export class ServicioVehiculos {
  constructor(_baseDeDatos: BaseDeDatos) {}

  // Guarda un vehículo propio con su consumo y unidad.
  registrarVehiculo(_token: string, _datos: DatosVehiculo): Vehiculo {
    throw new Error("Alta de vehículo sin implementar");
  }

  // Devuelve los vehículos propios, con los favoritos primero.
  consultarVehiculos(_token: string): Vehiculo[] {
    throw new Error("Consulta de vehículos sin implementar");
  }

  // Limpia la referencia predeterminada y conserva las copias históricas.
  eliminarVehiculo(_token: string, _identificador: string, _confirmado: boolean): void {
    throw new Error("Eliminación de vehículo sin implementar");
  }
}
