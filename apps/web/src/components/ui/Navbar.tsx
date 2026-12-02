import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Toolbar from "@mui/material/Toolbar";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { Link } from "@tanstack/react-router";
import { PATHS } from "@/consts";
import { NAVBAR_DARK, NAVBAR_LIGHT, SHADOW } from "@/theme/globalStyles";
import { useUiStore } from "@/stores/uiStore";
import LogoApp from "./LogoApp";
import ThemeToggle from "./ThemeToggle";
import NavbarLinks from "./NavbarLinks";
import NavbarMobileMenu from "./NavbarMobileMenu";
import NavCta from "./NavCta";

const Navbar = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const themeMode = useUiStore((state) => state.themeMode);

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: themeMode === "light" ? NAVBAR_LIGHT : NAVBAR_DARK,
        color: "text.primary",
        backdropFilter: "saturate(180%) blur(5px)",
        boxShadow: SHADOW,
        "& .MuiToolbar-root": {
          minHeight: { xs: 64 },
        },
      }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <MuiLink
            component={Link}
            to={PATHS.HOME}
            underline="none"
            color="inherit"
            aria-label="Meridia — Inicio"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: 1,
            }}>
            <LogoApp width={120} />
          </MuiLink>

          <Box
            sx={{
              ml: "auto",
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, sm: 1 },
            }}>
            {isDesktop ? (
              <>
                <NavbarLinks />
                <ThemeToggle />
                <NavCta />
              </>
            ) : (
              <>
                <ThemeToggle />
                <NavbarMobileMenu />
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
