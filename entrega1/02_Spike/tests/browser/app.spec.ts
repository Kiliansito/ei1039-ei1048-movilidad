import { test, expect, type Page, type TestInfo } from "@playwright/test";
const password = "RutaSegura2026";
const emailFor = (info: TestInfo) =>
  `ana-${info.testId.replace(/[^a-z0-9]/gi, "").slice(-20)}-${info.project.name}@example.com`;
test.beforeEach(async ({ page }, info) => {
  await page.setExtraHTTPHeaders({
    "X-Via-Test-Scope": info.testId + info.project.name,
  });
});
test.afterEach(async ({ page }) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
async function shot(page: Page, code: string, info: TestInfo) {
  await page.screenshot({
    path: info.outputPath(`${code}.png`),
    fullPage: true,
  });
}
async function register(page: Page, info: TestInfo) {
  await page.goto("/");
  const form = page.getByRole("form", {
    name: "Crear una cuenta",
    exact: true,
  });
  await form.getByLabel("Nombre", { exact: true }).fill("Ana");
  await form.getByLabel("Correo electrónico").fill(emailFor(info));
  await form.getByLabel("Contraseña", { exact: true }).fill(password);
  await form.getByRole("button", { name: "Crear cuenta", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Nuevo lugar de interés", exact: true }),
  ).toBeVisible();
}
async function addPlace(page: Page, name: string, lat: string, lon: string) {
  await page.getByRole("link", { name: "Lugares", exact: true }).click();
  await page.getByRole("link", { name: "Añadir lugar", exact: true }).click();
  await page.getByRole("tab", { name: "Coordenadas", exact: true }).click();
  await page.getByLabel("Nombre del lugar").fill(name);
  await page.getByLabel("Latitud", { exact: true }).fill(lat);
  await page.getByLabel("Longitud", { exact: true }).fill(lon);
  await page
    .getByRole("button", { name: "Guardar lugar", exact: true })
    .click();
  await expect(
    page.getByRole("status").filter({ hasText: "Lugar guardado." }),
  ).toBeVisible();
}
async function endpoints(page: Page) {
  await addPlace(page, "Centro", "39.9864", "-0.0513");
  await addPlace(page, "UJI", "39.9946", "-0.0684");
}
async function vehicle(page: Page) {
  await page.getByRole("link", { name: "Vehículos", exact: true }).click();
  const form = page.getByRole("form", { name: "Añadir o editar vehículo" });
  await form.getByLabel("Nombre", { exact: true }).fill("Compacto");
  await form.getByLabel("Consumo (l/100 km)").fill("6");
  await form
    .getByRole("button", { name: "Guardar vehículo", exact: true })
    .click();
  await expect(page.getByRole("listitem")).toContainText("Compacto");
}
async function plan(page: Page, mode = "foot") {
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await page
    .getByLabel("Origen guardado", { exact: true })
    .selectOption({ label: "Centro" });
  await page
    .getByLabel("Destino guardado", { exact: true })
    .selectOption({ label: "UJI" });
  await page
    .getByLabel("Modo de transporte", { exact: true })
    .selectOption(mode);
  if (mode === "car")
    await page
      .getByLabel("Vehículo opcional", { exact: true })
      .selectOption({ label: "Compacto · Gasolina · 6 l/100 km" });
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Resultado del trayecto", exact: true }),
  ).toBeVisible();
}
async function save(page: Page) {
  await page.getByLabel("Nombre para guardar la ruta").fill("Camino a clase");
  await page.getByRole("button", { name: "Guardar ruta", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Ruta guardada", exact: true }),
  ).toBeDisabled();
}

test("M01 registro y acceso comparten la pantalla y un correo duplicado conserva los campos", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("form", { name: "Crear una cuenta", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("form", { name: "Iniciar sesión", exact: true }),
  ).toBeVisible();
  await shot(page, "M01", info);
  await register(page, info);
  await page.getByRole("link", { name: "Mi cuenta", exact: true }).click();
  await page
    .getByRole("button", { name: "Cerrar sesión", exact: true })
    .click();
  const form = page.getByRole("form", {
    name: "Crear una cuenta",
    exact: true,
  });
  await form.getByLabel("Nombre", { exact: true }).fill("Ana");
  await form.getByLabel("Correo electrónico").fill(emailFor(info));
  await form.getByLabel("Contraseña").fill(password);
  await form.getByRole("button", { name: "Crear cuenta", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(
    "correo ya está registrado",
  );
  await expect(form.getByLabel("Correo electrónico")).toHaveValue(
    emailFor(info),
  );
});
test("M02 una contraseña incorrecta no borra la cuenta y permite cancelar", async ({
  page,
}, info) => {
  await register(page, info);
  await page.getByRole("link", { name: "Mi cuenta", exact: true }).click();
  await page
    .getByRole("button", { name: "Eliminar mi cuenta", exact: true })
    .click();
  await page.getByLabel("Confirma tu contraseña").fill("OtraClave2026");
  await page
    .getByRole("button", {
      name: "Confirmar eliminación de cuenta",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toHaveText("Contraseña incorrecta.");
  await shot(page, "M02", info);
  await page.getByRole("button", { name: "Cancelar", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Mi cuenta", exact: true }),
  ).toBeVisible();
});
test("M03 guarda coordenadas, exige seleccionar un resultado y permite elegir en el mapa", async ({
  page,
}, info) => {
  await register(page, info);
  await page.getByLabel("Nombre del lugar").fill("Borrador por coordenadas");
  await page.getByLabel("Latitud", { exact: true }).fill("40");
  await page.getByLabel("Longitud", { exact: true }).fill("-1");
  await page.getByRole("tab", { name: "Topónimo", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Guardar lugar", exact: true }),
  ).toBeDisabled();
  await page.getByLabel("Buscar un topónimo").fill("Castellón");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Guardar lugar", exact: true }),
  ).toBeDisabled();
  await page
    .getByRole("button", {
      name: "Seleccionar Estación de Castellón",
      exact: true,
    })
    .click();
  await expect(page.getByLabel("Latitud", { exact: true })).toHaveValue(
    "39.988",
  );
  await page.getByLabel("Nombre del lugar").fill("Estación");
  await shot(page, "M03", info);
  await page
    .getByRole("button", { name: "Guardar lugar", exact: true })
    .click();
  await page.getByRole("tab", { name: "Mapa", exact: true }).click();
  await page.locator(".map").click({ position: { x: 100, y: 100 } });
  await page.getByLabel("Nombre del lugar").fill("Punto del mapa");
  await expect(page.getByLabel("Latitud", { exact: true })).not.toHaveValue("");
  await page
    .getByRole("button", { name: "Guardar lugar", exact: true })
    .click();
  await page.getByRole("link", { name: "Lugares", exact: true }).click();
  await expect(page.getByRole("listitem")).toHaveCount(2);
});
test("M04 busca, ordena favoritos, cancela el borrado y selecciona un origen", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.getByRole("link", { name: "Lugares", exact: true }).click();
  await page
    .getByRole("button", { name: "Marcar como favoritos UJI", exact: true })
    .click();
  await expect(page.getByRole("listitem").first()).toContainText("UJI");
  await page.getByLabel("Buscar en mis lugares").fill("Centro");
  await expect(page.getByRole("listitem")).toHaveCount(1);
  await page.getByLabel("Buscar en mis lugares").fill("");
  const centro = page.getByRole("listitem").filter({ hasText: "Centro" });
  await centro.getByRole("button", { name: "Eliminar", exact: true }).click();
  await shot(page, "M04", info);
  await centro.getByRole("button", { name: "Cancelar", exact: true }).click();
  await centro
    .getByRole("button", { name: "Usar como origen", exact: true })
    .click();
  await expect(page.getByLabel("Origen guardado")).toHaveValue(/.+/);
});
test("M05 edita el consumo y cambia las unidades al elegir un eléctrico", async ({
  page,
}, info) => {
  await register(page, info);
  await vehicle(page);
  await page.getByRole("button", { name: "Editar", exact: true }).click();
  await page.getByLabel("Consumo (l/100 km)").fill("5.5");
  await page
    .getByRole("button", { name: "Guardar cambios", exact: true })
    .click();
  await expect(page.getByRole("listitem")).toContainText("5,5 l/100 km");
  await page.getByRole("button", { name: "Editar", exact: true }).click();
  await page.getByLabel("Tipo", { exact: true }).selectOption("electric");
  await expect(page.getByLabel("Consumo (kWh/100 km)")).toBeVisible();
  await shot(page, "M05", info);
  await page
    .getByRole("button", { name: "Cancelar edición", exact: true })
    .click();
});
test("M06 y M07 calculan con el vehículo elegido y guardan el resultado", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await vehicle(page);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await shot(page, "M06", info);
  await plan(page, "car");
  await expect(page.locator(".summary")).toContainText("0,96 €");
  await expect(page.locator(".map .leaflet-overlay-pane path")).toBeVisible();
  await shot(page, "M07", info);
  await save(page);
});
test("un fallo de rutas conserva los campos y no cambia el último trayecto guardado", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await page.getByLabel("Origen guardado").selectOption({ label: "Centro" });
  await page.getByLabel("Destino guardado").selectOption({ label: "UJI" });
  await page.getByLabel("Modo de transporte").selectOption("foot");
  const before = await page.request.get("/api/state").then((r) => r.json());
  await page.route("**/api/plan", (r) =>
    r.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Proveedor no disponible." }),
    }),
  );
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(page.getByRole("alert")).toHaveText("Proveedor no disponible.");
  const after = await page.request.get("/api/state").then((r) => r.json());
  expect(after.preferences).toEqual(before.preferences);
  await expect(page.getByLabel("Destino guardado")).not.toHaveValue("");
});
test("un origen y destino iguales no alteran las preferencias", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await page.getByLabel("Origen guardado").selectOption({ label: "Centro" });
  await page.getByLabel("Destino guardado").selectOption({ label: "Centro" });
  await page.getByLabel("Modo de transporte").selectOption("foot");
  const before = await page.request.get("/api/state").then((r) => r.json());
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(page.getByRole("alert")).toHaveText(
    "Elige dos lugares diferentes.",
  );
  const after = await page.request.get("/api/state").then((r) => r.json());
  expect(after.preferences).toEqual(before.preferences);
});
test("M08 recupera la copia histórica y permite buscar y cancelar su eliminación", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await plan(page);
  await save(page);
  await page.getByRole("link", { name: "Rutas", exact: true }).click();
  await page.getByLabel("Buscar en mis rutas").fill("clase");
  await expect(page.getByRole("listitem")).toHaveCount(1);
  await page.getByRole("button", { name: "Ver detalle", exact: true }).click();
  await expect(
    page.getByText("Cálculo histórico", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Criterio aplicado: Más rápida", { exact: true }),
  ).toBeVisible();
  await shot(page, "M08", info);
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();
  await page.getByRole("button", { name: "Cancelar", exact: true }).click();
  await page.reload();
  await expect(page.getByRole("listitem")).toContainText("Camino a clase");
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();
  await page
    .getByRole("button", { name: "Confirmar eliminación", exact: true })
    .click();
  await expect(page.getByRole("listitem")).toHaveCount(0);
});

test("HU-19 un cálculo solo se puede guardar desde la sesión que lo realizó", async ({
  page,
  playwright,
}, info) => {
  await register(page, info);
  await endpoints(page);
  const finished = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/plan") &&
      response.request().method() === "POST",
  );
  await plan(page);
  const { planId } = await (await finished).json();
  const secondSession = await playwright.request.newContext({
    baseURL: page.url(),
    extraHTTPHeaders: {
      "X-Via-Client": "web",
      "X-Via-Test-Scope": info.testId + info.project.name,
    },
  });
  try {
    const login = await secondSession.post("/api/auth/login", {
      data: { email: emailFor(info), password },
    });
    expect(login.ok()).toBe(true);
    const rejected = await secondSession.post("/api/routes", {
      data: { planId, index: 0, name: "Otro cálculo" },
    });
    expect(rejected.status()).toBe(400);
    await save(page);
  } finally {
    await secondSession.dispose();
  }
});
test("M09 guarda valores predeterminados y cancela una edición sin guardarla", async ({
  page,
}, info) => {
  await register(page, info);
  await page.getByRole("link", { name: "Preferencias", exact: true }).click();
  await page.getByLabel("Transporte predeterminado").selectOption("bike");
  await page.getByLabel("Criterio predeterminado").selectOption("shortest");
  await page
    .getByRole("button", { name: "Guardar preferencias", exact: true })
    .click();
  await shot(page, "M09", info);
  await page.getByLabel("Peso para estimar calorías (kg)").fill("80");
  await page.getByRole("button", { name: "Cancelar", exact: true }).click();
  await expect(page.getByLabel("Peso para estimar calorías (kg)")).toHaveValue(
    "70",
  );
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await expect(page.getByLabel("Modo de transporte")).toHaveValue("bike");
  await expect(page.getByLabel("Criterio", { exact: true })).toHaveValue(
    "shortest",
  );
});
test("M10 muestra los datos recuperados después de iniciar sesión", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.getByRole("link", { name: "Mi cuenta", exact: true }).click();
  await page
    .getByRole("button", { name: "Cerrar sesión", exact: true })
    .click();
  const form = page.getByRole("form", { name: "Iniciar sesión", exact: true });
  await form.getByLabel("Correo electrónico").fill(emailFor(info));
  await form.getByLabel("Contraseña").fill(password);
  await form.getByRole("button", { name: "Entrar", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Tu estado recuperado", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("recovered-places")).toContainText("Centro");
  await expect(page.getByTestId("recovered-places")).toContainText("UJI");
  await shot(page, "M10", info);
  await page
    .getByRole("link", { name: "Continuar planificación", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "¿Adónde vamos?", exact: true }),
  ).toBeVisible();
});
test("un fallo de carga muestra un error recuperable y no una colección vacía", async ({
  page,
}) => {
  await page.route("**/api/health", (r) =>
    r.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: "No se pueden recuperar los datos guardados.",
      }),
    }),
  );
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Reintentar", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Todavía no hay lugares guardados.", { exact: true }),
  ).not.toBeVisible();
  await page.unroute("**/api/health");
  await page.getByRole("button", { name: "Reintentar", exact: true }).click();
  await expect(
    page.getByRole("form", { name: "Crear una cuenta", exact: true }),
  ).toBeVisible();
});

