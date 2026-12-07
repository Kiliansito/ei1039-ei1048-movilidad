# IT4 · Criterios, historial y favoritos

La planificación de la [Entrega 2](../../output/pdf/Entrega2_Via.pdf) asigna 29 SP a estas cinco historias, con Kilian Escudero e Ismael Ferrando como coordinadores previstos. La conservación de copias históricas sigue el criterio RD-34 de la Entrega 1, pendiente de confirmación en el seguimiento de la Entrega 2.

| Historia | Escenarios principales | Código y comprobación |
| --- | --- | --- |
| HU-18 (R4) · Elegir criterio | E-18-V / PA-18-V, E-18-I1 / PA-18-I, E-18-I2 | `plan` valida el criterio antes de consultar el proveedor y ordena las alternativas recibidas. Si falta un coste, devuelve «Más corta» como criterio aplicado y muestra un aviso. |
| HU-19 (R4) · Guardar ruta | E-19-V / PA-19-V, E-19-I1 / PA-19-I | `saveRoute` guarda una copia del plan de la cuenta y sesión que lo generó, con sus métricas, geometría, vehículo, fecha y precio cuando existe. Conserva el criterio solicitado y el que se aplicó para ordenar las alternativas. |
| HU-20 (R4) · Consultar rutas guardadas | E-20-V / PA-20-V, E-20-I1 / PA-20-I, E-20-V2 | `stateForSession` recupera la copia histórica con SQLite. PA-20-V reabre la base y recupera la ruta sin disponer de un proveedor. M08 verifica el detalle en la interfaz. |
| HU-21 (R4) · Eliminar ruta guardada | E-21-V / PA-21-V, E-21-I1 / PA-21-I | `remove` borra la ruta propia y conserva lugares, vehículos y preferencias. M08 comprueba tanto cancelar como confirmar el borrado. |
| HU-22 (R5) · Gestionar favoritos | E-22-V / PA-22-V, E-22-I1 / PA-22-I, E-22-V2 | `favorite` persiste las marcas. PA-22-V comprueba las tres listas tras reabrir SQLite, que repetir la misma petición conserva la marca y que al desmarcar se recupera el orden de inserción. PA-22-I comprueba el aislamiento entre cuentas. |

## Código y verificación

- [Servicio de movilidad](../../entrega1/02_Spike/src/services.ts), [capa HTTP](../../entrega1/02_Spike/src/http.ts), [repositorio SQLite](../../entrega1/02_Spike/src/repository.ts) y [vista de resultados e historial](../../entrega1/02_Spike/web/main.tsx).
- [Casos PA/PI](../../entrega1/02_Spike/tests/support/scenarios.ts), [pruebas locales](../../entrega1/02_Spike/tests/acceptance-local.test.ts) y [navegador](../../entrega1/02_Spike/tests/browser/app.spec.ts).
- `71f19d7` recoge las pruebas añadidas primero. Fallaron inicialmente 3 casos de servicio (criterio nulo, criterio aplicado y copia del cálculo) y 2 de navegador (acceso desde otra sesión). `0a8a506` incorpora los cambios de comportamiento. La ejecución posterior pasó esos casos y los flujos de historial y falta de precio en escritorio y móvil.
- En la revisión de cierre, `2a983cb` reprodujo tres fallos: pérdida del criterio guardado, inversión del favorito al reintentar y pérdida del precio válido de REE cuando la respuesta de carburantes estaba mal formada. La implementación posterior corrige los tres y permite comprobar el criterio en el historial desde la interfaz.
- `npm test` ejecuta la aceptación local con SQLite y las pruebas de integración con proveedores configurados como dobles. `npm --prefix entrega1/02_Spike run test:acceptance` ejecuta los escenarios con ORS real, incluida la selección de criterio y el guardado de un trayecto real.

EI1048 propone recorrer el servicio de dominio con las dependencias externas reales en aceptación e inyectar dobles en integración. En IT4 se usan ambas vías para comprobar reglas independientes de la disponibilidad de servicios y el comportamiento con alternativas de ruta controladas. [Teoría de EI1048](https://aulavirtual.uji.es/course/section.php?id=1431706)
