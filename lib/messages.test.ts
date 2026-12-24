import { expect, test } from "bun:test";
import { pickLanguage } from "./messages";

test("the first supported browser language wins, whatever its region", () => {
  expect(pickLanguage(["fr-FR", "de-AT", "en"])).toBe("de");
  expect(pickLanguage(["pt-PT"])).toBe("pt-BR");
  expect(pickLanguage(["fr"])).toBe("en");
});