test("los precios se muestran sin vehículos y el coche puede calcularse y guardarse sin estimar coste", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  const prices = page.getByRole("region", { name: "Precios de la energía" });
  await expect(prices.getByText("1,6 €/l", { exact: true })).toBeVisible();
  await expect(prices.getByText("1,5 €/l", { exact: true })).toBeVisible();
  await expect(prices.getByText("0,2 €/kWh", { exact: true })).toBeVisible();
  await page.getByLabel("Origen guardado").selectOption({ label: "Centro" });
  await page.getByLabel("Destino guardado").selectOption({ label: "UJI" });
  await page.getByLabel("Modo de transporte").selectOption("car");
  await page.getByLabel("Vehículo opcional").selectOption("");
  await expect(page.getByLabel("Vehículo opcional")).toHaveValue("");
  await page.getByLabel("Criterio", { exact: true }).selectOption("cheapest");
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Resultado del trayecto", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".summary")).toContainText("Coste no disponible");
  await expect(
    page.getByText(
      "No se puede comparar el coste sin un vehículo y un precio disponible. Las alternativas se ordenan por distancia.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Selecciona un vehículo para estimar el coste con su consumo.",
    ),
  ).toBeVisible();
  await save(page);
  await page.getByRole("link", { name: "Rutas", exact: true }).click();
  await expect(page.getByRole("listitem")).toContainText("Coste no disponible");
  await page.getByRole("button", { name: "Ver detalle", exact: true }).click();
  await expect(
    page.getByText("Criterio aplicado: Más corta (solicitado: Más económica)", {
      exact: true,
    }),
  ).toBeVisible();
  const state = await page.request.get("/api/state").then((r) => r.json());
  expect(state.vehicles).toHaveLength(0);
  expect(state.routes[0].cost).toBeNull();
  await shot(page, "Vehiculo-opcional", info);
});

