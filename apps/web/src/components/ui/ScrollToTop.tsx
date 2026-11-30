import IconButton from "@mui/material/IconButton";
import CustomTooltip from "./CustomTooltip";
import { alpha } from "@mui/material/styles";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";

interface ScrollToTopProps {
  accent: string;
}

const ScrollToTop = ({ accent }: ScrollToTopProps) => {
  const handleScrollTop = () => {
    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <CustomTooltip title="Volver arriba">
      <IconButton
        aria-label="Volver arriba"
        size="small"
        onClick={handleScrollTop}
        sx={{
          border: 1,
          borderColor: "divider",
          color: "text.secondary",
          transition:
            "color 200ms ease, border-color 200ms ease, background-color 200ms ease, transform 200ms ease",
          "&:hover": {
            color: accent,
            borderColor: alpha(accent, 0.45),
            bgcolor: alpha(accent, 0.08),
            transform: "translateY(-2px)",
          },
        }}>
        <ArrowUpwardRoundedIcon fontSize="small" />
      </IconButton>
    </CustomTooltip>
  );
};

export default ScrollToTop;
