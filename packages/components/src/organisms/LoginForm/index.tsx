"use client";

// import libs
import { useActionState } from "react";

// import components
import Box from "../../atoms/Box/index.js";
import Button from "../../atoms/Button/index.js";
import ErrorMessage from "../../atoms/ErrorMessage/index.js";
import Form from "../../atoms/Form/index.js";
import Input from "../../atoms/Input/index.js";
import Label from "../../atoms/Label/index.js";

// import types
import type { LoginCredentials } from "@readlr/validators/dto/loginCredentialsSchema";

export interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => Promise<void>;
}

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const [error, formAction, isPending] = useActionState<string | null, FormData>(
    async (_prevState, formData) => {
      const userName = formData.get("userName") as string;
      const password = formData.get("password") as string;

      try {
        await onSubmit({ userName, password });
        return null;
      } catch (err) {
        return err instanceof Error ? err.message : "An error occurred";
      }
    },
    null,
  );

  return (
    <Form action={formAction}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Box>
        <Label htmlFor="userName">Username</Label>
        <Input
          id="userName"
          name="userName"
          type="text"
          required
          autoComplete="username"
        />
      </Box>
      <Box>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
      </Box>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Logging in..." : "Log in"}
      </Button>
    </Form>
  );
};

export default LoginForm;
