const PRIVATE_ROUTE_PREFIX = "/app";

export const isPrivateRoute = (pathname: string): boolean =>
  pathname === PRIVATE_ROUTE_PREFIX ||
  pathname.startsWith(`${PRIVATE_ROUTE_PREFIX}/`);
