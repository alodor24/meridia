import { describe, expect, it } from "vitest";
import { isPrivateRoute } from "./routing";

describe("isPrivateRoute", () => {
  it.each(["/app", "/app/", "/app/dashboard", "/app/accounts"])(
    "considera privada la ruta %s",
    (pathname) => {
      expect(isPrivateRoute(pathname)).toBe(true);
    },
  );

  it.each([
    "/",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
    "/application",
  ])("considera pública la ruta %s", (pathname) => {
    expect(isPrivateRoute(pathname)).toBe(false);
  });
});
