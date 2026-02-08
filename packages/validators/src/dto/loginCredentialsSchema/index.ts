import { z } from "zod";

const loginCredentialsSchema = z.object({
  userName: z.string().min(1),
  password: z.string().min(1),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;

export default loginCredentialsSchema;
