# IT3 · Lugares, vehículos y estimaciones

La planificación de la [Entrega 2](../../output/pdf/Entrega2_Via.pdf) asigna 34 SP a estas cinco historias, con Rubén Andres Szasz como coordinador previsto. Las reglas RD-24, RD-40, RD-60, RD-65, RD-69 y RD-70 conservan los valores propuestos en la [Entrega 1](../entrega1/04-historias-escenarios-aceptacion.md).

| Historia | Escenarios principales | Código y comprobación |
| --- | --- | --- |
| HU-06 (R2) · Guardar por topónimo | E-06-V / PA-06-V, E-06-I1 / PA-06-I | `MobilityService.searchPlaces` consulta `GeocodingPort`. M03 comprueba que el resultado debe seleccionarse antes de guardar, incluso si se habían introducido coordenadas en otra pestaña. |
| HU-13 (R3) · Editar vehículo | E-13-V / PA-13-V, E-13-I1 / PA-13-I | `saveVehicle` conserva identificador y favorito, valida el consumo y lo guarda para los siguientes cálculos. La interfaz cambia la unidad con el tipo. M05 prueba la edición. |
| HU-15 (R4) · Combustible | E-15-V / PA-15-V, E-15-I1 / PA-15-I | El coste usa m, l/100 km y €/l. PI-15-V verifica el coste sin redondear y PI-15-I el rechazo de un precio negativo. |
| HU-16 (R4) · Electricidad | E-16-V / PA-16-V, E-16-I1 / PA-16-I, E-16-V2 | El coste usa m, kWh/100 km y €/kWh. PI-16-V2 inyecta una respuesta de REE en €/MWh y otra de MITECO de fecha distinta, y comprueba la unidad, el proveedor y la fecha del precio aplicado. |
| HU-17 (R4) · Calorías | E-17-V / PA-17-V, E-17-I1 / PA-17-I, E-17-V2 | La estrategia aplica MET, peso y duración en minutos. La vista presenta kcal redondeadas. PI-17-I comprueba que un peso cero conserva el peso guardado. |

El [servicio](../../entrega1/02_Spike/src/services.ts) recibe los puertos de geocodificación, rutas, precios y persistencia. El [adaptador de precios](../../entrega1/02_Spike/src/adapters/providers.ts) normaliza las unidades y conserva la procedencia por tipo de energía. La [estrategia de estimación](../../entrega1/02_Spike/src/domain/cost.ts) mantiene la precisión y [React](../../entrega1/02_Spike/web/main.tsx) aplica el redondeo de presentación.

## Evidencia ATDD

Se reutilizaron los escenarios ejecutables del spike. Los commits `66ebbb8` y `bdd5459` incorporan las aserciones nuevas antes de los cambios de comportamiento. La ejecución inicial encontró 4 fallos en los cálculos/procedencia y 2 en M03 (escritorio y móvil). Después del cambio pasaron las 45 pruebas locales, las 18 de integración y ambas variantes de M03.

- [Escenarios PA y PI](../../entrega1/02_Spike/tests/support/scenarios.ts), [mocks de integración](../../entrega1/02_Spike/tests/integration.test.ts) y [control de unidades y procedencia](../../entrega1/02_Spike/tests/core.test.ts).
- [Pruebas de navegador M03 y M05](../../entrega1/02_Spike/tests/browser/app.spec.ts).

La aceptación con geocodificación y rutas reales usa OpenRouteService y queda pendiente de ejecución con `ORS_API_KEY`. Las verificaciones con dobles usan SQLite y no necesitan credenciales.

## Fuentes

- [Temario de EI1048 · ATDD, aceptación e integración](https://aulavirtual.uji.es/course/section.php?id=1431706).
- [EI1039 · Diseño de software y patrones](https://aulavirtual.uji.es/course/view.php?id=87296).
