import { afterEach, describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { NotificationsCountContext } from "@/features/notifications/context/NotificationsCountContext";
import { useDocumentTitle } from "./useDocumentTitle";

const TestComponent = ({ title }: { title: string }) => {
  useDocumentTitle(title);
  return null;
};

describe("useDocumentTitle", () => {
  afterEach(() => {
    document.title = "";
  });

  it("setea el título sin contador cuando no hay provider", () => {
    render(<TestComponent title="Inicio" />);

    expect(document.title).toBe("Inicio | Meridia");
  });

  it("antepone el contador de notificaciones del contexto", () => {
    render(
      <NotificationsCountContext.Provider value={3}>
        <TestComponent title="Dashboard" />
      </NotificationsCountContext.Provider>,
    );

    expect(document.title).toBe("(3) Dashboard | Meridia");
  });

  it("no antepone el contador cuando el total es cero", () => {
    render(
      <NotificationsCountContext.Provider value={0}>
        <TestComponent title="Inicio" />
      </NotificationsCountContext.Provider>,
    );

    expect(document.title).toBe("Inicio | Meridia");
  });
});
