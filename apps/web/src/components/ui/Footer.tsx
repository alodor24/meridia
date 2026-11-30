import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { Link as RouterLink, useLocation } from "@tanstack/react-router";
import { APP_VERSION, DEV_WEBSITE_URL, PATHS } from "@/consts";
import LogoApp from "./LogoApp";
import FooterLink from "./FooterLink";
import ScrollToTop from "./ScrollToTop";

const Footer = () => {
  const theme = useTheme();
  const { pathname } = useLocation();
  const isLight = theme.palette.mode === "light";
  const accent = isLight
    ? theme.palette.primary.main
    : theme.palette.secondary.main;
  const year = new Date().getFullYear();

  const labelSx = {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.2em",
    color: accent,
    mb: 1.5,
  };

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderTop: 1,
        borderColor: "divider",
        background: `linear-gradient(180deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
      }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${alpha(
            theme.palette.primary.main,
            0.7,
          )} 28%, ${alpha(
            theme.palette.secondary.main,
            0.6,
          )} 72%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${alpha(
            accent,
            isLight ? 0.06 : 0.08,
          )} 1px, transparent 1px), linear-gradient(90deg, ${alpha(
            accent,
            isLight ? 0.06 : 0.08,
          )} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 80% at 50% 0%, #000 10%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 80% at 50% 0%, #000 10%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          right: "-8%",
          bottom: "-45%",
          width: { xs: 260, md: 460 },
          height: { xs: 260, md: 460 },
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(
            accent,
            isLight ? 0.1 : 0.16,
          )} 0%, transparent 70%)`,
          filter: "blur(45px)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 1, py: { xs: 5, md: 7 } }}>
        <Grid container spacing={{ xs: 4, sm: 5, md: 6 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2}>
              <MuiLink
                component={RouterLink}
                to={PATHS.HOME}
                underline="none"
                aria-label="Meridia — Ir al inicio"
                sx={{
                  display: "inline-flex",
                  width: "fit-content",
                  borderRadius: 1,
                }}>
                <LogoApp width={150} />
              </MuiLink>

              <Box>
                <Typography
                  component="p"
                  sx={{
                    fontSize: { xs: 20, md: 22 },
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: "text.primary",
                  }}>
                  Tus finanzas, por fin claras.
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    maxWidth: 420,
                    fontSize: { xs: 14, md: 14.5 },
                    lineHeight: 1.65,
                    color: "text.secondary",
                  }}>
                  Meridia es una aplicación diseñada para ayudarte a gestionar
                  de forma sencilla, segura y eficiente, tus finanzas
                  personales.
                </Typography>
              </Box>

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap", rowGap: 1 }}>
                <Chip
                  label={`Versión ${APP_VERSION}`}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontWeight: 700,
                    color: accent,
                    borderColor: alpha(accent, 0.38),
                    bgcolor: alpha(accent, 0.04),
                  }}
                />
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box component="nav" aria-label="Navegación del sitio">
              <Typography component="h2" sx={labelSx}>
                NAVEGACIÓN
              </Typography>
              <Stack spacing={0.25}>
                <FooterLink to={PATHS.HOME} active={pathname === PATHS.HOME}>
                  Inicio
                </FooterLink>
                <FooterLink to={PATHS.LOGIN} active={pathname === PATHS.LOGIN}>
                  Iniciar sesión
                </FooterLink>
                <FooterLink
                  to={PATHS.REGISTER}
                  active={pathname === PATHS.REGISTER}>
                  Crear cuenta
                </FooterLink>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: { xs: 3.5, md: 4.5 } }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "center" },
            justifyContent: "space-between",
          }}>
          <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
            © {year} Meridia | Finanzas personales.
          </Typography>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap", rowGap: 1 }}>
            <Typography
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.6,
                fontSize: 13.5,
                color: "text.secondary",
              }}>
              Hecho con{" "}
              <FavoriteRoundedIcon
                aria-hidden="true"
                sx={{ fontSize: 15, color: "error.main" }}
              />{" "}
              por
              <MuiLink
                href={DEV_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                aria-label="Sitio del desarrollador (se abre en una nueva pestaña)"
                sx={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "text.primary",
                  transition: "color 200ms ease",
                  "&:hover": {
                    color: accent,
                  },
                }}>
                Alodor
              </MuiLink>
            </Typography>

            <ScrollToTop accent={accent} />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
