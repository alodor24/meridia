import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { es } from "date-fns/locale";
import useMediaQuery from "@mui/material/useMediaQuery";
import TransactionFilter from "./TransactionFilter";
import type { Filters } from "../hooks/useGetDataByFilter";

vi.mock("@mui/material/useMediaQuery", () => ({
  default: vi.fn(),
}));

const emptyFilters: Filters = {
  from: "",
  to: "",
  accountId: "",
  categoryId: "",
  type: "",
};

const renderFilter = (filters: Filters = emptyFilters) => {
  const setFilters = vi.fn();
  const resetFilters = vi.fn();
  const hasFilters = Object.values(filters).some((value) => value !== "");

  render(
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={es}>
      <TransactionFilter
        filters={filters}
        setFilters={
          setFilters as unknown as React.Dispatch<React.SetStateAction<Filters>>
        }
        accounts={[]}
        categories={[]}
        hasFilters={hasFilters}
        resetFilters={resetFilters}
      />
    </LocalizationProvider>,
  );

  return { setFilters, resetFilters };
};

describe("TransactionFilter", () => {
  beforeEach(() => {
    vi.mocked(useMediaQuery).mockReset();
  });

  it("colapsa los filtros en móvil y los despliega al pulsar la cabecera", async () => {
    vi.mocked(useMediaQuery).mockReturnValue(false);
    const user = userEvent.setup();
    renderFilter();

    const toggle = screen.getByRole("button", { name: /filtros/i });

    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(screen.getByLabelText("Cuenta")).toBeVisible());
  });

  it("muestra el contador de filtros activos en móvil", () => {
    vi.mocked(useMediaQuery).mockReturnValue(false);
    renderFilter({ ...emptyFilters, from: "2026-01-01", type: "expense" });

    expect(screen.getByLabelText("2 filtros activos")).toHaveTextContent("2");
  });

  it("limpia los filtros desde el panel móvil", async () => {
    vi.mocked(useMediaQuery).mockReturnValue(false);
    const user = userEvent.setup();
    const { resetFilters } = renderFilter({ ...emptyFilters, type: "income" });

    await user.click(screen.getByRole("button", { name: /filtros/i }));

    const clearButton = screen.getByRole("button", { name: "Limpiar" });
    await waitFor(() => expect(clearButton).toBeVisible());
    await user.click(clearButton);

    expect(resetFilters).toHaveBeenCalledTimes(1);
  });

  it("muestra los filtros siempre visibles en escritorio", () => {
    vi.mocked(useMediaQuery).mockReturnValue(true);
    renderFilter();

    expect(screen.getByLabelText("Cuenta")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: /filtros/i }),
    ).not.toBeInTheDocument();
  });
});
