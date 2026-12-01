import queryClient from "@/services/query/queryClient";
import { router } from "@/app/router/router";
import { PATHS } from "@/consts";
import { tokenManager } from "@/services/api/tokenManager";
import {
  isHandlingUnauthorized,
  startHandlingUnauthorized,
} from "./authSessionState";
import { isPrivateRoute } from "./routing";

tokenManager.setOnUnauthorized(() => {
  if (isHandlingUnauthorized()) return;

  startHandlingUnauthorized();

  tokenManager.clear();
  queryClient.clear();

  const { pathname } = router.state.location;

  if (isPrivateRoute(pathname) && pathname !== PATHS.LOGIN) {
    void router.navigate({
      to: PATHS.LOGIN,
      replace: true,
    });
  }
});
