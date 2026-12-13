import type { AccountType } from "@meridia/shared";
import type SvgIcon from "@mui/material/SvgIcon";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import MoneyIcon from "@mui/icons-material/Money";

export const ACCOUNT_TYPE_ICONS: Record<AccountType, typeof SvgIcon> = {
  cash: MoneyIcon,
  bank: AccountBalanceIcon,
  wallet: AccountBalanceWalletIcon,
};

export const ACCOUNT_TYPE_ICON_COLORS: Partial<
  Record<AccountType, SvgIconProps["color"]>
> = {
  cash: "success",
  wallet: "secondary",
};
