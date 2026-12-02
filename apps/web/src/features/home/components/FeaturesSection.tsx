import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "@tanstack/react-router";
import Reveal from "./Reveal";
import { PATHS } from "@/consts";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  size: { xs?: number; sm?: number; md?: number };
  delay?: number;
}

const FeatureCard = ({
  title,
  description,
  icon,
  size,
  delay = 0,
}: FeatureCardProps) => {
  const theme = useTheme();

  return (
    <Grid size={size}>
      <Reveal delay={delay} sx={{ height: "100%" }}>
        <Card
          elevation={0}
          sx={{
            height: "100%",
            borderRadius: 4,
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            transition:
              "transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
            "&:hover": {
              transform: "translateY(-5px)",
              borderColor: alpha(theme.palette.primary.main, 0.42),
              boxShadow: `0 24px 60px ${alpha(theme.palette.common.black, 0.12)}`,
            },
          }}>
          <CardContent sx={{ p: { xs: 2.5, md: 3 }, height: "100%" }}>
            <Stack spacing={1.3}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  color: "primary.main",
                }}>
                {icon}
              </Box>
              <Typography
                component="h3"
                sx={{
                  fontSize: { xs: 18, md: 20 },
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                }}>
                {title}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13.5,
                  lineHeight: 1.6,
                  color: "text.secondary",
                  pb: 1,
                }}>
                {description}
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Reveal>
    </Grid>
  );
};

const FeaturesSection = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
        borderBottom: 1,
        borderColor: "divider",
      }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          right: "-10%",
          top: "20%",
          width: { xs: 280, md: 460 },
          height: { xs: 280, md: 460 },
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(
            theme.palette.secondary.main,
            0.12,
          )} 0%, transparent 68%)`,
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <Box sx={{ position: "relative", maxWidth: 1200, mx: "auto", px: 3 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "flex-start", md: "flex-end" },
            justifyContent: "space-between",
            mb: { xs: 5, md: 7 },
          }}>
          <Box sx={{ maxWidth: 680 }}>
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "primary.main",
                mb: 1.2,
              }}>
              FUNCIONES
            </Typography>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "2.1rem", md: "3.2rem" },
                lineHeight: 1.05,
                fontWeight: 900,
                letterSpacing: "-0.045em",
              }}>
              Menos planillas. Más claridad.
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                maxWidth: 560,
                color: "text.secondary",
                fontSize: { xs: 15.5, md: 17 },
                lineHeight: 1.65,
              }}>
              Cada herramienta está pensada para que registrar y entender tu
              dinero tome menos tiempo del que imaginas.
            </Typography>
          </Box>

          <Button
            component={Link}
            to={PATHS.REGISTER}
            variant="outlined"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              flexShrink: 0,
              px: 4,
              py: 1.5,
              textTransform: "none",
              "& .MuiButton-endIcon": { transition: "transform 250ms ease" },
              "&:hover .MuiButton-endIcon": { transform: "translateX(4px)" },
            }}>
            Empezar ahora
          </Button>
        </Stack>

        <Grid container spacing={2.5}>
          <FeatureCard
            title="Todas tus cuentas, un solo lugar"
            description="Registra cuentas y consulta el total consolidado."
            icon={<AccountBalanceWalletRoundedIcon />}
            size={{ xs: 12, md: 7 }}
          />
          <FeatureCard
            title="Movimientos en segundos"
            description="Ingresa un gasto o ingreso con monto, categoría y fecha."
            icon={<BoltRoundedIcon />}
            size={{ xs: 12, md: 5 }}
            delay={90}
          />
          <FeatureCard
            title="Categorías que se entienden"
            description="Colores e íconos para reconocer cada gasto de un vistazo."
            icon={<CategoryRoundedIcon />}
            size={{ xs: 12, sm: 6, md: 4 }}
          />
          <FeatureCard
            title="Un dashboard que cuenta historias"
            description="Tendencias, comparativas y el pulso de tu mes sin fórmulas."
            icon={<InsightsRoundedIcon />}
            size={{ xs: 12, sm: 6, md: 4 }}
            delay={90}
          />
          <FeatureCard
            title="Tu información, bajo tu control"
            description="Cada usuario accede solo a sus propios datos, con sesión protegida."
            icon={<LockRoundedIcon />}
            size={{ xs: 12, md: 4 }}
            delay={180}
          />
        </Grid>
      </Box>
    </Box>
  );
};

export default FeaturesSection;
