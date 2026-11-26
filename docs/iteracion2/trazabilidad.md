# Trazabilidad de la IT2

Las seis historias se recuperan de la [Entrega 1](../entrega1/04-historias-escenarios-aceptacion.md). Los identificadores PA señalan las pruebas válida e inválida seleccionadas originalmente; se ejecutan también los demás escenarios de las tablas. Cada fila siguiente corresponde a una prueba ejecutable independiente.

## Cobertura por historia

| Historia | Escenarios originales | Variantes añadidas | Operaciones del SUT |
| --- | --- | --- | --- |
| HU-08 | E-08-V, E-08-I1 a I4 (5) | Limpieza del destino reciente (1) | `eliminarLugar`, `consultarLugares` |
| HU-09 | E-09-V, E-09-I1 a I4 (5) | Latitud inválida y persistencia de la posición final (2) | `guardarDesdeMapa`, `consultarLugares` |
| HU-10 | E-10-V, E-10-I1 a I4 (5) | Diésel, eléctrico, consumos 0 / 0,09 / 100,01 y unidad incompatible (6) | `registrarVehiculo`, `consultarVehiculos` |
| HU-11 | E-11-V, E-11-V2, E-11-I1 e I2 (4) | Favoritos con nombres coincidentes y orden repetible (1) | `consultarVehiculos` de servicio y cliente |
| HU-12 | E-12-V, E-12-V2, E-12-I1 a I3 (5) | Vehículo inexistente (1) | `eliminarVehiculo`, `fijarTransporte`, `prepararPlanificacion` |
| HU-23 | E-23-V, E-23-V2, E-23-I1 a I3 (5) | Bicicleta, coche sin vehículo y elección puntual (3) | `fijarTransporte`, `prepararPlanificacion` |
| **Total** | **29** | **14** | **43 pruebas** |

## Pruebas ejecutables

| Escenario o variante | Nombre de la prueba | Archivo |
| --- | --- | --- |
| PA-11-V (E-11-V) | `consultarVehiculos_sesionDeAna_devuelveSoloSusVehiculosConTipoYConsumo` | [consultar-vehiculos.aceptacion.test](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| PA-11-I (E-11-I1) | `consultarVehiculos_sesionCaducada_deniegaAcceso` | [consultar-vehiculos.aceptacion.test](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| E-11-V2 | `consultarVehiculos_sinVehiculosPropios_devuelveListaVacia` | [consultar-vehiculos.aceptacion.test](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| E-11-I2 | `consultarVehiculos_servidorNoDisponible_informaDelFalloDeConexion` | [consultar-vehiculos.aceptacion.test](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| Variante de E-11-V (RD-46) | `consultarVehiculos_nombresIguales_ordenaFavoritosSinConfundirIdentificadores` | [consultar-vehiculos.aceptacion.test](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| PA-08-V (E-08-V) | `eliminarLugar_centroPropio_eliminaSoloEseLugarYLimpiaSeleccion` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| Variante de E-08-V (RD-33, destino reciente) | `eliminarLugar_ujiPropio_eliminaSoloEseLugarYLimpiaSeleccion` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| PA-08-I (E-08-I1) | `eliminarLugar_lugarAjeno_rechazaSinCambios` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| E-08-I2 | `eliminarLugar_lugarInexistente_rechazaSinCambios` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| E-08-I4 | `eliminarLugar_sesionInvalida_rechazaSinCambios` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| E-08-I3 | `eliminarLugar_cancelacion_conservaLugaresSeleccionEHistorial` | [eliminar-lugar.aceptacion.test](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| PA-12-V (E-12-V) | `eliminarVehiculo_predeterminado_limpiaReferenciaYConservaHistorial` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| PA-12-I (E-12-I1) | `eliminarVehiculo_vehiculoAjeno_rechazaSinCambios` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| E-12-I3 | `eliminarVehiculo_sesionInvalida_rechazaSinCambios` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| Variante de E-12-I1 | `eliminarVehiculo_vehiculoInexistente_rechazaSinCambios` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| E-12-I2 | `eliminarVehiculo_cancelacion_conservaVehiculoYPreferencias` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| E-12-V2 | `eliminarVehiculo_noPredeterminado_conservaTransporteEHistorial` | [eliminar-vehiculo.aceptacion.test](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| PA-09-V (E-09-V) | `guardarDesdeMapa_puntoConfirmado_guardaCentroDeAna` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| PA-09-I (E-09-I1) | `guardarDesdeMapa_sinPunto_rechazaSinCrearLugar` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| E-09-I2 | `guardarDesdeMapa_nombreVacio_rechazaSinCrearLugar` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| E-09-I4 | `guardarDesdeMapa_sesionInvalida_rechazaSinCrearLugar` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| Variante de E-09-I1 (RD-20) | `guardarDesdeMapa_latitudFueraDeRango_rechazaSinCrearLugar` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| E-09-I3 | `guardarDesdeMapa_cancelacion_noCreaLugar` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| Variante de E-09-V (RD-36) | `guardarDesdeMapa_posicionFinal_guardaCoordenadasDeUji` | [guardar-desde-mapa.aceptacion.test](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| PA-10-V (E-10-V) | `registrarVehiculo_gasolina_guardaVehiculoPropioConUnidad` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-V (RD-38, RD-41) | `registrarVehiculo_diesel_guardaVehiculoPropioConUnidad` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-V (RD-38, RD-41) | `registrarVehiculo_electrico_guardaVehiculoPropioConUnidad` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| PA-10-I (E-10-I1) | `registrarVehiculo_consumoNegativo_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| E-10-I2 | `registrarVehiculo_tipoNoAdmitido_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| E-10-I3 | `registrarVehiculo_nombreVacio_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| E-10-I4 | `registrarVehiculo_sesionInvalida_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-I1 (RD-40) | `registrarVehiculo_consumoCero_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-I1 (RD-40) | `registrarVehiculo_consumoBajo_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-I1 (RD-40) | `registrarVehiculo_consumoAlto_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| Variante de E-10-V (RD-41) | `registrarVehiculo_unidadIncompatible_rechazaSinCrearVehiculo` | [registrar-vehiculo.aceptacion.test](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| PA-23-V (E-23-V) | `fijarTransporte_cochePropio_aplicaPreferenciaEnNuevaPlanificacion` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| PA-23-I (E-23-I1) | `fijarTransporte_vehiculoAjeno_rechazaYConservaCompacto` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| E-23-I2 | `fijarTransporte_modoNoAdmitido_rechazaYConservaCompacto` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| E-23-I3 | `fijarTransporte_sesionInvalida_rechazaYConservaCompacto` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| E-23-V2 | `fijarTransporte_aPieSinVehiculo_aplicaModoSinReferencia` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| Variante de E-23-V2 (RD-95) | `fijarTransporte_bicicletaSinVehiculo_aplicaModoSinReferencia` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| Variante de E-23-V (RD-55) | `fijarTransporte_cocheSinVehiculo_aplicaModoSinReferencia` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| Variante de E-23-V (RD-96) | `prepararPlanificacion_eleccionPuntual_noModificaPredeterminado` | [transporte-predeterminado.aceptacion.test](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
