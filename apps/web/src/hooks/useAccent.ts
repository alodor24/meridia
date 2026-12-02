import { useTheme } from "@mui/material/styles";

const useAccent = () => {
  const theme = useTheme();

  const accent =
    theme.palette.mode === "light"
      ? theme.palette.primary.main
      : theme.palette.secondary.main;

  return {
    accent,
  };
};

export default useAccent;
