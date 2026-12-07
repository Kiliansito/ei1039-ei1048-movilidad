# Entrega 3 · Seguimiento para el informe final

Este seguimiento recoge las historias de IT3 e IT4 y los resultados que se pueden incorporar a la memoria final. La numeración de las entregas y el contenido del informe se describen en la metodología del proyecto y en el Aula Virtual. [Metodología](../../entrega1/05_Material_docente/Proyecto_metodologia_y_criterios.pdf) · [Aula Virtual de EI1048](https://aulavirtual.uji.es/course/view.php?id=88136)

| Iteración | Alcance del equipo | Evidencia |
| --- | --- | --- |
| IT0 | Spike funcional con React, Leaflet, TypeScript, SQLite y servicios públicos. | [Entrega 1](../../entrega1/README.md) |
| IT1 | HU-01, HU-02, HU-05, HU-07 y HU-14. | [Entrega 2](../entrega2/seguimiento.md) · 26 pruebas en rojo del SUT inicial. |
| IT2 | HU-08, HU-09, HU-10, HU-11, HU-12 y HU-23. | [IT2](../iteracion2/README.md) · 43 pruebas en rojo del SUT inicial. |
| IT3 | HU-06, HU-13, HU-15, HU-16 y HU-17. | [IT3](../iteracion3/README.md) · trazabilidad, cambios e historial ATDD. |
| IT4 | HU-18, HU-19, HU-20, HU-21 y HU-22. | [IT4](../iteracion4/README.md) · trazabilidad, cambios e historial ATDD. |
| IT5 | HU-03, HU-04, HU-24, HU-25 y HU-26. | [Planificación, pp. 5–6](../../output/pdf/Entrega2_Via.pdf). |

## Diseño de la versión de IT4

El ViewModel observable mantiene el estado de React y separa las peticiones HTTP de las vistas. La fachada de movilidad coordina cálculo y persistencia. Los adaptadores convierten las respuestas de ORS, MITECO y REE al dominio. Strategy separa la estimación por forma de transporte y los decoradores de caché limitan las consultas a rutas y precios. Los patrones se pueden contrastar con [la propuesta de la Entrega 2](../entrega2/patrones-diseno.tex) y [los seminarios de EI1039](https://aulavirtual.uji.es/course/view.php?id=87296).

```mermaid
classDiagram
    ViewModel --> HttpApi : JSON
    HttpApi --> MobilityService
    MobilityService --> RoutingPort : geometría y métricas
    MobilityService --> GeocodingPort : candidatos
    MobilityService --> PricePort : precios y procedencia
    MobilityService --> RepositoryPort : estado e historial
    MobilityService --> Estimate : coste y calorías
    OrsAdapter ..|> GeocodingPort
    OrsAdapter ..|> RoutingPort
    CachedRouting ..|> RoutingPort
    CachedRouting --> RoutingPort
    PublicPrices ..|> PricePort
    CachedPrices ..|> PricePort
    CachedPrices --> PricePort
    SqliteRepository ..|> RepositoryPort
```

## Uso de IA generativa

El equipo solicitó a OpenAI Codex localizar IT3 e IT4, usar el material docente y ordenar GitHub. Codex contrastó la planificación con el código existente, propuso y ejecutó pruebas que reproducían los fallos, implementó los cambios y documentó los resultados. El análisis distinguió las suites históricas en rojo, la aplicación operativa procedente del spike y las pruebas locales y externas. Los proveedores dobles dan resultados repetibles pero no acreditan el funcionamiento de ORS real. Los coordinadores que figuran en las iteraciones proceden de la planificación del equipo.

## Resultado de la verificación

El 7 de diciembre de 2026 se compiló el cliente y pasaron 47 pruebas locales, 18 de integración con dobles, 14 de aceptación con SQLite y 34 de navegador (17 flujos en dos perfiles). También se reprodujeron los 26 y 43 fallos esperados del SUT inicial. La consulta real a REE pasó y el REST de MITECO devolvió HTTP 503. Quedan pendientes los escenarios con OpenRouteService real, que requieren `ORS_API_KEY`. [Catálogo de carburantes de MITECO](https://catalogo.datosabiertos.miteco.gob.es/catalogo/es/dataset/214e0895-b3aa-4662-8ebe-18134c21fb45/resource/fd2c73b4-c71e-474e-85fb-e572fb090718)
