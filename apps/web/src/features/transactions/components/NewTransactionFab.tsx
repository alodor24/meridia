import { useState } from "react";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import CustomTooltip from "@/components/ui/CustomTooltip";
import { useListAccounts } from "@/features/accounts/hooks/useListAccounts";
import { useListCategories } from "@/features/categories/hooks/useListCategories";
import TransactionFormDialog from "./TransactionFormDialog";

const NewTransactionFab = () => {
  const [open, setOpen] = useState(false);
  const { data: accounts = [], isLoading: isAccountsLoading } =
    useListAccounts();
  const { data: categories = [], isLoading: isCategoriesLoading } =
    useListCategories();

  const isLoading = isAccountsLoading || isCategoriesLoading;

  return (
    <>
      <CustomTooltip title="Nuevo movimiento">
        <Fab
          color="primary"
          aria-label="Nuevo movimiento"
          disabled={isLoading}
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            right: { xs: 16, sm: 24, md: 32 },
            bottom: { xs: 16, sm: 24, md: 32 },
            zIndex: (theme) => theme.zIndex.speedDial,
            background: (theme) =>
              `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 100%)`,
            transition: (theme) =>
              theme.transitions.create(["transform", "box-shadow"]),
            "&:hover": {
              background: (theme) =>
                `linear-gradient(45deg, ${theme.palette.primary.main} 3%, ${theme.palette.secondary.main} 100%)`,
            },
          }}>
          <AddIcon />
        </Fab>
      </CustomTooltip>

      <TransactionFormDialog
        open={open}
        transaction={null}
        accounts={accounts}
        categories={categories}
        onClose={() => setOpen(false)}
        onSaved={() => setOpen(false)}
      />
    </>
  );
};

export default NewTransactionFab;
