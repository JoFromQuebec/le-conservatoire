"use client";

import { useCallback, useEffect, useState } from "react";

/** « Mon Garage » : voitures que l'utilisateur possède ou a déjà eues (répliques exactes comprises). */
export type GarageStatus = "owned" | "past";

export const GARAGE_LABELS: Record<GarageStatus, string> = {
  owned: "Possédée",
  past: "Déjà eue",
};

const KEY = "conservatoire-garage";
type GarageMap = Record<string, GarageStatus>;

function read(): GarageMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as GarageMap) : {};
  } catch {
    return {};
  }
}

/**
 * État du garage, persistant en localStorage et synchronisé entre composants
 * (event « garage-change ») et entre onglets (event « storage »).
 */
export function useGarage() {
  const [map, setMap] = useState<GarageMap>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMap(read());
    setReady(true);
    const sync = () => setMap(read());
    window.addEventListener("garage-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("garage-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setStatus = useCallback((slug: string, status: GarageStatus | null) => {
    const m = read();
    if (status === null) delete m[slug];
    else m[slug] = status;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(m));
    } catch {
      /* quota / mode privé : on ignore */
    }
    window.dispatchEvent(new Event("garage-change"));
    setMap({ ...m });
  }, []);

  return { map, ready, setStatus };
}
