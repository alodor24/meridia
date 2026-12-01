import { createContext, useContext } from "react";

export const NotificationsCountContext = createContext(0);

export const useNotificationsCount = (): number =>
  useContext(NotificationsCountContext);
