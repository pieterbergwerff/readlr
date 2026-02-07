"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

interface FormState {
  error: string | null;
  loading: boolean;
}

export default function LoginForm() {
  const router = useRouter();
  const [state, setState] = useState<FormState>({ error: null, loading: false });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ error: null, loading: true });

    const formData = new FormData(event.currentTarget);
    const userName = formData.get("userName") as string;
    const password = formData.get("password") as string;

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password }),
    });

    if (!response.ok) {
      setState({ error: "Invalid username or password", loading: false });
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit}>
      {state.error && <p role="alert">{state.error}</p>}
      <div>
        <label htmlFor="userName">Username</label>
        <input
          id="userName"
          name="userName"
          type="text"
          required
          autoComplete="username"
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
      </div>
      <button type="submit" disabled={state.loading}>
        {state.loading ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
