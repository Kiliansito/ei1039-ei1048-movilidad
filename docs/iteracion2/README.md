# Iteración 2: pruebas y SUT

## Trabajo de la segunda iteración

La planificación asigna seis historias a la segunda iteración, con 28 SP y coordinación de Ismael Ferrando: eliminar lugares (HU-08), guardar desde el mapa (HU-09), dar de alta vehículos (HU-10), consultar vehículos (HU-11), eliminarlos (HU-12) y fijar el transporte predeterminado (HU-23).

Se mantiene el formato de la IT1: TypeScript, `node:test`, aserciones de `node:assert/strict`, nombres `operacion_condicion_resultado`, comentarios Dado/Cuando/Entonces, referencias E/PA y SQLite en memoria con cierre al terminar cada prueba. Los métodos nuevos del SUT lanzan errores de falta de implementación para conservar la fase roja de ATDD.

Las 43 pruebas cubren los 29 escenarios de las tablas de la Entrega 1 y añaden 14 variantes de las reglas y del análisis. Los archivos de IT2 están en `tests/it02/` para que el comando original de IT1 siga ejecutando sus 26 pruebas.

| Historia | SP | Pruebas | Código |
| --- | --- | --- | --- |
| HU-08 | 5 | 6 | [Eliminar lugar](../../tests/it02/eliminar-lugar.aceptacion.test.ts) |
| HU-09 | 5 | 7 | [Guardar desde el mapa](../../tests/it02/guardar-desde-mapa.aceptacion.test.ts) |
| HU-10 | 5 | 11 | [Registrar vehículo](../../tests/it02/registrar-vehiculo.aceptacion.test.ts) |
| HU-11 | 3 | 5 | [Consultar vehículos](../../tests/it02/consultar-vehiculos.aceptacion.test.ts) |
| HU-12 | 5 | 6 | [Eliminar vehículo](../../tests/it02/eliminar-vehiculo.aceptacion.test.ts) |
| HU-23 | 5 | 8 | [Transporte predeterminado](../../tests/it02/transporte-predeterminado.aceptacion.test.ts) |
| **Total** | **28** | **43** | **0 pasan, 43 fallan por falta de implementación** |

## Cómo ejecutar las pruebas

Desde la raíz del repositorio, con Node.js 24 y PowerShell:

```powershell
$pruebas = Get-ChildItem tests/it02 -Filter '*.aceptacion.test.ts' | Select-Object -ExpandProperty FullName
node --experimental-transform-types --test-reporter=spec --test $pruebas
```

El código de salida esperado en fase roja es 1. La [evidencia de ejecución](evidencias/pruebas-it02-rojo.txt) identifica la versión de Node, la fecha, la rama, el commit base y las huellas SHA-256 de los archivos ejecutados. Las pruebas no requieren claves ni proveedores externos. E-11-I2 prepara un servidor HTTP local que corta la conexión y exige comprobar un intento de conexión cuando se implemente el cliente.

Para ejecutar IT1 e IT2 juntas:

```powershell
$pruebas = Get-ChildItem tests -Recurse -Filter '*.aceptacion.test.ts' | Select-Object -ExpandProperty FullName
node --experimental-transform-types --env-file-if-exists=entrega1/02_Spike/.env --test-reporter=spec --test $pruebas
```

En fase roja se esperan 69 fallos: 26 de IT1 y 43 de IT2. Los casos válidos de rutas de IT1 necesitarán `ORS_API_KEY` cuando se implemente el servicio, según sus instrucciones originales.

## Ejemplos de pruebas de aceptación

PA-08-V prepara Centro y UJI de Ana, Estación de Luis, un extremo reciente y una copia histórica. Después de eliminar Centro comprueba que UJI y Estación siguen guardados, se limpia solo el extremo eliminado y se conserva la copia histórica. La consulta posterior ya no debe ofrecer Centro para una nueva ruta.

PA-23-I prepara Compacto como transporte predeterminado de Ana y Furgoneta de Luis. El intento de fijar Furgoneta debe rechazarse como elemento no disponible y conservar todas las tablas. Esta comprobación evita confundir un rechazo correcto con una operación que modifica preferencias antes de fallar.

Cada prueba contiene la preparación, la llamada y sus aserciones completas en el archivo enlazado. La [trazabilidad](trazabilidad.md) relaciona todos los escenarios originales y las variantes con el SUT.

## SUT y dependencias

- [ServicioLugares](../../src/ServicioLugares.ts): añade `eliminarLugar` y `guardarDesdeMapa`.
- [ServicioVehiculos](../../src/ServicioVehiculos.ts): añade registro, consulta y eliminación.
- [ClienteVehiculos](../../src/ClienteVehiculos.ts): permite expresar la consulta con fallo de conexión.
- [ServicioPreferencias](../../src/ServicioPreferencias.ts): fija el transporte y prepara una planificación nueva con una selección puntual opcional.
- [Datos de IT2](../../tests/it02/datos-iteracion2.ts): amplían la preparación de IT1 con vehículos, preferencias e historial.

El [UML del SUT](uml-sut-it02.md) muestra las firmas y las relaciones. Los constructores reciben dependencias sin realizar operaciones. El esquema de las pruebas conserva las cinco columnas de `lugares` de IT1. Las referencias recientes y el vehículo predeterminado admiten `NULL`; el historial guarda una copia JSON independiente de los registros originales.

## Dependencias entre iteraciones y alcance

HU-19 se desarrollará en IT4. Para HU-08 y HU-12 se inserta directamente una copia histórica con geometría, métricas, fecha y datos originales; las pruebas exigen conservarla al borrar. Se sigue la política RD-34 del informe, que continúa pendiente de confirmación con el profesorado.

HU-22 incorporará las acciones de marcar y desmarcar favoritos en IT4. HU-11 prepara marcas directamente y comprueba la prioridad, la estabilidad y los identificadores distintos aunque coincidan los nombres. HU-12 y HU-23 comparten la misma referencia predeterminada y verifican su limpieza y la posibilidad de elegir otro vehículo.

Estas pruebas ejercitan el contrato de servicios, igual que IT1. En HU-09, el servicio recibe la posición final del selector: el caso RD-36 comprueba su persistencia, sin automatizar el arrastre del marcador. La disponibilidad de un lugar o vehículo se comprueba mediante su consulta para selección. La interfaz y sus gestos requieren las comprobaciones siguientes cuando se implemente:

- [ ] Seleccionar Centro en el mapa, mover el marcador a UJI y comprobar que se guarda la posición final.
- [ ] Completar el alta usando únicamente el teclado mediante el formulario por coordenadas (RD-37).
- [ ] Cancelar los diálogos de alta y borrado y comprobar que la interfaz conserva el estado.
- [ ] Borrar un extremo reciente y comprobar que desaparece del selector del planificador.
- [ ] Borrar el vehículo predeterminado y comprobar que la interfaz indica que debe elegirse otro si se quiere calcular el coste.

La implementación funcional y esas comprobaciones de interfaz quedan pendientes; esta entrega reproduce las pruebas y el SUT mínimo en fase roja de IT1.

## Fuentes

Historias, reglas y tablas de escenarios: [Entrega 1](../entrega1/04-historias-escenarios-aceptacion.md). Reparto, puntos y dependencias: planificación de las páginas 5 y 6 del [informe de la Entrega 2](../../output/pdf/Entrega2_Via.pdf). Formato de referencia: [pruebas y SUT de IT1](../entrega2/pruebas-sut.tex) y sus archivos de `tests/` y `src/`.
