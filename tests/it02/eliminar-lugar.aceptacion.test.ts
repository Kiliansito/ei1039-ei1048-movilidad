import { deepEqual as comprobarIgualdad, ok as comprobar, throws as comprobarError } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioLugares } from "../../src/ServicioLugares.ts";
import { centro, uji, tokenDeAna, prepararBaseDeIteracion2, prepararLugares, prepararHistorial, consultarEstado } from "./datos-iteracion2.ts";

// PA-08-V (E-08-V).
prueba("eliminarLugar_centroPropio_eliminaSoloEseLugarYLimpiaSeleccion", (contexto) => {
  // Dado Ana tiene Centro, UJI y una copia histórica.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const historialAntes = base.prepare("SELECT * FROM rutas_guardadas").all();
  const luisAntes = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get();

  // Cuando confirma la eliminación.
  servicio.eliminarLugar(tokenDeAna, "centro", true);

  // Entonces se conserva el otro lugar, se limpia el extremo y permanece el historial.
  comprobarIgualdad(base.prepare("SELECT identificador FROM lugares WHERE identificador_cuenta = 'cuenta-ana'").all().map(fila => fila.identificador), ["uji"]);
  comprobarIgualdad(base.prepare("SELECT * FROM lugares WHERE identificador = 'estacion'").all().length, 1);
  const preferencias = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-ana'").get();
  comprobarIgualdad(preferencias?.origen_reciente, null);
  comprobarIgualdad(preferencias?.destino_reciente, "uji");
  comprobarIgualdad(base.prepare("SELECT * FROM rutas_guardadas").all(), historialAntes);
  comprobarIgualdad(base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get(), luisAntes);
  comprobar(!servicio.consultarLugares(tokenDeAna).some(lugar => lugar.identificador === "centro"));
});

// Variante de E-08-V (RD-33, destino reciente).
prueba("eliminarLugar_ujiPropio_eliminaSoloEseLugarYLimpiaSeleccion", (contexto) => {
  // Dado Ana tiene Centro, UJI y una copia histórica.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const historialAntes = base.prepare("SELECT * FROM rutas_guardadas").all();
  const luisAntes = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get();

  // Cuando confirma la eliminación.
  servicio.eliminarLugar(tokenDeAna, "uji", true);

  // Entonces se conserva el otro lugar, se limpia el extremo y permanece el historial.
  comprobarIgualdad(base.prepare("SELECT identificador FROM lugares WHERE identificador_cuenta = 'cuenta-ana'").all().map(fila => fila.identificador), ["centro"]);
  comprobarIgualdad(base.prepare("SELECT * FROM lugares WHERE identificador = 'estacion'").all().length, 1);
  const preferencias = base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-ana'").get();
  comprobarIgualdad(preferencias?.destino_reciente, null);
  comprobarIgualdad(preferencias?.origen_reciente, "centro");
  comprobarIgualdad(base.prepare("SELECT * FROM rutas_guardadas").all(), historialAntes);
  comprobarIgualdad(base.prepare("SELECT * FROM preferencias WHERE identificador_cuenta = 'cuenta-luis'").get(), luisAntes);
  comprobar(!servicio.consultarLugares(tokenDeAna).some(lugar => lugar.identificador === "uji"));
});

// PA-08-I (E-08-I1).
prueba("eliminarLugar_lugarAjeno_rechazaSinCambios", (contexto) => {
  // Dado lugares de Ana y Luis y un historial.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta eliminar un lugar sin autorización válida.
  comprobarError(() => servicio.eliminarLugar(tokenDeAna, "estacion", true), /elemento no disponible/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-08-I2.
prueba("eliminarLugar_lugarInexistente_rechazaSinCambios", (contexto) => {
  // Dado lugares de Ana y Luis y un historial.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta eliminar un lugar sin autorización válida.
  comprobarError(() => servicio.eliminarLugar(tokenDeAna, "puerto", true), /elemento no disponible/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-08-I4.
prueba("eliminarLugar_sesionInvalida_rechazaSinCambios", (contexto) => {
  // Dado lugares de Ana y Luis y un historial.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando intenta eliminar un lugar sin autorización válida.
  comprobarError(() => servicio.eliminarLugar("token-invalido", "centro", true), /sesión no válida/i);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-08-I3.
prueba("eliminarLugar_cancelacion_conservaLugaresSeleccionEHistorial", (contexto) => {
  // Dado Ana tiene Centro seleccionado.
  const base = prepararBaseDeIteracion2(contexto);
  prepararLugares(base);
  prepararHistorial(base);
  const servicio = new ServicioLugares(base);
  const estadoAntes = consultarEstado(base);

  // Cuando cancela la eliminación.
  servicio.eliminarLugar(tokenDeAna, "centro", false);

  // Entonces se conserva todo el estado.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});
