import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Link } from "@tanstack/react-router";
import { PATHS } from "./consts";
import ErrorImage from "@/assets/images/errorImage.webp";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

const ErrorPage = () => {
  const { data: user } = useCurrentUser();
  const isAuthenticated = Boolean(user);
  const destination = isAuthenticated ? PATHS.DASHBOARD : PATHS.HOME;
  const buttonLabel = isAuthenticated
    ? "Ir al dashboard"
    : "Volver a la página principal";

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "background.default",
        px: 2,
        py: 5,
      }}>
      <Container maxWidth="md">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 3,
            gap: 1,
          }}>
          <img src={ErrorImage} width={300} alt="Error" />
          <Typography
            component="h1"
            variant="h3"
            align="center"
            sx={{ fontWeight: 700 }}
            color="primary">
            Oops! Página no encontrada
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            align="center"
            sx={{ mb: 3 }}>
            La página que estás buscando no existe o ha sido movida.
          </Typography>
          <Button
            component={Link}
            to={destination}
            variant="outlined"
            color="secondary">
            {buttonLabel}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ErrorPage;
