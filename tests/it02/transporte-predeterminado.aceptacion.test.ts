import { deepEqual as comprobarIgualdad, throws as comprobarError } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioPreferencias } from "../../src/ServicioPreferencias.ts";
import { tokenDeAna, compacto, prepararBaseDeIteracion2, prepararVehiculos, consultarEstado } from "./datos-iteracion2.ts";

// PA-23-V (E-23-V).
prueba("fijarTransporte_cochePropio_aplicaPreferenciaEnNuevaPlanificacion", (contexto) => {
  // Dado Compacto pertenece a Ana y Luis tiene otra preferencia.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);
  base.exec("UPDATE preferencias SET modo = 'aPie', identificador_vehiculo = NULL WHERE identificador_cuenta = 'cuenta-ana'");
  const luisAntes = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get();

  // Cuando guarda coche y Compacto.
  servicio.fijarTransporte(tokenDeAna, { modo: "coche", identificadorVehiculo: "compacto" });

  // Entonces otra instancia aplica la preferencia y Luis no cambia.
  comprobarIgualdad({ ...base.prepare("SELECT modo, identificador_vehiculo FROM preferencias WHERE identificador_cuenta = 'cuenta-ana'").get() }, { modo: "coche", identificador_vehiculo: "compacto" });
  comprobarIgualdad(new ServicioPreferencias(base).prepararPlanificacion(tokenDeAna), { modo: "coche", identificadorVehiculo: "compacto" });
  comprobarIgualdad(base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get(), luisAntes);
});

// PA-23-I (E-23-I1).
prueba("fijarTransporte_vehiculoAjeno_rechazaYConservaCompacto", (contexto) => {
  // Dado Compacto es el predeterminado de Ana.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta guardar una preferencia inválida.
  comprobarError(() => servicio.fijarTransporte(tokenDeAna, { modo: "coche", identificadorVehiculo: "furgoneta" }), /elemento no disponible/i);

  // Entonces todas las preferencias permanecen intactas.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-23-I2.
prueba("fijarTransporte_modoNoAdmitido_rechazaYConservaCompacto", (contexto) => {
  // Dado Compacto es el predeterminado de Ana.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta guardar una preferencia inválida.
  comprobarError(() => servicio.fijarTransporte(tokenDeAna, { modo: "avion" as "coche", identificadorVehiculo: null }), /modo/i);

  // Entonces todas las preferencias permanecen intactas.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-23-I3.
prueba("fijarTransporte_sesionInvalida_rechazaYConservaCompacto", (contexto) => {
  // Dado Compacto es el predeterminado de Ana.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta guardar una preferencia inválida.
  comprobarError(() => servicio.fijarTransporte("token-invalido", { modo: "coche", identificadorVehiculo: "compacto" }), /sesión no válida/i);

  // Entonces todas las preferencias permanecen intactas.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-23-V2.
prueba("fijarTransporte_aPieSinVehiculo_aplicaModoSinReferencia", (contexto) => {
  // Dado Ana tiene coche y Compacto por defecto.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);

  // Cuando guarda el modo sin vehículo.
  servicio.fijarTransporte(tokenDeAna, { modo: "aPie", identificadorVehiculo: null });

  // Entonces la nueva planificación no exige vehículo.
  comprobarIgualdad(servicio.prepararPlanificacion(tokenDeAna), { modo: "aPie", identificadorVehiculo: null });
});

// Variante de E-23-V2 (RD-95).
prueba("fijarTransporte_bicicletaSinVehiculo_aplicaModoSinReferencia", (contexto) => {
  // Dado Ana tiene coche y Compacto por defecto.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);

  // Cuando guarda el modo sin vehículo.
  servicio.fijarTransporte(tokenDeAna, { modo: "bicicleta", identificadorVehiculo: null });

  // Entonces la nueva planificación no exige vehículo.
  comprobarIgualdad(servicio.prepararPlanificacion(tokenDeAna), { modo: "bicicleta", identificadorVehiculo: null });
});

// Variante de E-23-V (RD-55).
prueba("fijarTransporte_cocheSinVehiculo_aplicaModoSinReferencia", (contexto) => {
  // Dado Ana tiene coche y Compacto por defecto.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);

  // Cuando guarda el modo sin vehículo.
  servicio.fijarTransporte(tokenDeAna, { modo: "coche", identificadorVehiculo: null });

  // Entonces la nueva planificación no exige vehículo.
  comprobarIgualdad(servicio.prepararPlanificacion(tokenDeAna), { modo: "coche", identificadorVehiculo: null });
});

// Variante de E-23-V (RD-96).
prueba("prepararPlanificacion_eleccionPuntual_noModificaPredeterminado", (contexto) => {
  // Dado Ana tiene coche y Compacto por defecto.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  const servicio = new ServicioPreferencias(base);
  const estadoAntes = consultarEstado(base);

  // Cuando elige bicicleta solo para esta consulta.
  const puntual = servicio.prepararPlanificacion(tokenDeAna, { modo: "bicicleta", identificadorVehiculo: null });

  // Entonces la consulta usa bicicleta y la siguiente aplica Compacto.
  comprobarIgualdad(puntual, { modo: "bicicleta", identificadorVehiculo: null });
  comprobarIgualdad(consultarEstado(base), estadoAntes);
  comprobarIgualdad(servicio.prepararPlanificacion(tokenDeAna), { modo: "coche", identificadorVehiculo: "compacto" });
});
