import Button from "@mui/material/Button";
import { Link, useLocation } from "@tanstack/react-router";
import { NAV_LINKS, PATHS } from "@/consts";
import { isNavLinkActive } from "./navUtils";

const CTA_LINK = NAV_LINKS.find((link) => link.to === PATHS.REGISTER);

interface NavCtaProps {
  fullWidth?: boolean;
  onNavigate?: () => void;
}

const NavCta = ({ fullWidth = false, onNavigate }: NavCtaProps) => {
  const { pathname } = useLocation();

  if (!CTA_LINK) return null;

  const active = isNavLinkActive(pathname, CTA_LINK.to);

  return (
    <Button
      component={Link}
      to={CTA_LINK.to}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      variant="contained"
      fullWidth={fullWidth}
      sx={{
        background: (theme) =>
          `linear-gradient(45deg,${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 100%)`,
        textTransform: "capitalize",
        px: 4,
        py: 1,
      }}>
      {CTA_LINK.label}
    </Button>
  );
};

export default NavCta;
