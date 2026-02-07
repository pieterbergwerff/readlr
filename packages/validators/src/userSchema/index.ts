import { z } from "zod";

const userSchema = z.object({
  id: z.string(),
  userName: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type User = z.infer<typeof userSchema>;

export default userSchema;
