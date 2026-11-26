# UML del SUT de la IT2

Diagrama de clases del sistema bajo prueba en fase roja de ATDD. Se representan las operaciones de IT2 y las consultas de IT1 utilizadas para comprobar el resultado.

```mermaid
classDiagram
    direction TB
    class ServicioLugares {
        +constructor(baseDeDatos: DatabaseSync)
        +eliminarLugar(token: string, identificador: string, confirmado: boolean) void
        +guardarDesdeMapa(token: string, datos: AltaMapa) Lugar_o_null
        +consultarLugares(token: string) Lugar[]
    }
    class ServicioVehiculos {
        +constructor(baseDeDatos: DatabaseSync)
        +registrarVehiculo(token: string, datos: DatosVehiculo) Vehiculo
        +consultarVehiculos(token: string) Vehiculo[]
        +eliminarVehiculo(token: string, identificador: string, confirmado: boolean) void
    }
    class ClienteVehiculos {
        +constructor(urlBase: string)
        +consultarVehiculos(token: string) Promise~Vehiculo[]~
    }
    class ServicioPreferencias {
        +constructor(baseDeDatos: DatabaseSync)
        +fijarTransporte(token: string, transporte: Transporte) void
        +prepararPlanificacion(token: string, seleccionPuntual?: Transporte) Transporte
    }
    class DatabaseSync {
        <<SQLite>>
    }
    ServicioLugares ..> DatabaseSync
    ServicioVehiculos ..> DatabaseSync
    ServicioPreferencias ..> DatabaseSync
    ClienteVehiculos ..> ServicioVehiculos : tipo Vehiculo
```

| Historia | Operación | Entrada y resultado |
| --- | --- | --- |
| HU-08 | `ServicioLugares.eliminarLugar` | Token, identificador y confirmación. El borrado confirmado afecta solo al lugar propio; limpia su referencia reciente y conserva el historial. Cancelar conserva el estado. |
| HU-09 | `ServicioLugares.guardarDesdeMapa` | Token y `AltaMapa`: nombre, `punto` (`Coordenadas` o `null`) y confirmación. Devuelve `Lugar` al guardar o `null` al cancelar. Un punto ausente confirmado es un error. |
| HU-10 | `ServicioVehiculos.registrarVehiculo` | Token y `DatosVehiculo`: nombre, tipo, consumo y unidad. Devuelve el vehículo con identificador y estado de favorito. |
| HU-11 | `ServicioVehiculos.consultarVehiculos` | Token. Devuelve vehículos propios, con favoritos primero. Una cuenta sin vehículos recibe `[]`; una sesión caducada recibe un error. |
| HU-11, E-11-I2 | `ClienteVehiculos.consultarVehiculos` | Token y URL recibida en el constructor. La prueba exige un aviso de conexión y un intento HTTP real al servidor local. |
| HU-12 | `ServicioVehiculos.eliminarVehiculo` | Token, identificador y confirmación. Conserva las copias históricas y limpia la referencia predeterminada solo si corresponde. |
| HU-23 | `ServicioPreferencias.fijarTransporte` | Token y `Transporte`: modo y `identificadorVehiculo`, que puede ser `null`. Coche admite planificar sin vehículo para consultar solo la ruta (RD-55). |
| HU-23 | `ServicioPreferencias.prepararPlanificacion` | Token y selección puntual opcional. Devuelve el transporte inicial sin modificar la preferencia guardada. |

`Coordenadas` y `Lugar` se reutilizan de IT1. `DatosVehiculo` y `Vehiculo` se exportan desde `ServicioVehiculos.ts`; `Transporte`, desde `ServicioPreferencias.ts`. `AltaMapa` y `Lugar_o_null` abrevian en el diagrama los tipos escritos en línea en TypeScript. Las clases se coordinan mediante la misma base de datos; el diagrama no presupone llamadas entre servicios que el SUT todavía no implementa.
