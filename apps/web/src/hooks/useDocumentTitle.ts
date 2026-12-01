import { useEffect } from "react";
import { useNotificationsCount } from "@/features/notifications/context/NotificationsCountContext";

export const useDocumentTitle = (title: string): void => {
  const total = useNotificationsCount();
  const notificationPrefix = total > 0 ? `(${total}) ` : "";

  useEffect(() => {
    document.title = title
      ? `${notificationPrefix}${title} | Meridia`
      : "Meridia";
  }, [title, notificationPrefix]);
};
