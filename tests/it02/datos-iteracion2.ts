import type { TestContext as ContextoPrueba } from "node:test";
import { prepararBaseDeLugares } from "../datos-lugares.ts";

export { centro, uji, tokenDeAna } from "../datos-lugares.ts";
export const compacto = { nombre: "Compacto", tipo: "gasolina", consumo: 6, unidad: "l/100 km" } as const;
export const electrico = { nombre: "Eléctrico", tipo: "electrico", consumo: 15, unidad: "kWh/100 km" } as const;

export function prepararBaseDeIteracion2(contexto: ContextoPrueba) {
  const base = prepararBaseDeLugares();
  contexto.after(() => base.close());
  // Amplía los datos de IT1 sin llamar a las operaciones aún sin implementar.
  base.exec(`
    PRAGMA foreign_keys = ON;
    INSERT INTO cuentas VALUES ('cuenta-luis', 'Luis', 'luis@example.com', 'hash-de-prueba');
    CREATE TABLE vehiculos (
      identificador TEXT PRIMARY KEY,
      identificador_cuenta TEXT NOT NULL REFERENCES cuentas(identificador),
      nombre TEXT NOT NULL,
      tipo TEXT NOT NULL,
      consumo REAL NOT NULL,
      unidad TEXT NOT NULL,
      favorito INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE preferencias (
      identificador_cuenta TEXT PRIMARY KEY REFERENCES cuentas(identificador),
      modo TEXT NOT NULL,
      identificador_vehiculo TEXT REFERENCES vehiculos(identificador) ON DELETE SET NULL,
      origen_reciente TEXT REFERENCES lugares(identificador) ON DELETE SET NULL,
      destino_reciente TEXT REFERENCES lugares(identificador) ON DELETE SET NULL
    );
    CREATE TABLE rutas_guardadas (
      identificador TEXT PRIMARY KEY,
      identificador_cuenta TEXT NOT NULL REFERENCES cuentas(identificador),
      copia_historica TEXT NOT NULL
    );
    INSERT INTO preferencias VALUES ('cuenta-ana', 'aPie', NULL, NULL, NULL);
    INSERT INTO preferencias VALUES ('cuenta-luis', 'bicicleta', NULL, NULL, NULL);
  `);
  return base;
}

type Base = ReturnType<typeof prepararBaseDeIteracion2>;

export function prepararLugares(base: Base) {
  base.exec(`
    INSERT INTO lugares VALUES ('centro', 'cuenta-ana', 'Centro', 39.9864, -0.0513);
    INSERT INTO lugares VALUES ('uji', 'cuenta-ana', 'UJI', 39.9946, -0.0684);
    INSERT INTO lugares VALUES ('estacion', 'cuenta-luis', 'Estación', 39.9886, -0.0541);
    UPDATE preferencias SET origen_reciente = 'centro', destino_reciente = 'uji'
      WHERE identificador_cuenta = 'cuenta-ana';
  `);
}

export function prepararVehiculos(base: Base) {
  const insertar = base.prepare("INSERT INTO vehiculos VALUES (?, ?, ?, ?, ?, ?, ?)");
  insertar.run("compacto", "cuenta-ana", compacto.nombre, compacto.tipo, compacto.consumo, compacto.unidad, 0);
  insertar.run("electrico", "cuenta-ana", electrico.nombre, electrico.tipo, electrico.consumo, electrico.unidad, 1);
  insertar.run("furgoneta", "cuenta-luis", "Furgoneta", "diesel", 8, "l/100 km", 1);
  base.exec(`
    UPDATE preferencias SET modo = 'coche', identificador_vehiculo = 'compacto'
      WHERE identificador_cuenta = 'cuenta-ana';
    UPDATE preferencias SET modo = 'coche', identificador_vehiculo = 'furgoneta'
      WHERE identificador_cuenta = 'cuenta-luis';
  `);
}

export function prepararHistorial(base: Base) {
  // HU-19 se desarrolla en IT4. Esta copia no depende de las filas originales.
  const copia = {
    nombre: "Camino a clase",
    origen: { nombre: "Centro", latitud: 39.9864, longitud: -0.0513 },
    destino: { nombre: "UJI", latitud: 39.9946, longitud: -0.0684 },
    vehiculo: { ...compacto },
    geometria: [{ latitud: 39.9864, longitud: -0.0513 }, { latitud: 39.9946, longitud: -0.0684 }],
    distanciaMetros: 2400,
    duracionSegundos: 360,
    fechaCalculo: "2026-11-16T10:00:00Z",
  };
  base.prepare("INSERT INTO rutas_guardadas VALUES (?, ?, ?)")
    .run("camino", "cuenta-ana", JSON.stringify(copia));
}

export function consultarEstado(base: Base) {
  // Permite comprobar que un rechazo o una cancelación conserva todas las tablas.
  return Object.fromEntries(["cuentas", "sesiones", "lugares", "vehiculos", "preferencias", "rutas_guardadas"]
    .map((tabla) => [tabla, base.prepare(`SELECT * FROM ${tabla} ORDER BY 1`).all()]));
}
