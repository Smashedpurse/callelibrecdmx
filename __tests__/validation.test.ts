import { validateReport, validateCredentials } from "../src/validation";

describe("validateReport", () => {
  const ok = { street: "Calle Hamburgo, tramo 3", status: "libre" as const, note: "" };
  test("acepta un reporte válido", () => expect(validateReport(ok)).toBeNull());
  test("rechaza calle demasiado corta", () => expect(validateReport({ ...ok, street: "ab" })).not.toBeNull());
  test("rechaza calle vacía con espacios", () => expect(validateReport({ ...ok, street: "    " })).not.toBeNull());
  test("rechaza calle mayor a 80 caracteres", () => expect(validateReport({ ...ok, street: "x".repeat(81) })).not.toBeNull());
  test("rechaza estado no permitido", () => expect(validateReport({ ...ok, status: "otro" as never })).not.toBeNull());
  test("rechaza nota mayor a 200 caracteres", () => expect(validateReport({ ...ok, note: "n".repeat(201) })).not.toBeNull());
  test("acepta nota de exactamente 200 caracteres", () => expect(validateReport({ ...ok, note: "n".repeat(200) })).toBeNull());
  test("trata texto con etiquetas como dato (no lo ejecuta)", () =>
    expect(validateReport({ ...ok, street: "<script>alert(1)</script>" })).toBeNull());
});

describe("validateCredentials", () => {
  test("acepta credenciales válidas", () => expect(validateCredentials("a@b.com", "12345678")).toBeNull());
  test("rechaza correo inválido", () => expect(validateCredentials("correo", "12345678")).not.toBeNull());
  test("rechaza contraseña corta", () => expect(validateCredentials("a@b.com", "1234567")).not.toBeNull());
});
