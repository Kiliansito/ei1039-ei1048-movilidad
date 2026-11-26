import { deepEqual as comprobarIgualdad, ok as comprobar, throws as comprobarError } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioVehiculos } from "../../src/ServicioVehiculos.ts";
import { tokenDeAna, compacto, electrico, prepararBaseDeIteracion2, consultarEstado } from "./datos-iteracion2.ts";

// PA-10-V (E-10-V).
prueba("registrarVehiculo_gasolina_guardaVehiculoPropioConUnidad", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const datos = compacto;

  // Cuando registra el vehículo.
  const vehiculo = servicio.registrarVehiculo(tokenDeAna, datos);

  // Entonces se guarda con propietario, valores y disponibilidad para selección.
  comprobar(vehiculo.identificador.length > 0);
  comprobarIgualdad(base.prepare("SELECT identificador_cuenta, nombre, tipo, consumo, unidad FROM vehiculos").all().map(fila => ({ ...fila })), [{ identificador_cuenta: "cuenta-ana", ...datos }]);
  comprobar(servicio.consultarVehiculos(tokenDeAna).some(guardado => guardado.identificador === vehiculo.identificador));
});

// Variante de E-10-V (RD-38, RD-41).
prueba("registrarVehiculo_diesel_guardaVehiculoPropioConUnidad", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const datos = { ...compacto, tipo: "diesel" } as const;

  // Cuando registra el vehículo.
  const vehiculo = servicio.registrarVehiculo(tokenDeAna, datos);

  // Entonces se guarda con propietario, valores y disponibilidad para selección.
  comprobar(vehiculo.identificador.length > 0);
  comprobarIgualdad(base.prepare("SELECT identificador_cuenta, nombre, tipo, consumo, unidad FROM vehiculos").all().map(fila => ({ ...fila })), [{ identificador_cuenta: "cuenta-ana", ...datos }]);
  comprobar(servicio.consultarVehiculos(tokenDeAna).some(guardado => guardado.identificador === vehiculo.identificador));
});

// Variante de E-10-V (RD-38, RD-41).
prueba("registrarVehiculo_electrico_guardaVehiculoPropioConUnidad", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const datos = electrico;

  // Cuando registra el vehículo.
  const vehiculo = servicio.registrarVehiculo(tokenDeAna, datos);

  // Entonces se guarda con propietario, valores y disponibilidad para selección.
  comprobar(vehiculo.identificador.length > 0);
  comprobarIgualdad(base.prepare("SELECT identificador_cuenta, nombre, tipo, consumo, unidad FROM vehiculos").all().map(fila => ({ ...fila })), [{ identificador_cuenta: "cuenta-ana", ...datos }]);
  comprobar(servicio.consultarVehiculos(tokenDeAna).some(guardado => guardado.identificador === vehiculo.identificador));
});

// PA-10-I (E-10-I1).
prueba("registrarVehiculo_consumoNegativo_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, consumo: -1 }), /consumo/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-10-I2.
prueba("registrarVehiculo_tipoNoAdmitido_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, tipo: "hidrogeno" as typeof compacto.tipo }), /tipo/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-10-I3.
prueba("registrarVehiculo_nombreVacio_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, nombre: "" }), /nombre/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-10-I4.
prueba("registrarVehiculo_sesionInvalida_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo("token-invalido", compacto), /sesión no válida/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-10-I1 (RD-40).
prueba("registrarVehiculo_consumoCero_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, consumo: 0 }), /consumo/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-10-I1 (RD-40).
prueba("registrarVehiculo_consumoBajo_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, consumo: 0.09 }), /consumo/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-10-I1 (RD-40).
prueba("registrarVehiculo_consumoAlto_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...compacto, consumo: 100.01 }), /consumo/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-10-V (RD-41).
prueba("registrarVehiculo_unidadIncompatible_rechazaSinCrearVehiculo", (contexto) => {
  // Dado Ana no tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioVehiculos(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta registrar el vehículo con datos o sesión inválidos.
  comprobarError(() => servicio.registrarVehiculo(tokenDeAna, { ...electrico, unidad: "l/100 km" }), /unidad/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});
