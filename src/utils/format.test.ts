import { describe, expect, it } from "vitest";
import { formatARS } from "./format";

describe("formato monetario argentino", () => {
  it("muestra cero pesos", () => {
    expect(formatARS(0).replace(/\p{Zs}/gu, "")).toBe("$0");
  });

  it("muestra un importe entero positivo con el símbolo de pesos", () => {
    expect(formatARS(42).replace(/\p{Zs}/gu, "")).toBe("$42");
  });

  it("separa los miles con puntos", () => {
    expect(formatARS(1234567).replace(/\p{Zs}/gu, "")).toBe("$1.234.567");
  });

  it("redondea y presenta importes sin decimales", () => {
    expect(formatARS(42.75).replace(/\p{Zs}/gu, "")).toBe("$43");
  });
});
