import type { ReactNode } from "react";
import { useReminderNotifications } from "@/features/calendar/hooks/useReminderNotifications";
import { NotificationsCountContext } from "../context/NotificationsCountContext";

interface NotificationsCountProviderProps {
  children: ReactNode;
}

export const NotificationsCountProvider = ({
  children,
}: NotificationsCountProviderProps) => {
  const { total } = useReminderNotifications();

  return (
    <NotificationsCountContext.Provider value={total}>
      {children}
    </NotificationsCountContext.Provider>
  );
};
