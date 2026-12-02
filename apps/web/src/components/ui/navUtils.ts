import { PATHS } from "@/consts";

export const isNavLinkActive = (pathname: string, to: string): boolean => {
  if (to === PATHS.HOME) {
    return pathname === PATHS.HOME;
  }

  return pathname === to || pathname.startsWith(`${to}/`);
};
