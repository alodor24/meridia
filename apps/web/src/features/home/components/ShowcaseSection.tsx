import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import heroImage from "@/assets/images/hero_image_brand.webp";
import movilImage from "@/assets/images/movil_image.webp";
import Reveal from "./Reveal";
import useParallax from "../hooks/useParallax";

const callouts = [
  {
    icon: AccountBalanceWalletRoundedIcon,
    title: "Balance consolidado",
    description:
      "Todas tus cuentas y monedas reunidas en una cifra que sí significa algo.",
  },
  {
    icon: CategoryRoundedIcon,
    title: "Categorías visuales",
    description:
      "Identifica tus gastos por color e ícono sin revisar línea por línea.",
  },
  {
    icon: ReceiptLongRoundedIcon,
    title: "Historial claro",
    description:
      "Cada movimiento queda ordenado y disponible para cuando lo necesites.",
  },
];

const ShowcaseSection = () => {
  const theme = useTheme();
  const previewRef = useParallax(0.1);
  const isLight = theme.palette.mode === "light";

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, md: 12 },
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
      }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "10%",
          left: "50%",
          width: { xs: 420, md: 820 },
          height: { xs: 420, md: 820 },
          transform: "translateX(-50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(
            theme.palette.primary.main,
            0.14,
          )} 0%, transparent 68%)`,
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Reveal>
          <Stack
            spacing={1.4}
            sx={{
              alignItems: "center",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
            }}>
            <Typography
              sx={{
                fontFamily:
                  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: "primary.main",
              }}>
              LA APP
            </Typography>
            <Typography
              component="h2"
              sx={{
                maxWidth: 760,
                fontSize: { xs: "2.1rem", md: "3.2rem" },
                lineHeight: 1.05,
                fontWeight: 900,
                letterSpacing: "-0.045em",
              }}>
              Tu mes completo, en una sola mirada.
            </Typography>
            <Typography
              sx={{
                maxWidth: 620,
                color: "text.secondary",
                fontSize: { xs: 15.5, md: 17 },
                lineHeight: 1.65,
              }}>
              Un panel pensado para responder las preguntas que importan: cuánto
              tienes, en qué se va y qué puedes ajustar. En tu compu y en tu
              celular.
            </Typography>
          </Stack>
        </Reveal>

        <Reveal delay={120} from="translate3d(0, 40px, 0)">
          <Box
            ref={previewRef}
            sx={{
              position: "relative",
              transform: "translate3d(0, var(--parallax-y, 0px), 0)",
            }}>
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: { xs: 3, md: 4.5 },
                border: 1,
                borderColor: alpha(theme.palette.primary.main, 0.2),
                bgcolor: "background.paper",
                boxShadow: `0 34px 90px -30px ${alpha(
                  theme.palette.common.black,
                  0.45,
                )}`,
                "&:hover .showcase-laptop": { transform: "scale(1.02)" },
              }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: { xs: "4 / 3", md: "21 / 9" },
                }}>
                <Box
                  component="img"
                  className="showcase-laptop"
                  src={heroImage}
                  alt="Dashboard de Meridia con balance, movimientos y gastos por categoría"
                  width={1672}
                  height={941}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: { xs: "58% 46%", md: "62% 46%" },
                    filter: isLight
                      ? "none"
                      : "brightness(0.84) saturate(0.92) contrast(1.05)",
                    transition:
                      "transform 900ms cubic-bezier(0.22, 1, 0.36, 1), filter 300ms ease",
                  }}
                />

                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background:
                      "linear-gradient(to top, rgba(2, 6, 23, 0.7) 0%, rgba(2, 6, 23, 0.2) 26%, transparent 58%)",
                  }}
                />

                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    position: "absolute",
                    left: { xs: 14, md: 24 },
                    bottom: { xs: 14, md: 22 },
                    alignItems: "center",
                    px: 1.5,
                    py: 0.85,
                    borderRadius: 10,
                    border: 1,
                    borderColor: alpha("#fff", 0.22),
                    bgcolor: alpha("#050607", 0.42),
                    backdropFilter: "blur(14px)",
                    color: "#fff",
                  }}>
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "#2ec4a0",
                      boxShadow: "0 0 10px #2ec4a0",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: { xs: 10.5, md: 11.5 },
                      fontWeight: 700,
                      letterSpacing: "0.02em",
                    }}>
                    Dashboard de Meridia · datos de ejemplo
                  </Typography>
                </Stack>
              </Box>
            </Box>

            <Box
              sx={{
                position: { xs: "relative", md: "absolute" },
                zIndex: 3,
                width: { xs: 200, sm: 240, md: 150, lg: 190, xl: 215 },
                mx: { xs: "auto", md: 0 },
                mt: { xs: 2.5, md: 0 },
                right: { md: 20, lg: -20, xl: -28 },
                bottom: { md: 20, lg: 28, xl: 32 },
                overflow: "hidden",
                borderRadius: { xs: 2.5, sm: 3 },
                border: "1px solid",
                borderColor: alpha(
                  theme.palette.common.white,
                  isLight ? 0.85 : 0.16,
                ),
                bgcolor: "background.paper",
                boxShadow: isLight
                  ? `0 26px 60px -18px ${alpha(
                      theme.palette.common.black,
                      0.35,
                    )}`
                  : `0 26px 70px -14px ${alpha(
                      theme.palette.common.black,
                      0.8,
                    )}`,
                transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                "&:hover": { transform: "translateY(-4px)" },
                "&:hover .showcase-mobile": { transform: "scale(1.03)" },
              }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: "2 / 3",
                }}>
                <Box
                  component="img"
                  className="showcase-mobile"
                  src={movilImage}
                  alt="Teléfono con la pantalla de inicio de sesión de Meridia en un escritorio"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 50%",
                    filter: isLight
                      ? "none"
                      : "brightness(0.85) saturate(0.92) contrast(1.05)",
                    transition:
                      "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), filter 300ms ease",
                  }}
                />

                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: isLight
                      ? "linear-gradient(160deg, rgba(0, 80, 222, 0.08) 0%, rgba(255, 255, 255, 0) 45%, rgba(2, 6, 23, 0.12) 100%)"
                      : "linear-gradient(160deg, rgba(0, 80, 222, 0.28) 0%, rgba(2, 6, 23, 0.08) 45%, rgba(2, 6, 23, 0.42) 100%)",
                  }}
                />
              </Box>
            </Box>

            <Typography
              sx={{
                display: { xs: "block", md: "none" },
                mt: 1.25,
                textAlign: "center",
                fontSize: 12,
                fontWeight: 600,
                color: "text.secondary",
              }}>
              También en el celular.
            </Typography>
          </Box>
        </Reveal>

        <Grid container spacing={2.5} sx={{ mt: { xs: 5, md: 7 } }}>
          {callouts.map((callout, index) => (
            <Grid key={callout.title} size={{ xs: 12, md: 4 }}>
              <Reveal delay={index * 90}>
                <Stack
                  direction="row"
                  spacing={1.6}
                  sx={{
                    p: 2.2,
                    height: "100%",
                    borderRadius: 3,
                    border: 1,
                    borderColor: "divider",
                    bgcolor: alpha(theme.palette.background.default, 0.5),
                    transition: "border-color 250ms ease, transform 250ms ease",
                    "&:hover": {
                      borderColor: alpha(theme.palette.primary.main, 0.4),
                      transform: "translateY(-3px)",
                    },
                  }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      color: "primary.main",
                    }}>
                    <callout.icon sx={{ fontSize: 21 }} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 15, mb: 0.4 }}>
                      {callout.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        lineHeight: 1.55,
                        color: "text.secondary",
                      }}>
                      {callout.description}
                    </Typography>
                  </Box>
                </Stack>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ShowcaseSection;
