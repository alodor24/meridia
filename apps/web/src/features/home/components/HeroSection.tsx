import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, keyframes, useTheme } from "@mui/material/styles";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import { Link } from "@tanstack/react-router";
import { PATHS } from "@/consts";
import heroImage from "@/assets/images/hero_image_brand.webp";
import useParallax from "../hooks/useParallax";

const fadeUp = keyframes`
  from { opacity: 0; transform: translate3d(0, 26px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const drift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(18px, -24px, 0) scale(1.06); }
`;

const blink = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.35; transform: scale(0.8); }
`;

const float = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -10px, 0); }
`;

const highlights = ["Categorías a tu medida", "Un solo dashboard"];

const HeroSection = () => {
  const theme = useTheme();
  const orbRef = useParallax(0.22);
  const previewRef = useParallax(0.08);

  const isLight = theme.palette.mode === "light";
  const gridLine = isLight
    ? "rgba(0, 80, 222, 0.09)"
    : "rgba(144, 202, 249, 0.08)";

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderBottom: 1,
        borderColor: "divider",
        background: isLight
          ? "linear-gradient(180deg, #f8fbff 0%, #eef4ff 55%, #eceff1 100%)"
          : "linear-gradient(180deg, #050607 0%, #07101f 55%, #050607 100%)",
        "@media (prefers-reduced-motion: reduce)": {
          "& *, & *::before, & *::after": {
            animation: "none !important",
            transition: "none !important",
          },
        },
      }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px), linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 72% 62% at 50% 36%, #000 18%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 50% 36%, #000 18%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <Box
        ref={orbRef}
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "-18%",
          left: "-10%",
          width: { xs: 320, md: 560 },
          height: { xs: 320, md: 560 },
          transform: "translate3d(0, var(--parallax-y, 0px), 0)",
          pointerEvents: "none",
        }}>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${alpha(
              theme.palette.primary.main,
              isLight ? 0.28 : 0.4,
            )} 0%, transparent 68%)`,
            filter: "blur(60px)",
            animation: `${drift} 15s ease-in-out infinite`,
          }}
        />
      </Box>

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          right: "-12%",
          bottom: "-24%",
          width: { xs: 340, md: 620 },
          height: { xs: 340, md: 620 },
          borderRadius: "50%",
          background: `radial-gradient(circle, ${alpha(
            theme.palette.secondary.main,
            isLight ? 0.22 : 0.28,
          )} 0%, transparent 66%)`,
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          pt: { xs: 7, md: 11 },
          pb: { xs: 9, md: 13 },
        }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.02fr 0.98fr" },
            alignItems: "center",
            gap: { xs: 7, md: 9, lg: 6 },
          }}>
          <Stack spacing={{ xs: 2.6, md: 3 }} sx={{ maxWidth: 680 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                width: "fit-content",
                px: 1.6,
                py: 0.7,
                borderRadius: 10,
                border: 1,
                borderColor: alpha(theme.palette.primary.main, 0.28),
                bgcolor: alpha(theme.palette.background.paper, 0.66),
                backdropFilter: "blur(10px)",
                animation: `${fadeUp} 700ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both`,
              }}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#2ec4a0",
                  boxShadow: "0 0 12px #2ec4a0",
                  animation: `${blink} 2.2s ease-in-out infinite`,
                }}
              />
              <Typography
                sx={{
                  fontSize: { xs: 10, sm: 11 },
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "text.secondary",
                }}>
                FINANZAS PERSONALES · SIN COMPLICACIONES
              </Typography>
            </Box>

            <Box
              sx={{
                animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 170ms both`,
              }}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.9rem", sm: "4rem", lg: "4.9rem" },
                  lineHeight: 0.98,
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  color: "text.primary",
                }}>
                Tus finanzas,
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    background: (theme) => theme.palette.primary.main,
                    backgroundImage: (theme) =>
                      `linear-gradient(to right, ${theme.palette.primary.main} 10%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}>
                  por fin claras.
                </Box>
              </Typography>
            </Box>

            <Typography
              sx={{
                maxWidth: 560,
                fontSize: { xs: 16.5, md: 18.5 },
                lineHeight: 1.65,
                color: "text.secondary",
                animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 260ms both`,
              }}>
              Meridia reúne tus cuentas, movimientos y categorías en un
              dashboard que te muestra exactamente dónde estás y hacia dónde
              vas. Sin hojas de cálculo, sin ruido.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                alignItems: { xs: "stretch", sm: "center" },
                animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 350ms both`,
              }}>
              <Button
                component={Link}
                to={PATHS.REGISTER}
                size="large"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  background: (theme) =>
                    `linear-gradient(45deg,${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 100%)`,
                  textTransform: "capitalize",
                  px: 4,
                  py: 1.5,
                  "& .MuiButton-endIcon": {
                    transition: "transform 250ms ease",
                  },
                  "&:hover .MuiButton-endIcon": {
                    transform: "translateX(4px)",
                  },
                }}>
                Crear cuenta
              </Button>

              <Button
                component={Link}
                to={PATHS.LOGIN}
                size="large"
                variant="outlined"
                sx={{
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  color: "text.primary",
                }}>
                Ya tengo cuenta
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 1.5, sm: 2.5 }}
              sx={{
                flexWrap: "wrap",
                rowGap: 1,
                animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 440ms both`,
              }}>
              {highlights.map((item) => (
                <Stack
                  key={item}
                  direction="row"
                  spacing={0.7}
                  sx={{ alignItems: "center" }}>
                  <CheckCircleRoundedIcon
                    sx={{ fontSize: 16, color: "success.main" }}
                  />
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "text.secondary",
                    }}>
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>

          <Box
            sx={{
              position: "relative",
              minWidth: 0,
              animation: `${fadeUp} 1000ms cubic-bezier(0.22, 1, 0.36, 1) 300ms both`,
            }}>
            <Box
              ref={previewRef}
              sx={{
                position: "relative",
                transform: "translate3d(0, var(--parallax-y, 0px), 0)",
              }}>
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  inset: "-14% -10% -16% -6%",
                  background: `radial-gradient(55% 55% at 62% 42%, ${alpha(
                    theme.palette.primary.main,
                    isLight ? 0.34 : 0.42,
                  )} 0%, transparent 72%), radial-gradient(48% 48% at 26% 78%, ${alpha(
                    theme.palette.secondary.main,
                    isLight ? 0.26 : 0.32,
                  )} 0%, transparent 70%)`,
                  filter: "blur(56px)",
                  opacity: isLight ? 0.85 : 0.7,
                  pointerEvents: "none",
                }}
              />

              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: { xs: 3, md: 4.5 },
                  bgcolor: "background.paper",
                  boxShadow: isLight
                    ? `0 44px 90px -34px ${alpha(
                        theme.palette.primary.main,
                        0.55,
                      )}, 0 18px 44px ${alpha(
                        theme.palette.common.black,
                        0.14,
                      )}`
                    : `0 46px 110px -28px ${alpha(
                        theme.palette.common.black,
                        0.9,
                      )}, 0 0 0 1px ${alpha(
                        theme.palette.secondary.main,
                        0.08,
                      )}`,
                  transition:
                    "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: 2,
                    padding: "1px",
                    borderRadius: "inherit",
                    background: `linear-gradient(150deg, ${alpha(
                      theme.palette.primary.main,
                      isLight ? 0.45 : 0.6,
                    )} 0%, ${alpha(
                      theme.palette.divider,
                      isLight ? 0.55 : 0.4,
                    )} 42%, ${alpha(
                      theme.palette.secondary.main,
                      isLight ? 0.4 : 0.55,
                    )} 100%)`,
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    pointerEvents: "none",
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    zIndex: 2,
                    borderRadius: "inherit",
                    boxShadow: `inset 0 1px 0 ${alpha(
                      theme.palette.common.white,
                      isLight ? 0.5 : 0.12,
                    )}`,
                    pointerEvents: "none",
                  },
                  "&:hover": {
                    transform: "translateY(-4px)",
                  },
                  "&:hover .hero-image": {
                    transform: "scale(1.025)",
                  },
                }}>
                <Box
                  component="img"
                  className="hero-image"
                  src={heroImage}
                  alt="Dashboard de Meridia abierto en una laptop sobre un escritorio de madera"
                  width={1672}
                  height={941}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  sx={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    aspectRatio: "1672 / 941",
                    objectFit: "cover",
                    transformOrigin: "60% 50%",
                    filter: isLight
                      ? "none"
                      : "brightness(0.82) saturate(0.9) contrast(1.06)",
                    transition:
                      "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), filter 300ms ease",
                  }}
                />

                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 1,
                    pointerEvents: "none",
                    background: isLight
                      ? "linear-gradient(135deg, rgba(0, 80, 222, 0.1) 0%, rgba(255, 255, 255, 0) 38%, rgba(2, 6, 23, 0.08) 100%)"
                      : "linear-gradient(135deg, rgba(0, 80, 222, 0.34) 0%, rgba(2, 6, 23, 0.08) 42%, rgba(2, 6, 23, 0.52) 100%)",
                  }}
                />
              </Box>

              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  left: { md: 18, lg: -26, xl: -34 },
                  bottom: { md: 22, lg: 42 },
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: 1.25,
                  px: 1.7,
                  py: 1.2,
                  zIndex: 3,
                  borderRadius: 3,
                  border: 1,
                  borderColor: alpha(
                    theme.palette.common.white,
                    isLight ? 0.7 : 0.14,
                  ),
                  bgcolor: alpha(
                    theme.palette.background.paper,
                    isLight ? 0.86 : 0.76,
                  ),
                  backdropFilter: "blur(18px)",
                  boxShadow: `0 24px 60px ${alpha(
                    theme.palette.common.black,
                    isLight ? 0.18 : 0.45,
                  )}`,
                  animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 700ms both, ${float} 7s ease-in-out 1600ms infinite`,
                }}>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    flexShrink: 0,
                    borderRadius: 2.2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(theme.palette.primary.main, 0.12),
                    color: "primary.main",
                  }}>
                  <AccountBalanceWalletRoundedIcon sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      lineHeight: 1.2,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "text.secondary",
                    }}>
                    Balance total
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 15.5,
                      fontWeight: 900,
                      lineHeight: 1.25,
                      letterSpacing: "-0.03em",
                    }}>
                    ARS 296.506,50
                  </Typography>
                </Box>
              </Box>

              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  right: { md: 18, lg: -18, xl: -26 },
                  top: { md: 20, lg: 34 },
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: 1.25,
                  px: 1.7,
                  py: 1.2,
                  zIndex: 3,
                  borderRadius: 3,
                  border: 1,
                  borderColor: alpha(
                    theme.palette.common.white,
                    isLight ? 0.7 : 0.14,
                  ),
                  bgcolor: alpha(
                    theme.palette.background.paper,
                    isLight ? 0.86 : 0.76,
                  ),
                  backdropFilter: "blur(18px)",
                  boxShadow: `0 24px 60px ${alpha(
                    theme.palette.common.black,
                    isLight ? 0.18 : 0.45,
                  )}`,
                  animation: `${fadeUp} 800ms cubic-bezier(0.22, 1, 0.36, 1) 880ms both, ${float} 8s ease-in-out 2200ms infinite`,
                }}>
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    flexShrink: 0,
                    borderRadius: 2.2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(theme.palette.success.main, 0.14),
                    color: "success.main",
                  }}>
                  <TrendingUpRoundedIcon sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      lineHeight: 1.2,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "text.secondary",
                    }}>
                    Balance del mes
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 15.5,
                      fontWeight: 900,
                      lineHeight: 1.25,
                      letterSpacing: "-0.03em",
                      color: "success.main",
                    }}>
                    +1226,7%
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
