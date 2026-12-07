# Vía · EI1039 / EI1048

Aplicación de movilidad del proyecto conjunto de la Universitat Jaume I.
Equipo: Ruben Andres Szasz Szasz, Kilian Escudero Vizcaino e Ismael Ferrando Paulo.

## Entregas e iteraciones

| Entrega | Contenido | Código y evidencias |
| --- | --- | --- |
| [Entrega 1](entrega1/README.md) | Requisitos, historias, escenarios, mockups y spike (IT0). | [Memoria](entrega1/01_Memoria/Informe_Entrega1_Via.pdf) · [Especificación de aceptación](entrega1/04_Pruebas/aceptacion.feature) · [Material docente](entrega1/05_Material_docente/) |
| [Entrega 2](docs/entrega2/seguimiento.md) | Informe, planificación de las cinco iteraciones, patrones de diseño y SUT inicial. | [PDF publicado](output/pdf/Entrega2_Via.pdf) · [Versión original `195ddc1`](https://github.com/Kiliansito/ei1039-ei1048-movilidad/commit/195ddc1) · [IT1 y UML](docs/entrega2/uml-sut-it01.md) · [IT2](docs/iteracion2/README.md) |
| [Entrega 3 · seguimiento](docs/entrega3/README.md) | Implementación y pruebas de IT3 e IT4 para el informe final. | [IT3](docs/iteracion3/README.md) · [IT4](docs/iteracion4/README.md) |

Las suites históricas de [IT1](tests/) e [IT2](tests/it02/) documentan la fase roja del SUT inicial y conservan sus 26 y 43 fallos esperados. La aplicación ejecutable y las pruebas sobre sus servicios están en [`entrega1/02_Spike`](entrega1/02_Spike/README.md), donde empezó el prototipo.

## Ejecutar Vía

Desde la raíz, con Node.js 24.16 o superior.

```sh
npm ci --prefix entrega1/02_Spike
npm start
```

Abrir [http://localhost:4173](http://localhost:4173). La configuración de `ORS_API_KEY` en `entrega1/02_Spike/.env` habilita los topónimos y trayectos reales. [Configuración del proyecto](entrega1/02_Spike/README.md)

## Comprobar el proyecto

| Comando desde la raíz | Qué comprueba |
| --- | --- |
| `npm test` | Pruebas locales, integración con dobles y aceptación de IT3 e IT4 con SQLite para los escenarios que no necesitan servicios remotos. |
| `npm run build` | Tipos del código y de las pruebas, y compilación del cliente. |
| `npm --prefix entrega1/02_Spike run test:e2e` | Flujos web de escritorio y móvil con Playwright. Instalar Chromium con `npm --prefix entrega1/02_Spike exec -- playwright install chromium`. |
| `npm --prefix entrega1/02_Spike run test:acceptance` | Los 52 escenarios del catálogo, con proveedores reales cuando intervienen. Requiere `ORS_API_KEY`. |

Para recuperar los informes editables y las instrucciones de compilación, consultar la [Entrega 1](entrega1/README.md) y el [seguimiento de la Entrega 2](docs/entrega2/seguimiento.md).
