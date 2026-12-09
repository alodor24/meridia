import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NewTransactionFab from "./NewTransactionFab";

const mocks = vi.hoisted(() => ({
  useListAccounts: vi.fn(),
  useListCategories: vi.fn(),
}));

vi.mock("@/features/accounts/hooks/useListAccounts", () => ({
  useListAccounts: mocks.useListAccounts,
}));

vi.mock("@/features/categories/hooks/useListCategories", () => ({
  useListCategories: mocks.useListCategories,
}));

vi.mock("./TransactionFormDialog", () => ({
  default: ({
    open,
    onSaved,
  }: {
    open: boolean;
    onSaved: () => void;
  }) =>
    open ? (
      <div data-testid="transaction-dialog">
        <button type="button" onClick={onSaved}>
          Guardar
        </button>
      </div>
    ) : null,
}));

beforeEach(() => {
  mocks.useListAccounts.mockReset().mockReturnValue({
    data: [],
    isLoading: false,
  });
  mocks.useListCategories.mockReset().mockReturnValue({
    data: [],
    isLoading: false,
  });
});

describe("NewTransactionFab", () => {
  it("abre el diálogo de nuevo movimiento al pulsar el botón", async () => {
    const user = userEvent.setup({ delay: null });
    render(<NewTransactionFab />);

    expect(
      screen.queryByTestId("transaction-dialog"),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Nuevo movimiento" }));

    expect(screen.getByTestId("transaction-dialog")).toBeInTheDocument();
  });

  it("se deshabilita mientras cargan las cuentas y categorías", () => {
    mocks.useListAccounts.mockReturnValue({ data: undefined, isLoading: true });
    render(<NewTransactionFab />);

    expect(
      screen.getByRole("button", { name: "Nuevo movimiento" }),
    ).toBeDisabled();
  });

  it("cierra el diálogo después de guardar", async () => {
    const user = userEvent.setup({ delay: null });
    render(<NewTransactionFab />);

    await user.click(screen.getByRole("button", { name: "Nuevo movimiento" }));
    await user.click(screen.getByRole("button", { name: "Guardar" }));

    expect(
      screen.queryByTestId("transaction-dialog"),
    ).not.toBeInTheDocument();
  });
});
