import { deepEqual as comprobarIgualdad, ok as comprobar, throws as comprobarError } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioLugares } from "../../src/ServicioLugares.ts";
import { centro, uji, tokenDeAna, prepararBaseDeIteracion2, consultarEstado } from "./datos-iteracion2.ts";

// PA-09-V (E-09-V).
prueba("guardarDesdeMapa_puntoConfirmado_guardaCentroDeAna", (contexto) => {
  // Dado Ana no tiene lugares.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);

  // Cuando confirma Centro en la posición seleccionada.
  const lugar = servicio.guardarDesdeMapa(tokenDeAna, { nombre: "Centro", punto: { latitud: centro.latitud, longitud: centro.longitud }, confirmado: true });

  // Entonces se guarda el lugar propio y queda disponible como extremo.
  comprobar(lugar && lugar.identificador.length > 0);
  comprobarIgualdad({ nombre: lugar.nombre, latitud: lugar.latitud, longitud: lugar.longitud }, centro);
  comprobarIgualdad(base.prepare("SELECT identificador_cuenta, nombre, latitud, longitud FROM lugares").all().map(fila => ({ ...fila })), [{ identificador_cuenta: "cuenta-ana", ...centro }]);
  comprobar(servicio.consultarLugares(tokenDeAna).some(guardado => guardado.identificador === lugar.identificador));
});

// PA-09-I (E-09-I1).
prueba("guardarDesdeMapa_sinPunto_rechazaSinCrearLugar", (contexto) => {
  // Dado Ana tiene una base sin lugares.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta confirmar datos inválidos.
  comprobarError(() => servicio.guardarDesdeMapa(tokenDeAna, { nombre: "Centro", punto: null, confirmado: true }), /coordenadas|punto/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-09-I2.
prueba("guardarDesdeMapa_nombreVacio_rechazaSinCrearLugar", (contexto) => {
  // Dado Ana tiene una base sin lugares.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta confirmar datos inválidos.
  comprobarError(() => servicio.guardarDesdeMapa(tokenDeAna, { nombre: "", punto: centro, confirmado: true }), /nombre/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-09-I4.
prueba("guardarDesdeMapa_sesionInvalida_rechazaSinCrearLugar", (contexto) => {
  // Dado Ana tiene una base sin lugares.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta confirmar datos inválidos.
  comprobarError(() => servicio.guardarDesdeMapa("token-invalido", { nombre: "Centro", punto: centro, confirmado: true }), /sesión no válida/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-09-I1 (RD-20).
prueba("guardarDesdeMapa_latitudFueraDeRango_rechazaSinCrearLugar", (contexto) => {
  // Dado Ana tiene una base sin lugares.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta confirmar datos inválidos.
  comprobarError(() => servicio.guardarDesdeMapa(tokenDeAna, { nombre: "Centro", punto: { latitud: 91, longitud: centro.longitud }, confirmado: true }), /latitud/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-09-I3.
prueba("guardarDesdeMapa_cancelacion_noCreaLugar", (contexto) => {
  // Dado Ana ha elegido Centro.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando cancela el guardado.
  const resultado = servicio.guardarDesdeMapa(tokenDeAna, { nombre: "Centro", punto: centro, confirmado: false });

  // Entonces no se guarda un lugar y se devuelve null.
  comprobarIgualdad(resultado, null);
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// Variante de E-09-V (RD-36).
prueba("guardarDesdeMapa_posicionFinal_guardaCoordenadasDeUji", (contexto) => {
  // Dado el selector entrega la posición final UJI tras mover el marcador desde Centro.
  const base = prepararBaseDeIteracion2(contexto);
  const servicio = new ServicioLugares(base);

  // Cuando confirma la posición final.
  servicio.guardarDesdeMapa(tokenDeAna, { nombre: "Destino", punto: uji, confirmado: true });

  // Entonces se guarda UJI y no la posición inicial.
  comprobarIgualdad(base.prepare("SELECT nombre, latitud, longitud FROM lugares").all().map(fila => ({ ...fila })), [{ nombre: "Destino", latitud: uji.latitud, longitud: uji.longitud }]);
});
