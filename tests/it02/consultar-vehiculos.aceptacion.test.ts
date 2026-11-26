import { deepEqual as comprobarIgualdad, throws as comprobarError, rejects as comprobarRechazo } from "node:assert/strict";
import { test as prueba } from "node:test";
import { ServicioVehiculos } from "../../src/ServicioVehiculos.ts";
import { ClienteVehiculos } from "../../src/ClienteVehiculos.ts";
import { prepararServidorNoDisponible } from "../servidor-no-disponible.ts";
import { tokenDeAna, compacto, electrico, prepararBaseDeIteracion2, prepararVehiculos, prepararHistorial, consultarEstado } from "./datos-iteracion2.ts";

// PA-11-V (E-11-V).
prueba("consultarVehiculos_sesionDeAna_devuelveSoloSusVehiculosConTipoYConsumo", (contexto) => {
  // Dado Ana tiene Compacto y Eléctrico y Luis tiene Furgoneta.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);

  // Cuando Ana consulta sus vehículos.
  const vehiculos = servicio.consultarVehiculos(tokenDeAna);

  // Entonces recibe solo los propios con todos sus valores.
  comprobarIgualdad(vehiculos, [{ identificador: "electrico", ...electrico, favorito: true }, { identificador: "compacto", ...compacto, favorito: false }]);
});

// PA-11-I (E-11-I1).
prueba("consultarVehiculos_sesionCaducada_deniegaAcceso", (contexto) => {
  // Dado la sesión de Ana ha caducado.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  base.exec("UPDATE sesiones SET caducidad = 0");
  const estadoAntes = consultarEstado(base);

  // Cuando intenta consultar vehículos.
  comprobarError(() => servicio.consultarVehiculos(tokenDeAna), /sesión no válida/i);

  // Entonces se conserva el estado sin devolver la lista.
  comprobarIgualdad(consultarEstado(base), estadoAntes);
});

// E-11-V2.
prueba("consultarVehiculos_sinVehiculosPropios_devuelveListaVacia", (contexto) => {
  // Dado solo Luis tiene vehículos.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  base.exec("UPDATE preferencias SET identificador_vehiculo = NULL WHERE identificador_cuenta = 'cuenta-ana'; DELETE FROM vehiculos WHERE identificador_cuenta = 'cuenta-ana'");

  // Cuando Ana consulta sus vehículos.
  const vehiculos = servicio.consultarVehiculos(tokenDeAna);

  // Entonces recibe una lista vacía.
  comprobarIgualdad(vehiculos, []);
});

// E-11-I2.
prueba("consultarVehiculos_servidorNoDisponible_informaDelFalloDeConexion", async (contexto) => {
  // Dado un servidor corta la conexión.
  const servidor = await prepararServidorNoDisponible(contexto);
  const cliente = new ClienteVehiculos(servidor.url);

  // Cuando Ana intenta consultar vehículos.
  await comprobarRechazo(() => cliente.consultarVehiculos(tokenDeAna), /no se puede conectar con el servidor/i);

  // Entonces hubo un intento de conexión.
  comprobarIgualdad(servidor.contarIntentos(), 1);
});

// Variante de E-11-V (RD-46).
prueba("consultarVehiculos_nombresIguales_ordenaFavoritosSinConfundirIdentificadores", (contexto) => {
  // Dado hay dos vehículos con el mismo nombre y Eléctrico es favorito.
  const base = prepararBaseDeIteracion2(contexto);
  prepararVehiculos(base);
  prepararHistorial(base);
  const servicio = new ServicioVehiculos(base);
  base.exec("UPDATE vehiculos SET nombre = 'Compacto' WHERE identificador = 'electrico'");

  // Cuando Ana consulta dos veces.
  const primera = servicio.consultarVehiculos(tokenDeAna);
  const segunda = servicio.consultarVehiculos(tokenDeAna);

  // Entonces el favorito aparece primero y ambos identificadores se conservan.
  comprobarIgualdad(primera.map(vehiculo => vehiculo.identificador), ["electrico", "compacto"]);
  comprobarIgualdad(segunda, primera);
});
