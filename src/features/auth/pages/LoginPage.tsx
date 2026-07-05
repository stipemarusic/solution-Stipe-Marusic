import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { AppShell } from "../../../shared/components/AppShell";

type LocationState = {
  from?: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, setSession } = useAuth();
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const from = (location.state as LocationState | null)?.from ?? "/favorites";

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      setSession(user);
      navigate(from, { replace: true });
    }
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    loginMutation.mutate({ username, password });
  }

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <AppShell>
      <section className="mx-auto grid max-w-3xl gap-6 rounded-lg border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-slate-800" aria-labelledby="login-title">
        <div>
          <p className="m-0 text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Protected route</p>
          <h2 className="mb-3 mt-1 text-3xl font-black leading-none sm:text-5xl" id="login-title">
            Sign in
          </h2>
          <p className="m-0 text-slate-600 dark:text-slate-300">Use a DummyJSON test account to save and view favorite products.</p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="field">
            <span>Username</span>
            <input className="focus-ring" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              className="focus-ring"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>

          {loginMutation.isError ? (
            <p className="font-extrabold text-red-700 dark:text-red-300" role="alert">
              {loginMutation.error instanceof Error ? loginMutation.error.message : "Unable to sign in."}
            </p>
          ) : null}

          <button className="button button-primary focus-ring" type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </AppShell>
  );
}
