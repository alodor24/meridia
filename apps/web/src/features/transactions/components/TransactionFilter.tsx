import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { SHADOW } from "@/theme/globalStyles";
import TransactionFilterFields from "./TransactionFilterFields";
import { TransactionFilterProps } from "../types";
import TuneIcon from "@mui/icons-material/Tune";

const TransactionFilter = (props: TransactionFilterProps) => {
  const { filters } = props;
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <Card sx={{ mb: 2, boxShadow: SHADOW }}>
      {isDesktop ? (
        <CardContent sx={{ pt: 2 }}>
          <Typography
            variant="subtitle2"
            sx={{
              mb: 1.5,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
            }}>
            <TuneIcon fontSize="small" sx={{ mr: 1 }} />
            Filtros
          </Typography>

          <TransactionFilterFields {...props} />
        </CardContent>
      ) : (
        <Accordion
          disableGutters
          elevation={0}
          square
          sx={{
            bgcolor: "transparent",
            "&::before": { display: "none" },
          }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="transaction-filters-content"
            id="transaction-filters-header"
            sx={{ px: 2, minHeight: 56 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Typography
                variant="subtitle2"
                sx={{ fontWeight: 600, display: "flex", alignItems: "center" }}>
                <TuneIcon fontSize="small" sx={{ mr: 1 }} /> Filtros
              </Typography>
              {activeFilterCount > 0 && (
                <Chip
                  size="small"
                  color="primary"
                  label={activeFilterCount}
                  aria-label={`${activeFilterCount} filtros activos`}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails
            id="transaction-filters-content"
            sx={{ px: 2, pt: 0, pb: 2 }}>
            <TransactionFilterFields {...props} />
          </AccordionDetails>
        </Accordion>
      )}
    </Card>
  );
};

export default TransactionFilter;
