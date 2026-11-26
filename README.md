# Vía · EI1039 / EI1048

Aplicación de movilidad del proyecto conjunto de la Universitat Jaume I.

- Ruben Andres Szasz Szasz
- Kilian Escudero Vizcaino
- Ismael Ferrando Paulo


## Entrega 1

La entrega está organizada en [`entrega1/`](entrega1/README.md).

- [Memoria en PDF](entrega1/01_Memoria/Informe_Entrega1_Via.pdf) y [fuente LaTeX editable](entrega1/01_Memoria/Informe_Entrega1_Via.tex).
- [Spike tecnológico](entrega1/02_Spike/README.md) y [comprobación básica de las APIs](entrega1/02_Spike/SPIKE_APIS.md).
- [Mockups editables](entrega1/03_Mockups/), [escenarios de aceptación](entrega1/04_Pruebas/aceptacion.feature) y [trazabilidad](entrega1/04_Pruebas/trazabilidad.md).
- [Material docente](entrega1/05_Material_docente/) y [resultados de comprobación](entrega1/06_Comprobaciones/).

## Entrega 2

- [Informe definitivo de la Entrega 2 (PDF)](output/pdf/Entrega2_Via.pdf)
- [Seguimiento de la entrega](docs/entrega2/seguimiento.md) y [evidencia de ejecución](docs/entrega2/evidencias/pruebas-it01-rojo.txt)

### Pruebas de la iteración 1

Desde la raíz del repositorio, ejecuta estos comandos en PowerShell con Node.js 24:

```powershell
$pruebas = Get-ChildItem tests -Filter '*.aceptacion.test.ts' | Select-Object -ExpandProperty FullName
node --experimental-transform-types --env-file-if-exists=entrega1/02_Spike/.env --test-reporter=spec --test $pruebas
```

El resultado esperado para esta entrega es de **26 pruebas en rojo** y código de salida 1. Los métodos del SUT mínimo lanzan un error de falta de implementación, tal como pide la fase roja de ATDD.

## Iteración 2: pruebas y SUT

Se reproduce el formato ATDD de IT1 para **HU-08, HU-09, HU-10, HU-11, HU-12 y HU-23**: 43 pruebas en fase roja, SUT mínimo, trazabilidad, UML y evidencia de ejecución. Consulta el [informe de IT2](docs/iteracion2/README.md).

```powershell
$pruebas = Get-ChildItem tests/it02 -Filter '*.aceptacion.test.ts' | Select-Object -ExpandProperty FullName
node --experimental-transform-types --test-reporter=spec --test $pruebas
```

El resultado esperado es **0 pruebas aprobadas y 43 fallidas**, con código de salida 1 por falta de implementación. El comando de IT1 conserva sus 26 pruebas.

## Ejecutar la aplicación

Requiere Node.js 24.16 o superior. Desde la raíz.

```sh
npm ci --prefix entrega1/02_Spike
npm run spike
```

Abrir http://localhost:4173. La búsqueda de topónimos y el cálculo de rutas requieren una clave de OpenRouteService. La configuración se explica en el [README del spike](entrega1/02_Spike/README.md).

## Compilar la memoria

```sh
cd entrega1/01_Memoria
pdflatex -interaction=nonstopmode -halt-on-error Informe_Entrega1_Via.tex
pdflatex -interaction=nonstopmode -halt-on-error Informe_Entrega1_Via.tex
```

También se puede usar `tectonic Informe_Entrega1_Via.tex`. GitHub Actions compila el PDF cuando cambian las fuentes o los mockups.

## Documentación

Los [apartados de la memoria](docs/entrega1/00-portada.md) también se pueden leer en Markdown. La fuente de referencia es el archivo LaTeX con sus cinco apartados incluidos. Ejecutar `python3 scripts/exportar_documentacion.py` para actualizar las copias después de editarlo.

La [revisión completa de la Entrega 1](entrega1/06_Comprobaciones/revision-entrega1.md) recoge las correcciones, las comprobaciones y las cuestiones que debe cerrar el equipo.

Los apartados 1 a 5 incorporan la aportación del documento de Drive y los [diez mockups de Figma](https://www.figma.com/design/0X0JpvayI4WsF0QyywWWbs), revisados junto con los escenarios. Las fuentes están en `entrega1/01_Memoria/apartados/` desde la raíz del repositorio.
