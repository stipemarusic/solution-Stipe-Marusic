import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

type FavoriteButtonProps = {
  productId: number;
};

export function FavoriteButton({ productId }: FavoriteButtonProps) {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);

  if (!isAuthenticated) {
    return (
      <Link className="button button-secondary focus-ring w-full" to="/login" state={{ from: location.pathname }}>
        Sign in to save
      </Link>
    );
  }

  return (
    <button
      aria-pressed={active}
      className={`button focus-ring w-full ${active ? "button-primary" : "button-secondary"}`}
      type="button"
      onClick={() => toggleFavorite(productId)}
    >
      {active ? "Saved" : "Save"}
    </button>
  );
}