test("un fallo al consultar los precios permite seguir calculando sin vehículo", async ({
  page,
}, info) => {
  await register(page, info);
  await endpoints(page);
  await page.route("**/api/prices", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Precios no disponibles." }),
    }),
  );
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Precios de la energía" }),
  ).toContainText("Precios no disponibles.");
  await page.getByLabel("Origen guardado").selectOption({ label: "Centro" });
  await page.getByLabel("Destino guardado").selectOption({ label: "UJI" });
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Resultado del trayecto", exact: true }),
  ).toBeVisible();
});

test("Explorar busca ambos extremos y calcula con el coche de referencia sin guardar lugares ni vehículos", async ({
  page,
}, info) => {
  await register(page, info);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await page.route("**/api/search?*", (route) => {
    const q = new URL(route.request().url()).searchParams.get("q");
    return route.fulfill({
      contentType: "application/json",
      body: JSON.stringify(
        q === "Centro"
          ? [{ name: "Centro de Castellón", lat: 39.9864, lon: -0.0513 }]
          : [{ name: "Universitat Jaume I", lat: 39.9946, lon: -0.0684 }],
      ),
    });
  });
  await expect(page.getByLabel("Vehículo opcional")).toHaveValue("reference");
  await expect(page.getByLabel("Consumo de referencia (l/100 km)")).toHaveValue(
    "6",
  );
  await page
    .getByRole("textbox", { name: "Buscar origen", exact: true })
    .fill("Centro");
  await page
    .getByRole("button", { name: "Buscar origen", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Centro de Castellón", exact: true })
    .click();
  await page
    .getByRole("textbox", { name: "Buscar destino", exact: true })
    .fill("Universitat Jaume I");
  await page
    .getByRole("textbox", { name: "Buscar destino", exact: true })
    .press("Enter");
  await page
    .getByRole("button", { name: "Universitat Jaume I", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Centro de Castellón a Universitat Jaume I",
    }),
  ).toBeVisible();
  await expect(page.locator(".summary")).toContainText("0,96 €");
  await expect(
    page.getByText(
      "Referencia orientativa. Puedes cambiar el consumo desde Explorar.",
    ),
  ).toBeVisible();
  await save(page);
  await page.reload();
  const state = await page.request.get("/api/state").then((r) => r.json());
  expect(state.places).toHaveLength(0);
  expect(state.vehicles).toHaveLength(0);
  expect(state.routes[0].vehicle.reference).toBe(true);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "Buscar origen", exact: true }),
  ).toHaveValue("Centro de Castellón");
  await expect(
    page.getByRole("textbox", { name: "Buscar destino", exact: true }),
  ).toHaveValue("Universitat Jaume I");
  await page.getByLabel("Energía de referencia").selectOption("diesel");
  await expect(page.getByLabel("Consumo de referencia (l/100 km)")).toHaveValue(
    "5",
  );
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(page.locator(".summary")).toContainText("0,75 €");
  await shot(page, "Explorar-directo", info);
});

test("editar una búsqueda invalida el resultado seleccionado y el mapa permite elegir puntos sin guardarlos", async ({
  page,
}, info) => {
  await register(page, info);
  await page.getByRole("link", { name: "Explorar", exact: true }).click();
  const map = page.locator(".map");
  await map.click({ position: { x: 110, y: 110 } });
  await expect(
    page.getByRole("textbox", { name: "Buscar origen", exact: true }),
  ).toHaveValue(/Punto del mapa/);
  await page
    .getByLabel("Al seleccionar un lugar en el mapa")
    .selectOption("to");
  await map.click({ position: { x: 190, y: 170 } });
  await expect(
    page.getByRole("textbox", { name: "Buscar destino", exact: true }),
  ).toHaveValue(/Punto del mapa/);
  await page
    .getByRole("textbox", { name: "Buscar origen", exact: true })
    .fill("Otro sitio sin seleccionar");
  await page
    .getByRole("button", { name: "Calcular ruta", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Selecciona un origen y un destino",
  );
  const state = await page.request.get("/api/state").then((r) => r.json());
  expect(state.places).toHaveLength(0);
  expect(state.preferences.lastJourney).toBeUndefined();
});
