import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import { Link } from "@tanstack/react-router";
import { PATHS } from "@/consts";
import { EmptyState, ErrorState } from "@/components/ui/States";
import { useListAccounts } from "@/features/accounts/hooks/useListAccounts";
import { SHADOW } from "@/theme/globalStyles";
import { formatCurrency } from "@/utils/format";
import { ACCOUNT_TYPE_LABELS } from "@/utils/labels";
import {
  ACCOUNT_TYPE_ICON_COLORS,
  ACCOUNT_TYPE_ICONS,
} from "@/utils/accountTypeIcons";
import CardLink from "./CardLink";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import CurrencyDisplay from "@/components/ui/CurrencyDisplay";
import LinearProgress from "@mui/material/LinearProgress";

interface AccountsOverviewProps {
  amountVisible: boolean;
}

const AccountsOverview = ({ amountVisible }: AccountsOverviewProps) => {
  const { data: accounts, isLoading, error, refetch } = useListAccounts();
  const hasAccounts = Boolean(accounts?.length);

  const total =
    accounts?.reduce((sum, account) => sum + account.balance, 0) || 0;

  return (
    <Card sx={{ height: "100%", boxShadow: SHADOW }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Estado de cuentas
        </Typography>

        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={28} />
          </Box>
        )}

        {!isLoading && error && (
          <ErrorState message={error.message} onRetry={refetch} />
        )}

        {!isLoading && !error && !hasAccounts && (
          <EmptyState
            message="Todavía no tienes cuentas."
            action={
              <Button
                component={Link}
                to={PATHS.ACCOUNTS}
                variant="outlined"
                sx={{ textTransform: "capitalize" }}>
                Crear cuenta
              </Button>
            }
          />
        )}

        {!isLoading && !error && hasAccounts && accounts && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 2,
              mb: 3,
            }}>
            {accounts.map((account) => {
              const Icon = ACCOUNT_TYPE_ICONS[account.type];

              return (
                <Box
                  key={account.id}
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    bgcolor: "background.default",
                    minHeight: 115,
                  }}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", minWidth: 0 }}>
                    <Avatar
                      sx={{
                        bgcolor: "background.paper",
                        color: "primary.main",
                      }}>
                      <Icon
                        fontSize="small"
                        color={ACCOUNT_TYPE_ICON_COLORS[account.type]}
                      />
                    </Avatar>

                    <Stack sx={{ minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600 }}
                        noWrap>
                        {account.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        noWrap>
                        {ACCOUNT_TYPE_LABELS[account.type]}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      mt: 2,
                      alignItems: "center",
                      justifyContent: "space-between",
                      minWidth: 0,
                    }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 1,
                      }}>
                      <LinearProgress
                        variant="determinate"
                        value={total > 0 ? (account.balance / total) * 100 : 0}
                        sx={{
                          height: 5,
                          width: 50,
                          borderRadius: 4,
                          bgcolor: "divider",
                          "& .MuiLinearProgress-bar": {
                            bgcolor: "success.main",
                          },
                        }}
                      />
                      <Typography sx={{ fontSize: 11 }}>
                        {(total > 0
                          ? Math.round((account.balance / total) * 100)
                          : 0) + "%"}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      noWrap
                      sx={{
                        fontWeight: 700,
                        flexShrink: 0,
                        color:
                          account.balance >= 0 ? "success.main" : "error.main",
                      }}>
                      {amountVisible ? (
                        <CurrencyDisplay
                          value={formatCurrency(
                            account.balance,
                            account.currency,
                          )}
                        />
                      ) : (
                        "**********"
                      )}
                    </Typography>
                  </Stack>
                </Box>
              );
            })}
          </Box>
        )}

        {!isLoading && !error && hasAccounts && (
          <CardLink label="Administrar cuentas" path={PATHS.ACCOUNTS} />
        )}
      </CardContent>
    </Card>
  );
};

export default AccountsOverview;
