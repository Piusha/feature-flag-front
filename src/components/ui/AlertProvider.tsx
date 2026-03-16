"use client";

import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from "react";
import styles from "./alert.module.css";

type AlertTone = "info" | "success" | "error";

type AlertItem = {
  id: number;
  tone: AlertTone;
  message: string;
};

type AlertContextValue = {
  pushAlert: (message: string, tone?: AlertTone) => void;
};

const AlertContext = createContext<AlertContextValue | undefined>(undefined);

export function AlertProvider({ children }: PropsWithChildren) {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const pushAlert = useCallback((message: string, tone: AlertTone = "info") => {
    const id = Date.now();
    setAlerts((current) => [...current, { id, tone, message }]);

    window.setTimeout(() => {
      setAlerts((current) => current.filter((alert) => alert.id !== id));
    }, 5000);
  }, []);

  const value = useMemo<AlertContextValue>(() => ({ pushAlert }), [pushAlert]);

  return (
    <AlertContext.Provider value={value}>
      {children}
      <div className={styles.container} aria-live="polite">
        {alerts.map((alert) => (
          <div key={alert.id} className={`${styles.alert} ${styles[alert.tone]}`}>
            {alert.message}
          </div>
        ))}
      </div>
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used inside AlertProvider.");
  }

  return context;
}
