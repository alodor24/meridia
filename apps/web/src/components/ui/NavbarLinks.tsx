import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV_LINKS, PATHS } from "@/consts";
import { isNavLinkActive } from "./navUtils";
import useAccent from "@/hooks/useAccent";

const ISLAND_LINKS = NAV_LINKS.filter((link) => link.to !== PATHS.REGISTER);

const NavbarLinks = () => {
  const { pathname } = useLocation();
  const { accent } = useAccent();

  return (
    <Box
      component="nav"
      aria-label="Navegación principal"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { md: 3, lg: 3.5 },
        mr: 10,
      }}>
      {ISLAND_LINKS.map((link) => {
        const active = isNavLinkActive(pathname, link.to);

        return (
          <MuiLink
            key={link.to}
            component={Link}
            to={link.to}
            underline="none"
            color="inherit"
            aria-current={active ? "page" : undefined}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              color: active ? "text.primary" : "text.secondary",
              fontWeight: active ? 600 : undefined,
              transition: "color 160ms ease",
              "@media (hover: hover)": {
                "&:hover": { color: "text.primary" },
                "&:hover .nav-underline::after": {
                  opacity: active ? 1 : 0.2,
                  transform: "scaleX(1)",
                  backgroundColor: active ? accent : "currentColor",
                },
              },
              "&:active": { color: "text.primary" },
              "&:focus-visible": {
                outline: `2px solid ${accent}`,
                outlineOffset: 2,
                borderRadius: 1,
              },
            }}>
            <Box
              component="span"
              className="nav-underline"
              sx={{
                position: "relative",
                display: "inline-block",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: -5,
                  height: 2,
                  borderRadius: 99,
                  backgroundColor: active ? accent : "currentColor",
                  opacity: active ? 1 : 0,
                  transform: active ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "center",
                  transition:
                    "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease, background-color 160ms ease",
                },
              }}>
              {link.label}
            </Box>
          </MuiLink>
        );
      })}
    </Box>
  );
};

export default NavbarLinks;
