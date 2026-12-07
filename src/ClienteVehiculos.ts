import type { Vehiculo } from "./ServicioVehiculos.ts";

export class ClienteVehiculos {
  constructor(_urlBase: string) {}

  // Solicita los vehículos de la sesión al servidor.
  async consultarVehiculos(_token: string): Promise<Vehiculo[]> {
    throw new Error("Cliente de vehículos sin implementar");
  }
}
