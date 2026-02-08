"use client";

// import libs
import { useRouter } from "next/navigation";

// import components
import LoginForm from "@readlr/components/LoginForm";

const LoginPage = () => {
  const router = useRouter();

  const handleSubmit = async (credentials: { userName: string; password: string }) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error("Invalid username or password");
    }

    router.push("/dashboard");
  };

  return (
    <main>
      <h1>Login</h1>
      <LoginForm onSubmit={handleSubmit} />
    </main>
  );
};

export default LoginPage;
