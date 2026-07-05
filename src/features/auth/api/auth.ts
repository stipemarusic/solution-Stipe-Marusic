const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "https://dummyjson.com";

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
};

type LoginCredentials = {
  username: string;
  password: string;
};

export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...credentials,
      expiresInMins: 60
    })
  });

  if (!response.ok) {
    throw new Error("Invalid username or password.");
  }

  return response.json() as Promise<AuthUser>;
}
