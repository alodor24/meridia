import { useState } from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MuiLink from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV_LINKS, PATHS } from "@/consts";
import { isNavLinkActive } from "./navUtils";
import NavCta from "./NavCta";
import useAccent from "@/hooks/useAccent";

const ITEM_LINKS = NAV_LINKS.filter((link) => link.to !== PATHS.REGISTER);

const NavbarMobileMenu = () => {
  const { pathname } = useLocation();
  const { accent } = useAccent();
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  return (
    <>
      <IconButton
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="public-mobile-nav"
        data-testid="public-nav-menu"
        sx={{
          width: 44,
          height: 44,
          color: "text.primary",
          border: 1,
          borderColor: "divider",
          transition: "background-color 160ms ease, border-color 160ms ease",
          "@media (hover: hover)": {
            "&:hover": {
              backgroundColor: "action.hover",
              borderColor: "text.secondary",
            },
          },
          "&:active": { transform: "scale(0.96)" },
          "&:focus-visible": {
            outline: `2px solid ${accent}`,
            outlineOffset: 2,
          },
        }}>
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "5px",
            width: 18,
          }}>
          <Box
            component="span"
            sx={{
              height: 2,
              borderRadius: 99,
              backgroundColor: "currentColor",
            }}
          />
          <Box
            component="span"
            sx={{
              height: 2,
              borderRadius: 99,
              backgroundColor: "currentColor",
            }}
          />
        </Box>
      </IconButton>

      <Drawer
        anchor="top"
        open={open}
        onClose={handleClose}
        transitionDuration={250}
        slotProps={{
          paper: {
            "aria-label": "Menú de navegación",
            sx: {
              mt: { xs: "64px", sm: "72px" },
              backgroundImage: "none",
              backgroundColor: "background.paper",
              borderBottom: 1,
              borderColor: "divider",
              borderBottomLeftRadius: 16,
              borderBottomRightRadius: 16,
              boxShadow: "0 18px 36px rgba(0, 0, 0, 0.18)",
            },
          },
        }}>
        <Box
          id="public-mobile-nav"
          component="nav"
          aria-label="Navegación principal"
          sx={{ px: 2, py: 2 }}>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
            }}>
            <Typography
              component="p"
              sx={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "text.secondary",
              }}>
              MENÚ
            </Typography>

            <IconButton
              onClick={handleClose}
              aria-label="Cerrar menú"
              sx={{
                width: 44,
                height: 44,
                color: "text.secondary",
                transition: "color 160ms ease, background-color 160ms ease",
                "@media (hover: hover)": {
                  "&:hover": {
                    color: "text.primary",
                    backgroundColor: "action.hover",
                  },
                },
                "&:active": { transform: "scale(0.96)" },
                "&:focus-visible": {
                  outline: `2px solid ${accent}`,
                  outlineOffset: 2,
                },
              }}>
              <CloseRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Stack>

          <Stack spacing={0.5}>
            {ITEM_LINKS.map((link) => {
              const active = isNavLinkActive(pathname, link.to);

              return (
                <MuiLink
                  key={link.to}
                  component={Link}
                  to={link.to}
                  onClick={handleClose}
                  underline="none"
                  color="inherit"
                  aria-current={active ? "page" : undefined}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    minHeight: 52,
                    pl: 1.5,
                    pr: 1,
                    borderLeft: "2px solid",
                    borderColor: active ? accent : "transparent",
                    borderRadius: 1,
                    color: active ? "text.primary" : "text.secondary",
                    fontSize: 15,
                    fontWeight: 600,
                    letterSpacing: "0.005em",
                    transition:
                      "color 160ms ease, background-color 160ms ease, border-color 160ms ease",
                    "@media (hover: hover)": {
                      "&:hover": {
                        color: "text.primary",
                        backgroundColor: "action.hover",
                      },
                    },
                    "&:active": { backgroundColor: "action.selected" },
                    "&:focus-visible": {
                      outline: `2px solid ${accent}`,
                      outlineOffset: 2,
                    },
                  }}>
                  <Box component="span" sx={{ flexGrow: 1 }}>
                    {link.label}
                  </Box>

                  <ChevronRightRoundedIcon
                    aria-hidden="true"
                    sx={{ fontSize: 17, color: "text.secondary", opacity: 0.5 }}
                  />
                </MuiLink>
              );
            })}
          </Stack>

          <Divider sx={{ my: 1.5 }} />

          <NavCta fullWidth onNavigate={handleClose} />
        </Box>
      </Drawer>
    </>
  );
};

export default NavbarMobileMenu;
