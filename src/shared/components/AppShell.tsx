import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext";
import { useTheme } from "../../features/theme/context/ThemeContext";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const { isAuthenticated, logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white px-4 py-5 dark:border-slate-700 dark:bg-slate-900 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-4xl font-black leading-none text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              Product Catalog
            </h1>
          </div>
          <nav className="flex flex-wrap items-center justify-start gap-2 lg:justify-end" aria-label="Primary navigation">
            <NavLink
              className={({ isActive }) =>
                `rounded-md px-1 py-2 font-extrabold focus-ring ${
                  isActive ? "text-teal-800 underline underline-offset-4 dark:text-teal-300" : "text-slate-700 dark:text-slate-300"
                }`
              }
              to="/products"
            >
              Products
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `rounded-md px-1 py-2 font-extrabold focus-ring ${
                  isActive ? "text-teal-800 underline underline-offset-4 dark:text-teal-300" : "text-slate-700 dark:text-slate-300"
                }`
              }
              to="/favorites"
            >
              Favorites
            </NavLink>
            <button className="button button-secondary" type="button" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </button>
            {isAuthenticated ? (
              <button className="button button-secondary" type="button" onClick={logout}>
                Sign out {user?.firstName}
              </button>
            ) : (
              <Link className="button button-primary" to="/login">
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-8 lg:px-12 lg:pb-12">{children}</main>
    </div>
  );
}
