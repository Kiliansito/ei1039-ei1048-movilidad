import { deepEqual as comprobarIgualdad, throws as comprobarError } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioVehiculos } from "../../src/ServicioVehiculos.ts";
import { ServicioPreferencias } from "../../src/ServicioPreferencias.ts";
import { tokenDeAna, compacto, electrico, prepararBaseDeIteracion2, prepararVehiculos, prepararHistorial, consultarEstado } from "./datos-iteracion2.ts";

// PA-12-V (E-12-V).
prueba("eliminarVehiculo_predeterminado_limpiaReferenciaYConservaHistorial", (contexto) => {
  // Dado Compacto es el vehículo predeterminado de Ana.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const historialAntes = base.prepare("SELECT * FROM rutas_guardadas").all();
  const luisAntes = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get();

  // Cuando Ana confirma eliminar Compacto.
  servicio.eliminarVehiculo(tokenDeAna, "compacto", true);

  // Entonces se conserva el resto y se puede seleccionar otro vehículo propio.
  comprobarIgualdad(base.prepare("SELECT identificador FROM vehiculos ORDER BY identificador").all().map(fila => fila.identificador), ["electrico", "furgoneta"]);
  comprobarIgualdad(base.prepare("SELECT identificador_vehiculo FROM preferencias WHERE identificador_cuenta = 'cuenta-ana'").get()?.identificador_vehiculo, null);
  comprobarIgualdad(base.prepare("SELECT * FROM rutas_guardadas").all(), historialAntes);
  comprobarIgualdad(base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get(), luisAntes);
  const preferencias = new ServicioPreferencias(base);
  comprobarIgualdad(preferencias.prepararPlanificacion(tokenDeAna), { modo: "coche", identificadorVehiculo: null });
  preferencias.fijarTransporte(tokenDeAna, { modo: "coche", identificadorVehiculo: "electrico" });
  comprobarIgualdad(preferencias.prepararPlanificacion(tokenDeAna), { modo: "coche", identificadorVehiculo: "electrico" });
});

// PA-12-I (E-12-I1).
prueba("eliminarVehiculo_vehiculoAjeno_rechazaSinCambios", (contexto) => {
  // Dado vehículos, preferencias e historial de las cuentas.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta borrar sin autorización válida.
  comprobarError(() => servicio.eliminarVehiculo(tokenDeAna, "furgoneta", true), /elemento no disponible/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-12-I3.
prueba("eliminarVehiculo_sesionInvalida_rechazaSinCambios", (contexto) => {
  // Dado vehículos, preferencias e historial de las cuentas.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta borrar sin autorización válida.
  comprobarError(() => servicio.eliminarVehiculo("token-invalido", "compacto", true), /sesión no válida/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-12-I1.
prueba("eliminarVehiculo_vehiculoInexistente_rechazaSinCambios", (contexto) => {
  // Dado vehículos, preferencias e historial de las cuentas.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta borrar sin autorización válida.
  comprobarError(() => servicio.eliminarVehiculo(tokenDeAna, "moto", true), /elemento no disponible/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-12-I2.
prueba("eliminarVehiculo_cancelacion_conservaVehiculoYPreferencias", (contexto) => {
  // Dado Compacto es el predeterminado.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando cancela la eliminación.
  servicio.eliminarVehiculo(tokenDeAna, "compacto", false);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-12-V2.
prueba("eliminarVehiculo_noPredeterminado_conservaTransporteEHistorial", (contexto) => {
  // Dado Eléctrico es favorito y Compacto es el predeterminado.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  const preferenciasAntes = base.prepare("SELECT * FROM preferencias ORDER BY 1").all();
  const historialAntes = base.prepare("SELECT * FROM rutas_guardadas").all();

  // Cuando confirma eliminar Eléctrico.
  servicio.eliminarVehiculo(tokenDeAna, "electrico", true);

  // Entonces solo desaparece Eléctrico y se conserva la referencia a Compacto.
  comprobarIgualdad(base.prepare("SELECT identificador FROM vehiculos ORDER BY identificador").all().map(fila => fila.identificador), ["compacto", "furgoneta"]);
  comprobarIgualdad(base.prepare("SELECT * FROM preferencias ORDER BY 1").all(), preferenciasAntes);
  comprobarIgualdad(base.prepare("SELECT * FROM rutas_guardadas").all(), historialAntes);
});
