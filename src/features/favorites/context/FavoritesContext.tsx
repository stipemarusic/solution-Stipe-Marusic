import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type FavoritesContextValue = {
  favoriteIds: number[];
  isFavorite: (productId: number) => boolean;
  toggleFavorite: (productId: number) => void;
};

const STORAGE_KEY = "product-catalog-favorites";
const FavoritesContext = createContext<FavoritesContextValue | null>(null);

type FavoritesProviderProps = {
  children: ReactNode;
};

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => readStoredFavorites());

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds,
      isFavorite: (productId) => favoriteIds.includes(productId),
      toggleFavorite: (productId) => {
        setFavoriteIds((currentIds) => {
          const nextIds = currentIds.includes(productId)
            ? currentIds.filter((id) => id !== productId)
            : [...currentIds, productId];

          writeStorage(STORAGE_KEY, JSON.stringify(nextIds));
          return nextIds;
        });
      }
    }),
    [favoriteIds]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider.");
  }

  return context;
}

function readStoredFavorites(): number[] {
  const storedValue = readStorage(STORAGE_KEY);

  if (!storedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(storedValue) as unknown;
    return Array.isArray(parsedValue) ? parsedValue.filter((id): id is number => typeof id === "number") : [];
  } catch {
    removeStorage(STORAGE_KEY);
    return [];
  }
}

function readStorage(key: string): string | null {
  return typeof localStorage?.getItem === "function" ? localStorage.getItem(key) : null;
}

function writeStorage(key: string, value: string) {
  if (typeof localStorage?.setItem === "function") {
    localStorage.setItem(key, value);
  }
}

function removeStorage(key: string) {
  if (typeof localStorage?.removeItem === "function") {
    localStorage.removeItem(key);
  }
}
