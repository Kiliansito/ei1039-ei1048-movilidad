import type { DatabaseSync as BaseDeDatos } from "node:sqlite";

export type Coordenadas = { latitud: number; longitud: number };
export type Lugar = Coordenadas & { identificador: string; nombre: string };

export class ServicioLugares {
  constructor(_baseDeDatos: BaseDeDatos) {}

  // Elimina solo un lugar propio confirmado y limpia los extremos recientes.
  eliminarLugar(_token: string, _identificador: string, _confirmado: boolean): void {
    throw new Error("Eliminación de lugar sin implementar");
  }

  // Guarda la posición final seleccionada en el mapa o introducida por teclado.
  guardarDesdeMapa(
    _token: string,
    _datos: { nombre: string; punto: Coordenadas | null; confirmado: boolean },
  ): Lugar | null {
    throw new Error("Alta desde mapa sin implementar");
  }

  // Guarda el lugar en la cuenta de la sesion.
  guardarPorCoordenadas(_token: string, _datos: Coordenadas & { nombre: string }): Lugar {
    throw new Error("Alta de lugar sin implementar");
  }

  // Devuelve solo los lugares de la cuenta activa.
  consultarLugares(_token: string): Lugar[] {
    throw new Error("Consulta de lugares sin implementar");
  }
}
