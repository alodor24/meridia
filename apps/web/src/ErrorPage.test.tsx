import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ErrorPage from "./ErrorPage";

const mocks = vi.hoisted(() => ({
  useCurrentUser: vi.fn(),
}));

vi.mock("@/features/auth/hooks/useCurrentUser", () => ({
  useCurrentUser: mocks.useCurrentUser,
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("ErrorPage", () => {
  it("redirige al dashboard cuando hay sesión iniciada", () => {
    mocks.useCurrentUser.mockReturnValue({ data: { id: "user-1" } });

    render(<ErrorPage />);

    expect(
      screen.getByRole("link", { name: "Ir al dashboard" }),
    ).toHaveAttribute("href", "/app/dashboard");
  });

  it("redirige al inicio cuando no hay sesión iniciada", () => {
    mocks.useCurrentUser.mockReturnValue({ data: undefined });

    render(<ErrorPage />);

    expect(
      screen.getByRole("link", { name: "Volver a la página principal" }),
    ).toHaveAttribute("href", "/");
  });
});
