import { ReactNode } from "react";
import { PATHS } from "@/consts";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useTheme } from "@mui/material/styles";
import MuiLink from "@mui/material/Link";
import { Link as RouterLink } from "@tanstack/react-router";

type AppPath = (typeof PATHS)[keyof typeof PATHS];

interface FooterLinkProps {
  to: AppPath;
  active?: boolean;
  children: ReactNode;
}

const FooterLink = ({ to, active = false, children }: FooterLinkProps) => {
  const theme = useTheme();
  const accent =
    theme.palette.mode === "light"
      ? theme.palette.primary.main
      : theme.palette.secondary.main;

  return (
    <MuiLink
      component={RouterLink}
      to={to}
      underline="none"
      aria-current={active ? "page" : undefined}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        width: "fit-content",
        py: 0.6,
        color: active ? accent : "text.secondary",
        fontSize: 14,
        fontWeight: active ? 700 : 600,
        transition: "color 200ms ease",
        "&:hover": {
          color: accent,
        },
        "&:hover .footer-link-arrow": {
          opacity: 1,
          transform: "translateX(0)",
        },
      }}>
      {children}
      <ArrowForwardRoundedIcon
        aria-hidden="true"
        className="footer-link-arrow"
        sx={{
          fontSize: 15,
          opacity: 0,
          transform: "translateX(-4px)",
          transition: "opacity 200ms ease, transform 200ms ease",
        }}
      />
    </MuiLink>
  );
};

export default FooterLink;
