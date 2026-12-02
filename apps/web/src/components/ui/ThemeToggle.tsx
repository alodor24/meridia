import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { keyframes } from "@mui/material/styles";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import { useUiStore } from "@/stores/uiStore";
import CustomTooltip from "./CustomTooltip";
import useAccent from "@/hooks/useAccent";

const iconIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const ThemeToggle = () => {
  const themeMode = useUiStore((state) => state.themeMode);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const { accent } = useAccent();

  const label =
    themeMode === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro";

  return (
    <CustomTooltip title={label}>
      <IconButton
        onClick={toggleTheme}
        aria-label={label}
        sx={{
          width: 44,
          height: 44,
          color: "text.secondary",
          border: 1,
          borderColor: "divider",
          transition:
            "color 160ms ease, background-color 160ms ease, border-color 160ms ease",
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
        <Box
          key={themeMode}
          aria-hidden="true"
          sx={{
            display: "flex",
            animation: `${iconIn} 180ms ease-out`,
          }}>
          {themeMode === "light" ? (
            <DarkModeRoundedIcon fontSize="small" />
          ) : (
            <LightModeRoundedIcon fontSize="small" />
          )}
        </Box>
      </IconButton>
    </CustomTooltip>
  );
};

export default ThemeToggle;
